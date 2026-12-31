create table audit_events (
 id uuid primary key, actor_id uuid not null references accounts,
 action_name varchar(100) not null, subject_id uuid not null,
 recorded_at timestamp with time zone default current_timestamp not null
);
create index audit_by_subject on audit_events(subject_id,recorded_at);
