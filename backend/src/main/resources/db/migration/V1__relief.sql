create table accounts (
 id uuid primary key, email varchar(254) unique not null, password_hash varchar(100) not null,
 user_role varchar(20) not null
);
create table organizations (
 id uuid primary key, name varchar(150) not null, owner_id uuid not null references accounts,
 verified boolean default false not null
);
create table warehouses (
 id uuid primary key, organization_id uuid not null references organizations, name varchar(150) not null,
 lat double precision not null, lon double precision not null
);
create table resources (
 id uuid primary key, name varchar(100) not null, unit varchar(30) not null,
 reusable boolean not null, grams integer not null check(grams>0), unique(name,unit)
);
create table stock (
 warehouse_id uuid references warehouses, resource_id uuid references resources,
 on_hand integer not null, reserved integer default 0 not null,
 primary key(warehouse_id,resource_id), check(reserved>=0 and on_hand>=reserved)
);
create table requests (
 id uuid primary key, citizen_id uuid not null references accounts, resource_id uuid not null references resources,
 quantity integer not null check(quantity>0), people integer not null check(people>0),
 lat double precision not null, lon double precision not null, urgency varchar(15) not null,
 status varchar(20) not null, created_at timestamp with time zone default current_timestamp not null,
 description varchar(2000)
);
create index request_queue on requests(status,urgency,created_at);
create table allocations (
 id uuid primary key, request_id uuid not null references requests, warehouse_id uuid not null references warehouses,
 quantity integer not null check(quantity>0), status varchar(20) not null,
 created_at timestamp with time zone default current_timestamp not null
);
create index request_allocations on allocations(request_id);
create table vehicles (
 id uuid primary key, organization_id uuid not null references organizations, registration varchar(40) unique not null,
 capacity_kg integer not null check(capacity_kg>0)
);
create table deliveries (
 id uuid primary key, allocation_id uuid unique not null references allocations,
 volunteer_id uuid not null references accounts, vehicle_id uuid not null references vehicles,
 status varchar(20) not null, delivered_quantity integer default 0 not null check(delivered_quantity>=0),
 version bigint default 0 not null, returned boolean default false not null
);
create index volunteer_tasks on deliveries(volunteer_id,status);
create table operations (
 actor_id uuid references accounts, operation_id uuid, payload text not null,
 result varchar(2000) not null, primary key(actor_id,operation_id)
);
create table notifications (
 id uuid primary key, recipient_id uuid not null references accounts, message varchar(500) not null,
 created_at timestamp with time zone default current_timestamp not null
);
create index inbox on notifications(recipient_id,created_at);
create table shelters (
 id uuid primary key, name varchar(150) not null, lat double precision not null, lon double precision not null,
 free_spaces integer not null check(free_spaces>=0)
);
create table closures (
 id uuid primary key, road varchar(150) not null, lat double precision not null, lon double precision not null,
 reported_at timestamp with time zone default current_timestamp not null, active boolean default true not null
);
create table blocked_routes (
 closure_id uuid references closures, warehouse_id uuid references warehouses, request_id uuid references requests,
 primary key(closure_id,warehouse_id,request_id)
);
