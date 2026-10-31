import type { DisciplineId } from './company';

export type GalleryCategory = Extract<DisciplineId, 'hvac' | 'fire' | 'electrical'>;

export interface GalleryItem {
  src: string;
  caption: string;
  category: GalleryCategory;
}

// Vite turns every image in this folder into a hashed URL at build time.
const files = import.meta.glob<string>('../assets/projects/*.webp', {
  eager: true,
  import: 'default',
});

const captions: Record<string, string> = {
  'fire-032': 'Fire pump room — main & jockey pumps',
  'fire-033': 'External hydrant ring main',
  'fire-034': 'Fire pump skid with valve manifold',
  'fire-035': 'Fire water storage tanks',
  'hvac-036': 'Chilled water pump station',
  'hvac-037': 'Chiller plant with chilled water headers',
  'hvac-038': 'Condenser water piping & pumps',
  'hvac-039': 'Split / DX outdoor unit installation',
  'elec-044': 'LT PCC & MCC panel room',
  'elec-045': 'Vadodara International Airport — new terminal',
  'elec-046': 'Main LT switchboard line-up',
  'elec-047': 'Draw-out panel room',
  'elec-048': 'High bay lighting — industrial shed',
  'elec-049': 'DG set installation with exhaust',
  'elec-050': 'Factory floor power distribution',
  'elec-051': 'Industrial building — complete electrification',
  'elec-052': 'Transformer yard installation',
  'elec-053': 'Transformer-2 enclosure, 11 kV',
  'elec-054': 'Hotel Oasis, Surat',
  'elec-055': 'Commercial floor lighting & raceways',
  'elec-056': 'Warehouse LED lighting layout',
  'elec-057': 'Oil-cooled distribution transformer',
  'elec-058': 'Transformers ready for commissioning',
  'elec-059': 'Outdoor switchyard structure',
  'elec-060': 'Substation erection in progress',
  'elec-061': 'Office floor lighting & power',
  'elec-062': 'High mast lighting',
};

const categoryOf = (key: string): GalleryCategory =>
  key.startsWith('fire') ? 'fire' : key.startsWith('hvac') ? 'hvac' : 'electrical';

export const gallery: GalleryItem[] = Object.entries(files)
  .map(([path, src]) => {
    const key = path.split('/').pop()!.replace('.webp', '');
    return { src, caption: captions[key] ?? 'Project site', category: categoryOf(key) };
  })
  .sort((a, b) => a.category.localeCompare(b.category));

export const imageByKey = (key: string): string => {
  const hit = Object.entries(files).find(([p]) => p.endsWith(`/${key}.webp`));
  if (!hit) throw new Error(`Missing image: ${key}`);
  return hit[1];
};
