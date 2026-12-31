create table login_sessions (
 id uuid primary key, account_id uuid not null references accounts, refresh_hash varchar(64) unique not null,
 expires_at timestamp with time zone not null
);
create index sessions_account on login_sessions(account_id);
create table recovery (
 account_id uuid primary key references accounts, token_hash varchar(64) unique not null,
 expires_at timestamp with time zone not null
);
alter table accounts add column email_alerts boolean default false not null;
alter table accounts add column sms_number varchar(20);
alter table allocations add column expires_at timestamp with time zone;
create index due_holds on allocations(status,expires_at);
create table positions (
 delivery_id uuid primary key references deliveries,
 lat double precision not null, lon double precision not null,
 recorded_at timestamp with time zone not null
);
create table outbound (
 id uuid primary key, kind varchar(12) not null, destination varchar(254) not null,
 body varchar(1000) not null, attempts integer default 0 not null,
 due_at timestamp with time zone default current_timestamp not null
);
create index outbound_due on outbound(due_at);
