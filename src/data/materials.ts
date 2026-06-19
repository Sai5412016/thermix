import type { Material } from '@/types'

export const MATERIALS: Material[] = [
  // Mauerwerk & Beton
  { id: 'concrete', name: 'Beton', manufacturer: '', category: 'Mauerwerk', lambda: 2.1, density: 2400, heatCapacity: 1000, mu: 80, color: '#9ca3af' },
  { id: 'lightweight-concrete', name: 'Leichtbeton', manufacturer: '', category: 'Mauerwerk', lambda: 0.68, density: 1400, heatCapacity: 1000, mu: 15, color: '#b0b8c4' },
  { id: 'brick', name: 'Mauerziegel', manufacturer: '', category: 'Mauerwerk', lambda: 0.56, density: 1400, heatCapacity: 1000, mu: 10, color: '#c97044' },
  { id: 'sand-lime', name: 'Kalksandstein', manufacturer: '', category: 'Mauerwerk', lambda: 1.0, density: 1800, heatCapacity: 1000, mu: 25, color: '#e8e0d0' },
  { id: 'aac', name: 'Porenbeton (AAC)', manufacturer: 'Ytong', category: 'Mauerwerk', lambda: 0.12, density: 400, heatCapacity: 1000, mu: 5, color: '#f0ede8' },

  // Putz & Mörtel
  { id: 'plaster-outside', name: 'Außenputz', manufacturer: '', category: 'Putz', lambda: 0.87, density: 1800, heatCapacity: 1000, mu: 35, color: '#d4cfc7' },
  { id: 'plaster-inside', name: 'Innenputz (Kalk-Gips)', manufacturer: '', category: 'Putz', lambda: 0.7, density: 1400, heatCapacity: 1000, mu: 10, color: '#ede9e1' },
  { id: 'gypsum-board', name: 'Gipskartonplatte', manufacturer: 'Knauf', category: 'Putz', lambda: 0.25, density: 900, heatCapacity: 1000, mu: 10, color: '#f5f0e8' },

  // Holz
  { id: 'softwood', name: 'Nadelholz', manufacturer: '', category: 'Holz', lambda: 0.13, density: 600, heatCapacity: 1600, mu: 50, color: '#c8a46e' },
  { id: 'hardwood', name: 'Laubholz', manufacturer: '', category: 'Holz', lambda: 0.18, density: 800, heatCapacity: 1600, mu: 200, color: '#a0724a' },
  { id: 'osb', name: 'OSB-Platte', manufacturer: '', category: 'Holz', lambda: 0.13, density: 650, heatCapacity: 1700, mu: 200, color: '#c8a060' },
  { id: 'plywood', name: 'Sperrholz', manufacturer: '', category: 'Holz', lambda: 0.13, density: 700, heatCapacity: 1600, mu: 150, color: '#d4b06a' },

  // Dämmung – Mineralwolle
  { id: 'mw-035', name: 'Mineralwolle WLG 035', manufacturer: 'Isover', category: 'Dämmung', lambda: 0.035, density: 20, heatCapacity: 1030, mu: 1, color: '#f5d78e' },
  { id: 'mw-032', name: 'Mineralwolle WLG 032', manufacturer: 'Rockwool', category: 'Dämmung', lambda: 0.032, density: 30, heatCapacity: 1030, mu: 1, color: '#f5c878' },
  { id: 'mw-knauf-035', name: 'Insulation 035', manufacturer: 'Knauf', category: 'Dämmung', lambda: 0.035, density: 20, heatCapacity: 1030, mu: 1, color: '#f0d080' },

  // Dämmung – EPS/XPS
  { id: 'eps-040', name: 'EPS WLG 040', manufacturer: '', category: 'Dämmung', lambda: 0.040, density: 20, heatCapacity: 1500, mu: 40, color: '#f9f871' },
  { id: 'eps-032', name: 'EPS WLG 032', manufacturer: 'Austrotherm', category: 'Dämmung', lambda: 0.032, density: 30, heatCapacity: 1500, mu: 60, color: '#f5f055' },
  { id: 'xps-035', name: 'XPS WLG 035', manufacturer: 'Austrotherm', category: 'Dämmung', lambda: 0.035, density: 35, heatCapacity: 1500, mu: 100, color: '#6fc7e8' },

  // Dämmung – Holzfaser
  { id: 'hf-gutex-040', name: 'Thermowall 040', manufacturer: 'Gutex', category: 'Dämmung', lambda: 0.040, density: 140, heatCapacity: 2100, mu: 5, color: '#c8906a' },
  { id: 'hf-steico-038', name: 'Steicoflex 038', manufacturer: 'Steico', category: 'Dämmung', lambda: 0.038, density: 50, heatCapacity: 2100, mu: 5, color: '#be8050' },
  { id: 'hf-pavatex-038', name: 'Isolair 038', manufacturer: 'Pavatex', category: 'Dämmung', lambda: 0.038, density: 140, heatCapacity: 2100, mu: 5, color: '#b87848' },

  // Dämmung – PU/PIR
  { id: 'pur-024', name: 'PUR WLG 024', manufacturer: 'Puren', category: 'Dämmung', lambda: 0.024, density: 35, heatCapacity: 1500, mu: 60, color: '#c8e6c9' },
  { id: 'pir-022', name: 'PIR WLG 022', manufacturer: 'Bauder', category: 'Dämmung', lambda: 0.022, density: 35, heatCapacity: 1500, mu: 80, color: '#a5d6a7' },

  // Estrich & Boden
  { id: 'cement-screed', name: 'Zementestrich', manufacturer: '', category: 'Boden', lambda: 1.4, density: 2000, heatCapacity: 1000, mu: 25, color: '#b0a898' },
  { id: 'anhydrite-screed', name: 'Anhydritestrich', manufacturer: '', category: 'Boden', lambda: 1.2, density: 2100, heatCapacity: 1000, mu: 30, color: '#c0b8a8' },

  // Folien & Membranen
  { id: 'pe-foil', name: 'PE-Folie (Dampfbremse)', manufacturer: 'Pro Clima', category: 'Folien', lambda: 0.33, density: 700, heatCapacity: 2200, mu: 100000, color: '#e0e0ff' },
  { id: 'intello', name: 'Intello Plus (Dampfbremse)', manufacturer: 'Pro Clima', category: 'Folien', lambda: 0.33, density: 700, heatCapacity: 2200, mu: 75000, color: '#d0d8ff' },
]

export const CATEGORIES = [...new Set(MATERIALS.map(m => m.category))]
export const MANUFACTURERS = [...new Set(MATERIALS.map(m => m.manufacturer).filter(Boolean))]
