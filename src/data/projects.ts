import manifest from './manifest.json'
export type Category = 'Book Art' | 'Branding' | 'Packaging' | 'Advertising'
export interface Project { id: string; title: string; category: Category; description: string; images: string[]; illustrations?: string[] }
export const dims = manifest as unknown as Record<string, [number, number]>
export const full = (k: string): string => `/art/${k}.webp`
export const thumb = (k: string): string => `/art/t/${k}.webp`
export const ratio = (k: string): number => dims[k][0] / dims[k][1]
const ids = (p: string, n: number): string[] => Array.from({ length: n }, (_, i) => p + String(i).padStart(2, '0'))
export const projects: Project[] = [
  { id: 'myth-revealed', title: 'Myth Revealed', category: 'Book Art', description: 'Graduation project: a 16-page bilingual (Arabic and English) book on Zeus, Hades, Poseidon, Athena, Persephone and Medusa, with a companion brochure.',
    images: ['m01', 'm04', 'm05', 'm06', 'm07', 'm08', 'm09', 'm10', 'm11', 'm12', 'm13', 'm14', 'm15', 'm16', 'm02', 'm03', 'b1', 'b2', 'poster'], illustrations: ['m04', 'm06', 'm08', 'm10', 'm12', 'm14'] },
  { id: 'new-valley-identity', title: 'New Valley Governorate Identity', category: 'Branding', description: 'Brand guidelines (2025): logo inspiration and suggestions, palette, typography, usage rules, then the identity applied to signage, products and buildings.', images: ids('i', 26) },
  { id: 'pharma-packaging', title: 'Orovex and Adol Packaging', category: 'Packaging', description: 'Dielines and 3D renders for a mint mouthwash (Orovex) and a strawberry paracetamol syrup (Adol).', images: ['oro_r', 'oro_d', 'ado_r1', 'ado_r2', 'ado_d'] },
  { id: 'naturalist', title: 'Naturalist Caramel Doughnut', category: 'Advertising', description: 'Product visual for a caramel doughnut drink.', images: ['natur'] },
  { id: 'nescafe', title: 'Nescafé Gold', category: 'Advertising', description: 'Product visual: “It all starts with a Nescafé”.', images: ['nescafe'] },
  { id: 'ahbabt-waghdan', title: 'أحببت وغدًا — Book Cover', category: 'Book Art', description: 'Full jacket design: front, spine and back.', images: ['jacket'] },
]
/** Selected works: [project index, image key] */
export const selected: ReadonlyArray<readonly [number, string]> = [[0, 'm01'], [1, 'i01'], [2, 'oro_r'], [0, 'm10'], [4, 'nescafe'], [1, 'i11'], [5, 'jacket'], [2, 'ado_r1'], [3, 'natur'], [1, 'i06'], [0, 'm12'], [1, 'i18']]
export interface WorkItem { p: number; i: number; k: string; tags: string[] }
export const allWorks: WorkItem[] = projects.flatMap((pr, p) => pr.images.flatMap((k, i) => {
  if (p === 0 && k.startsWith('m') && k !== 'm01' && !pr.illustrations?.includes(k)) return []
  return [{ p, i, k, tags: [pr.category, ...(pr.illustrations?.includes(k) ? ['Illustration'] : [])] }]
}))
export const filters = ['All', 'Book Art', 'Branding', 'Packaging', 'Advertising', 'Illustration'] as const
