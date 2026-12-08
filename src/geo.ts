import { feature } from 'topojson-client';
import { geoMercator, geoPath, geoGraticule10 } from 'd3-geo';
// @ts-ignore
import topo110 from 'world-atlas/countries-110m.json';
// @ts-ignore
import topo50 from 'world-atlas/countries-50m.json';

export const SCALE = 900;
export const proj = geoMercator().scale(SCALE).translate([0, 0]);
const path = (geoPath(proj) as any).digits(1);
const build = (topo: any) =>
  (feature(topo, topo.objects.countries) as any).features
    .filter((f: any) => f.id !== '010')
    .map((f: any) => ({ id: String(f.id), name: f.properties.name, d: path(f) as string, b: (path as any).bounds(f) as [[number, number], [number, number]] }));
export const C110 = build(topo110);
export const C50 = build(topo50);
export const GRAT = path(geoGraticule10()) as string;
export const project = (lon: number, lat: number): [number, number] => proj([lon, lat]) as [number, number];
export const arcPath = (a: [number, number], b: [number, number]) =>
  path({ type: 'LineString', coordinates: [a, b] } as any) as string;

// Bereketli Hilal: ülke bazlı yaklaşık vurgu (ISO sayısal kodları)
export const HILAL_IDS = new Set(['368', '760', '422', '376', '275', '400']); // Irak, Suriye, Lübnan, İsrail, Filistin, Ürdün
export const PLACES = {
  istanbul: { lon: 28.978, lat: 41.008, name: 'İSTANBUL' },
  gobekli: { lon: 38.922, lat: 37.223, name: 'GÖBEKLİ TEPE' },
  catal: { lon: 32.828, lat: 37.667, name: 'ÇATALHÖYÜK' },
  eriha: { lon: 35.444, lat: 31.871, name: 'ERİHA' },
  babil: { lon: 44.420, lat: 32.536, name: 'BABİL' },
  giza: { lon: 31.134, lat: 29.979, name: 'GİZA' },
  atina: { lon: 23.727, lat: 37.984, name: 'ATİNA' },
  roma: { lon: 12.496, lat: 41.903, name: 'ROMA' },
  mohenjo: { lon: 68.135, lat: 27.325, name: 'MOHENJO-DARO' },
};

export const FEATS110: any[] = (feature(topo110 as any, (topo110 as any).objects.countries) as any).features.filter((f: any) => f.id !== '010');

// Yaklaşık nehir hatları (şematik, [lon, lat])
export const RIVERS: Record<string, [number, number][]> = {
  FIRAT: [[39.5, 39.0], [38.6, 37.6], [38.0, 36.7], [40.4, 35.9], [42.0, 34.4], [43.8, 33.4], [44.4, 32.5], [46.5, 31.0], [47.5, 30.4]],
  DİCLE: [[40.9, 38.4], [41.2, 37.4], [42.5, 36.8], [43.1, 36.0], [43.5, 34.5], [44.4, 33.3], [45.3, 32.5], [47.0, 31.0], [47.5, 30.5]],
};
export const CITIES = {
  babil: { lon: 44.42, lat: 32.54, name: 'BABİL' }, uruk: { lon: 45.64, lat: 31.32, name: 'URUK' }, ur: { lon: 46.10, lat: 30.96, name: 'UR' }, ninova: { lon: 43.15, lat: 36.36, name: 'NİNOVA' },
};
