export type ComponentType = 'wall' | 'roof' | 'floor' | 'ceiling'

export interface Material {
  id: string
  name: string
  manufacturer: string
  category: string
  lambda: number       // W/(m·K)
  density: number      // kg/m³
  heatCapacity: number // J/(kg·K)
  mu: number           // diffusion resistance
  color: string
}

export interface Layer {
  id: string
  name: string
  thickness: number    // mm
  lambda: number       // W/(m·K)
  mu: number
  density: number      // kg/m³
  heatCapacity: number // J/(kg·K)
  color: string
  materialId?: string
}

export interface UValueResult {
  rsi: number
  rse: number
  layers: { name: string; thickness: number; r: number }[]
  rTotal: number
  uValue: number
  totalThickness: number
}

export interface TemperatureResult {
  layers: { name: string; tempIn: number; tempOut: number }[]
  boundaryTemps: number[]
}

export interface GlaserResult {
  layers: { name: string; pSat: number; pActual: number }[]
  hasMoisture: boolean
  warning: 'none' | 'minor' | 'critical'
}

export interface Project {
  id: string
  name: string
  componentType: ComponentType
  layers: Layer[]
  createdAt: string
  updatedAt: string
}
