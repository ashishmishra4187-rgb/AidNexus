package in.aidnexus;

import java.net.URI;
import java.net.http.*;
import java.util.*;
import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.beans.factory.annotation.Value;
import tools.jackson.databind.*;
import static org.junit.jupiter.api.Assertions.*;

@org.springframework.test.context.ActiveProfiles("test")
@SpringBootTest(webEnvironment=SpringBootTest.WebEnvironment.RANDOM_PORT,
        properties="spring.datasource.url=${TEST_DB_URL:jdbc:h2:mem:aid;MODE=PostgreSQL;DATABASE_TO_LOWER=TRUE;DB_CLOSE_DELAY=-1}")
class WorkflowTest {
    @Value("${local.server.port}") int port;
    int socketPort;
    private final HttpClient client = HttpClient.newHttpClient();
    private final ObjectMapper json = new ObjectMapper();

    JsonNode call(String token,String path,Object body,int status) throws Exception {
        return call(token,path,body,status,null,null);
    }

    JsonNode call(String token,String path,Object body,int status,String ticket,String answer) throws Exception {
        var request = HttpRequest.newBuilder(URI.create("http://localhost:"+port+path));
        if (ticket!=null) request.header("X-MFA-Ticket",ticket).header("X-MFA-Answer",answer);
        if (token!=null) request.header("Authorization","Bearer "+token);
        if (body!=null) request.header("Content-Type","application/json")
                .POST(HttpRequest.BodyPublishers.ofString(json.writeValueAsString(body)));
        var response = client.send(request.build(),HttpResponse.BodyHandlers.ofString());
        assertEquals(status,response.statusCode(),path+" "+response.body());
        return response.body().isBlank()?null:json.readTree(response.body());
    }

    JsonNode post(String token,String path,Object body) throws Exception { return call(token,"/api/"+path,body,200); }
    JsonNode get(String token,String path) throws Exception { return post(token,path,null); }

    String login(String user) throws Exception {
        var input = Map.of("email",user+"@example.test","password",user.equals("admin") ? "test-only-admin-password" : "workflow-test-16");
        var result = post(null,"auth/login",input);
        if (user.equals("admin") && socketPort != 0) {
            assertEquals("setup",result.get("stage").asString());
            var enroll = call(null,"/api/auth/login",input,200,result.get("ticket").asString(),System.getenv("ADMIN_MFA_SETUP_CODE"));
            String otp = new dev.samstevens.totp.code.DefaultCodeGenerator()
                    .generate(enroll.get("secret").asString(), java.time.Instant.now().getEpochSecond()/30);
            result = call(null,"/api/auth/login",input,200,enroll.get("ticket").asString(),otp);
            java.nio.file.Files.writeString(java.nio.file.Path.of(System.getenv("VALIDATION_SESSION")),result.get("token").asString());
        }
        return result.get("token").asString();
    }

    @Test
    void reliefLifecycle() throws Exception {
        call(null,"/api/me",null,401);
        call(null,"/v3/api-docs",null,socketPort==0?200:404);
        String admin=login("admin");
        for (String name:List.of("citizen","provider","volunteer")) {
            post(null,"auth/register",Map.of("fullName","Test "+name,"email",name+"@example.test","password","workflow-test-16"));
            if (!name.equals("citizen")) {
                String id=get(login(name),"me").get("id").asString();
                post(admin,"users/"+id+"/role?role="+name.toUpperCase(Locale.ROOT),Map.of());
            }
        }
        String citizen=login("citizen"), provider=login("provider"), volunteer=login("volunteer");
        call(citizen,"/api/dashboard",null,403);
        var point=Map.of("latitude",28.6,"longitude",77.2);
        var site=Map.of("name","Delhi","location",point,"freeSpaces",15);
        post(admin,"shelters",site);
        post(admin,"shelters",Map.of("name","Outside","location",Map.of("latitude",28.65,"longitude",77.2),"freeSpaces",2));
        assertEquals(1,get(citizen,"shelters?lat=28.6&lon=77.2&km=2").size());
        assertEquals(2,get(citizen,"shelters?lat=28.6&lon=77.2&km=7").size());
        String org=post(provider,"organizations?name=Aid",Map.of()).asString();
        post(admin,"organizations/"+org+"/verify",Map.of());
        var depot=Map.of("latitude",28.61,"longitude",77.21);
        String warehouse=post(provider,"organizations/"+org+"/warehouses",Map.of("name","Depot","location",depot))
                .get("id").asString();
        String resource=post(admin,"resources",Map.of("name","Water","unit","L","grams",1000,"reusable",false)).asString();
        String stock="stock?warehouseId="+warehouse+"&resourceId="+resource+"&quantity=100";
        call(citizen,"/api/"+stock,Map.of(),403);
        post(provider,stock,Map.of());
        var need=Map.of("resourceId",resource,"quantity",100,"peopleAffected",50,"location",point,"urgency","CRITICAL");
        int wsPort=socketPort==0?port:socketPort;
        // Obtain the ticket on the same node as the socket, then publish via the primary API.
        var ticketRequest=HttpRequest.newBuilder(URI.create("http://localhost:"+wsPort+"/api/notifications/ticket"))
                .header("Authorization","Bearer "+admin).POST(HttpRequest.BodyPublishers.noBody()).build();
        var ticketResponse=client.send(ticketRequest,HttpResponse.BodyHandlers.ofString());
        assertEquals(200,ticketResponse.statusCode());
        String ticket=json.readTree(ticketResponse.body()).get("ticket").asString();
        var received=new java.util.concurrent.CompletableFuture<String>();
        var socket=client.newWebSocketBuilder().buildAsync(URI.create("ws://localhost:"+wsPort+"/ws?ticket="+ticket),
                new WebSocket.Listener() {
                    public java.util.concurrent.CompletionStage<?> onText(WebSocket ws,CharSequence data,boolean last) {
                        received.complete(data.toString());
                        return null;
                    }
                }).join();
        String offline="sync/requests/"+UUID.randomUUID();
        String request=post(citizen,offline,need).asString();
        assertEquals(request,post(citizen,offline,need).asString());
        assertEquals("inbox",received.get(5,java.util.concurrent.TimeUnit.SECONDS));
        socket.sendClose(WebSocket.NORMAL_CLOSURE,"done").join();
        post(admin,"requests/"+request+"/review?approve=true",Map.of());
        String match="requests/"+request+"/match?reserve=true";
        assertEquals(0,post(admin,match,Map.of()).get("shortage").asInt());
        call(admin,"/api/"+match,Map.of(),409);
        assertEquals(100,get(provider,"stock").get(0).get("reserved").asInt());
        String allocation=get(admin,"allocations").get(0).get("id").asString();
        post(admin,"allocations/"+allocation+"?decision=APPROVE",Map.of());
        post(provider,"allocations/"+allocation+"?decision=ACCEPT",Map.of());
        String vehicle=post(provider,"vehicles",Map.of("organizationId",org,"registration","DL01","capacityKg",200))
                .get("id").asString();
        String task=post(admin,"deliveries?allocationId="+allocation+"&vehicleId="+vehicle+"&volunteerId="
                +get(volunteer,"me").get("id").asString(),Map.of()).asString();
        assertEquals(1,get(volunteer,"deliveries").size());
        assertEquals(1,get(citizen,"search/REQUESTS?urgency=CRITICAL&page=0&size=1").get("total").asInt());
        assertEquals(0,get(volunteer,"search/REQUESTS").get("total").asInt());
        assertEquals(0,get(admin,"forecast/"+resource).get("quantity").asInt());
        if (System.getenv("AID_TEST_ROADS")!=null)
            assertTrue(get(volunteer,"deliveries/"+task+"/route").get("distance").asDouble()>0);
        int version=0;
        for (String step:List.of("DISPATCHED","IN_TRANSIT","DELIVERED","CONFIRMED")) {
            var command=new HashMap<String,Object>();
            command.put("operationId",UUID.randomUUID());
            command.put("deliveryId",task);
            command.put("expectedVersion",version);
            command.put("status",step);
            command.put("deliveredQuantity",version>=2?100:0);
            command.put("recordedAt","2026-12-01T12:00:00Z");
            String token=version==3?citizen:volunteer;
            if (version==3) {
                var tracking=get(citizen,"allocations").get(0);
                assertEquals(task,tracking.get("delivery_id").asString());
                assertEquals(3,tracking.get("delivery_version").asInt());
            }
            if (version==0) call(citizen,"/api/sync",command,403);
            var receipt=post(token,"sync",command);
            if (step.equals("IN_TRANSIT")) {
                String path="deliveries/"+task+"/position";
                var fix=Map.of("location",point,"recordedAt",java.time.Instant.now().toString());
                var update=HttpRequest.newBuilder(URI.create("http://localhost:"+port+"/api/"+path))
                        .header("Authorization","Bearer "+volunteer).header("Content-Type","application/json")
                        .PUT(HttpRequest.BodyPublishers.ofString(json.writeValueAsString(fix))).build();
                assertEquals(200,client.send(update,HttpResponse.BodyHandlers.ofString()).statusCode());
                assertEquals(28.6,get(citizen,path).get("lat").asDouble(),0.00001);
                assertEquals(409,client.send(update,HttpResponse.BodyHandlers.ofString()).statusCode());
            }
            assertEquals(receipt,post(token,"sync",command));
            command.put("deliveredQuantity",101);
            call(token,"/api/sync",command,409);
            version++;
        }
        assertEquals(5,get(admin,"audit/"+task).size());
        call(citizen,"/api/deliveries/"+task+"/position",null,404);
        call(volunteer,"/api/audit/"+task,null,403);
        assertEquals(0,get(provider,"stock").get(0).get("on_hand").asInt());
        var impact = get(null,"impact");
        assertEquals(1,impact.get("confirmed").asInt());
        assertEquals(1,impact.get("trips").asInt());
        assertEquals(5,impact.size());
        assertEquals(1,get(admin,"dashboard").get("confirmedRequests").asInt());
        assertEquals("CONFIRMED",get(citizen,"requests").get(0).get("status").asString());
        assertFalse(get(citizen,"notifications").isEmpty());
        post(provider,stock,Map.of());
        var low=new HashMap<String,Object>(need);
        low.put("urgency","LOW");
        String first=post(citizen,"requests",low).asString();
        String second=post(citizen,"requests",need).asString();
        for (String id:List.of(first,second))
            post(admin,"requests/"+id+"/review?approve=true",Map.of());
        var batch=post(admin,"matching/batch?resourceId="+resource,Map.of());
        assertEquals(100,batch.get(first).get("shortage").asInt());
        assertEquals(0,batch.get(second).get("shortage").asInt());
        assertEquals(100,get(admin,"shortages").get(0).get("shortage").asInt());
        String closure=post(admin,"closures",site).asString();
        var end=Map.of("latitude",28.65,"longitude",77.3);
        var route=Map.of("start",point,"end",end,"roads",List.of(
                Map.of("from",point,"to",end,"seconds",70,"closureId",closure),
                Map.of("from",point,"to",end,"seconds",150)));
        assertEquals(150,post(volunteer,"routes",route).get("seconds").asInt());
        post(admin,"closures/"+closure+"/block?warehouseId="+warehouse+"&requestId="+first,Map.of());
        assertEquals(100,post(admin,"requests/"+first+"/match",Map.of()).get("shortage").asInt());
        var reopen=HttpRequest.newBuilder(URI.create("http://localhost:"+port+"/api/closures/"+closure))
                .header("Authorization","Bearer "+admin).DELETE().build();
        assertEquals(200,client.send(reopen,HttpResponse.BodyHandlers.ofString()).statusCode());
        assertEquals(70,post(volunteer,"routes",route).get("seconds").asInt());
        try (var pool=java.util.concurrent.Executors.newVirtualThreadPerTaskExecutor()) {
            var start=new java.util.concurrent.CountDownLatch(1);
            var results=List.of(first,second).stream().map(id->pool.submit(()->{
                start.await();
                var req=HttpRequest.newBuilder(URI.create("http://localhost:"+port+"/api/requests/"+id+"/match?reserve=true"))
                        .header("Authorization","Bearer "+admin).POST(HttpRequest.BodyPublishers.noBody()).build();
                var res=client.send(req,HttpResponse.BodyHandlers.ofString());
                if (res.statusCode()==409) return 0;
                assertEquals(200,res.statusCode());
                return 100-json.readTree(res.body()).get("shortage").asInt();
            })).toList();
            start.countDown();
            assertEquals(100,results.get(0).get()+results.get(1).get());
        }
        assertEquals(100,get(provider,"stock").get(0).get("reserved").asInt());
        for (var row:get(admin,"allocations")) {
            if (!row.get("status").asString().equals("RESERVED")) continue;
            String hold=row.get("id").asString();
            String part=post(admin,"allocations/"+hold+"/split?quantity=30",Map.of()).asString();
            post(provider,"allocations/"+part+"?decision=RELEASE",Map.of());
            assertEquals(70,get(provider,"stock").get(0).get("reserved").asInt());
            post(admin,"allocations/"+hold+"?decision=RELEASE",Map.of());
        }
        assertEquals(0,get(provider,"stock").get(0).get("reserved").asInt());
        post(admin,"matching/batch?reserve=true&resourceId="+resource,Map.of());
        assertEquals(100,get(provider,"stock").get(0).get("reserved").asInt());
        var creds=Map.of("email","citizen@example.test","password","workflow-test-16");
        var login=post(null,"auth/login",creds);
        var refresh=Map.of("refreshToken",login.get("refreshToken").asString());
        var rotated=post(null,"auth/refresh",refresh);
        call(null,"/api/auth/refresh",refresh,401);
        call(login.get("token").asString(),"/api/me",null,401);
        post(rotated.get("token").asString(),"auth/logout",Map.of());
        call(rotated.get("token").asString(),"/api/me",null,401);
        call(null,"/api/auth/refresh",Map.of("refreshToken",rotated.get("refreshToken").asString()),401);
    }
}
