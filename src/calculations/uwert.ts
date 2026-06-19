/**
 * U-Wert Berechnung nach DIN EN ISO 6946
 * Rgesamt = Rsi + Σ(d/λ) + Rse
 * U = 1 / Rgesamt  [W/(m²·K)]
 */

import type { Layer, ComponentType, UValueResult } from '@/types'

// Oberflächenwiderstände nach DIN EN ISO 6946 Tabelle 1 [m²·K/W]
const RSI: Record<ComponentType, number> = {
  wall: 0.13,
  roof: 0.10,
  floor: 0.17,
  ceiling: 0.10,
}

const RSE: Record<ComponentType, number> = {
  wall: 0.04,
  roof: 0.04,
  floor: 0.04,
  ceiling: 0.04,
}

export function calculateUValue(layers: Layer[], componentType: ComponentType): UValueResult {
  const rsi = RSI[componentType]
  const rse = RSE[componentType]

  const layerResults = layers.map(l => ({
    name: l.name,
    thickness: l.thickness,
    r: (l.thickness / 1000) / l.lambda,
  }))

  const rLayers = layerResults.reduce((sum, l) => sum + l.r, 0)
  const rTotal = rsi + rLayers + rse
  const uValue = 1 / rTotal
  const totalThickness = layers.reduce((sum, l) => sum + l.thickness, 0)

  return { rsi, rse, layers: layerResults, rTotal, uValue, totalThickness }
}
