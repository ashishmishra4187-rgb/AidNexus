"""Build an offline overview from the local OpenStreetMap extract using pyosmium."""
import math
import osmium
from html import escape

def position(lon, lat):
    return round((lon - 76.8) * 5000), round(5000 * (math.degrees(math.asinh(math.tan(math.radians(28.9)))) - math.degrees(math.asinh(math.tan(math.radians(lat))))))

width, height = position(77.6, 28.4)
paths = {key: [] for key in ['river', 'secondary', 'primary', 'trunk', 'motorway']}
names = {}
class Streets(osmium.SimpleHandler):
    def way(self, way):
        kind = way.tags.get('highway') or way.tags.get('waterway')
        if kind not in paths:
            return
        pts = [position(n.lon,n.lat) for n in way.nodes if n.location.valid()]
        if len(pts)>1 and any(0<=x<=width and 0<=y<=height for x,y in pts):
            paths[kind].append('M'+' '.join(f'{x},{y}' for x,y in pts))
    def node(self, node):
        if node.tags.get('place') in ('city','town','suburb'):
            name = node.tags.get('name:en') or node.tags.get('name')
            x,y = position(node.location.lon,node.location.lat)
            if name and 0<x<width and 0<y<height:
                names.setdefault((x//200,y//100),(x,y,escape(name)))

Streets().apply_file('../backend/data/NewDelhi.osm.pbf', locations=True, idx='flex_mem')
with open('public/delhi.svg','w',encoding='utf8') as out:
    print(f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" viewBox="0 0 {width} {height}"><title>Delhi overview © OpenStreetMap contributors, ODbL</title><rect width="100%" height="100%" fill="#f7f6ed"/>',file=out)
    for (kind,segments),color,size in zip(paths.items(),['#85cbec','#ced1ca','#dca960','#d77f55','#aa6982'],[18,3,5,6,7]):
        print(f'<path fill="none" stroke="{color}" stroke-width="{size}" d="{"".join(segments)}"/>',file=out)
    for x,y,name in names.values():
        print(f'<text x="{x}" y="{y}" font-family="sans-serif" font-size="21" text-anchor="middle" fill="#173e42" stroke="white" stroke-width="4" paint-order="stroke">{name}</text>',file=out)
    print('</svg>',file=out)
print(len(names), 'labels', sum(map(len,paths.values())), 'road and river sections')
