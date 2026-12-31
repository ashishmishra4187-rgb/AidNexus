-- Local demo only. Leave populated catalogues and existing shelter directories alone.
insert into resources (id, name, unit, reusable, grams)
select random_uuid(), item, measure, can_return, weight_g
from (values
    ('Drinking water', 'L', false, 1000),
    ('Food packets', 'packet', false, 500),
    ('Blankets', 'blanket', false, 1500),
    ('Hygiene kits', 'kit', false, 750),
    ('First aid kits', 'kit', false, 600),
    ('Wheelchairs', 'chair', true, 15000)
) as catalogue(item, measure, can_return, weight_g)
where not exists (select 1 from resources);

insert into shelters (id, name, lat, lon, free_spaces)
select random_uuid(), site, latitude, longitude, spaces
from (values
    ('DEMO ONLY - River School', 28.6560, 77.2370, 18),
    ('DEMO ONLY - North Hall', 28.6750, 77.2240, 32),
    ('DEMO ONLY - East Centre', 28.6480, 77.2710, 0)
) as sites(site, latitude, longitude, spaces)
where not exists (select 1 from shelters);
