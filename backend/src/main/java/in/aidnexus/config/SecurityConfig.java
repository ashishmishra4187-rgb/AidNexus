package in.aidnexus.config;

import java.util.*;
import java.nio.charset.StandardCharsets;
import javax.crypto.SecretKey;
import javax.crypto.spec.SecretKeySpec;
import com.nimbusds.jose.jwk.source.ImmutableSecret;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.*;
import org.springframework.core.env.Environment;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.oauth2.jwt.*;
import org.springframework.security.oauth2.server.resource.authentication.*;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.web.cors.*;

@Configuration
@EnableMethodSecurity
public class SecurityConfig {
    @Bean
    BCryptPasswordEncoder passwords() { return new BCryptPasswordEncoder(12); }

    @Bean
    SecretKey signingKey(@Value("${aid.secret}") String secret, Environment env) {
        byte[] bytes = secret.getBytes(StandardCharsets.UTF_8);
        if (secret.isBlank() && !env.matchesProfiles("prod")) {
            bytes = new byte[32];
            new java.security.SecureRandom().nextBytes(bytes);
        }
        if (bytes.length < 32 || (secret.isBlank() && env.matchesProfiles("prod")))
            throw new IllegalStateException("Set JWT_SECRET to at least 32 random bytes");
        return new SecretKeySpec(bytes, "HmacSHA256");
    }

    @Bean
    JwtEncoder encoder(SecretKey key) { return new NimbusJwtEncoder(new ImmutableSecret<>(key)); }

    @Bean
    JwtDecoder decoder(SecretKey key, in.aidnexus.identity.Sessions sessions) {
        var decoder = NimbusJwtDecoder.withSecretKey(key).build();
        decoder.setJwtValidator(JwtValidators.createDefaultWithIssuer("AidNexus"));
        return encoded -> {
            Jwt jwt = decoder.decode(encoded);
            if (!sessions.active(jwt.getClaimAsString("sid"), UUID.fromString(jwt.getSubject())))
                throw new BadJwtException("Session expired");
            return jwt;
        };
    }

    @Bean
    SecurityFilterChain chain(HttpSecurity http, @Value("${aid.origin}") String origin,
                              @Value("${aid.metrics-file:}") String file) throws Exception {
        String scrapeKey = file.isBlank() ? "" : java.nio.file.Files.readString(java.nio.file.Path.of(file)).trim();
        var cors = new CorsConfiguration();
        cors.setAllowedOrigins(List.of(origin));
        cors.setAllowedMethods(List.of("GET","POST","DELETE","OPTIONS","PUT","PATCH"));
        cors.setAllowedHeaders(List.of("Authorization","Content-Type"));
        var roles = new JwtGrantedAuthoritiesConverter();
        roles.setAuthoritiesClaimName("role");
        roles.setAuthorityPrefix("ROLE_");
        var converter = new JwtAuthenticationConverter();
        converter.setJwtGrantedAuthoritiesConverter(roles);
        return http.csrf(c -> c.ignoringRequestMatchers(
                        r -> Optional.ofNullable(r.getHeader("Authorization")).orElse("").startsWith("Bearer "),
                        r -> Set.of("/api/auth/login","/api/auth/register","/api/auth/approval","/api/auth/refresh",
                                "/api/auth/forgot-password","/api/auth/reset-password").contains(r.getServletPath())
                                && "POST".equals(r.getMethod()) && r.getContentType() != null
                                && "application/json".equalsIgnoreCase(r.getContentType().split(";")[0].trim()))).cors(c -> c.configurationSource(r -> cors))
                .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authorizeHttpRequests(a -> a.requestMatchers("/api/impact","/api/auth/register","/api/auth/approval","/api/auth/login",
                        "/api/auth/refresh","/api/auth/forgot-password","/api/auth/reset-password",
                        "/swagger-ui/**","/swagger-ui.html","/v3/api-docs/**","/actuator/health","/error","/ws")
                        .permitAll()
                        .requestMatchers(r -> "/actuator/prometheus".equals(r.getServletPath())
                                && !scrapeKey.isEmpty() && scrapeKey.equals(r.getHeader("X-Metrics-Key"))).permitAll()
                        .requestMatchers("/actuator/prometheus").hasRole("ADMIN")
                        .anyRequest().authenticated())
                .oauth2ResourceServer(r -> r.jwt(j -> j.jwtAuthenticationConverter(converter))).build();
    }
}
