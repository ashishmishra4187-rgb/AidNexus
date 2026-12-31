alter table requests add column public_ref bigint generated always as identity (start with 100000000000 maxvalue 399999999999) unique check (public_ref between 100000000000 and 399999999999);
alter table allocations add column public_ref bigint generated always as identity (start with 400000000000 maxvalue 699999999999) unique check (public_ref between 400000000000 and 699999999999);
alter table deliveries add column public_ref bigint generated always as identity (start with 700000000000 maxvalue 999999999999) unique check (public_ref between 700000000000 and 999999999999);
