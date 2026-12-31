// Builds src/data/map.json from Natural Earth country outlines.
import fs from 'fs';import {geoMercator,geoPath,geoGraticule10} from 'd3-geo';import {feature} from 'topojson-client';
const w=JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-50m.json'));
const proj=geoMercator().center([-90,24]).scale(760).translate([500,300]).clipExtent([[0,0],[1000,600]]);
const p=geoPath(proj).digits(1);
const all=feature(w,w.objects.countries).features;
const tt=all.find(f=>f.properties.name==='Trinidad and Tobago');
const pts={trinidad:[-61.4,10.5],tampa:[-82.46,27.95],irvine:[-117.8,33.68]};
fs.writeFileSync('src/data/map.json',JSON.stringify({land:p({type:'FeatureCollection',features:all}),tt:p(tt),pts:Object.fromEntries(Object.entries(pts).map(([k,v])=>[k,proj(v).map(n=>+n.toFixed(1))]))}));
