create table approval_tickets (
 account_id uuid primary key references accounts on delete cascade,
 ticket_hash varchar(64) unique not null,
 expires_at timestamp with time zone not null
);
