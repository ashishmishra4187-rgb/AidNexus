create extension if not exists postgis;
alter table shelters add column point_geog geography(Point,4326)
 generated always as (ST_SetSRID(ST_MakePoint(lon,lat),4326)::geography) stored;
create index shelter_location on shelters using gist(point_geog);
