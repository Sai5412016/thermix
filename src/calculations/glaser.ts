/**
 * Glaser-Verfahren nach DIN 4108-3
 * Prüft Tauwasserausfall in der Konstruktion durch Vergleich von
 * Wasserdampfdruck und Sättigungsdampfdruck an den Schichtgrenzen
 */

import type { Layer, ComponentType, GlaserResult } from '@/types'
import { calculateUValue } from './uwert'
import { calculateTemperature } from './temperature'

// Magnus-Formel: Sättigungsdampfdruck in Pa
function saturationPressure(tempC: number): number {
  return 610.5 * Math.exp((17.269 * tempC) / (237.3 + tempC))
}

export function calculateGlaser(
  layers: Layer[],
  componentType: ComponentType,
  tempInside: number,
  tempOutside: number,
  rhInside: number,    // % 0-100
  rhOutside: number,   // % 0-100
): GlaserResult {
  const uResult = calculateUValue(layers, componentType)
  const tResult = calculateTemperature(layers, componentType, tempInside, tempOutside)

  const pSatInside = saturationPressure(tempInside) * (rhInside / 100)
  const pSatOutside = saturationPressure(tempOutside) * (rhOutside / 100)

  // sd-Widerstände
  const sdTotal = layers.reduce((sum, l) => sum + l.mu * (l.thickness / 1000), 0)
  const deltap = pSatInside - pSatOutside

  let sdAcc = 0
  let hasMoisture = false
  let maxExcess = 0

  const layerResults = uResult.layers.map((l, i) => {
    const layer = layers[i]
    const pSat = saturationPressure(tResult.boundaryTemps[i + 1])
    sdAcc += layer.mu * (l.thickness / 1000)
    const pActual = pSatInside - deltap * (sdAcc / sdTotal)
    const excess = pActual - pSat
    if (excess > 0) {
      hasMoisture = true
      maxExcess = Math.max(maxExcess, excess)
    }
    return { name: l.name, pSat, pActual }
  })

  const warning: GlaserResult['warning'] =
    !hasMoisture ? 'none' : maxExcess > 200 ? 'critical' : 'minor'

  return { layers: layerResults, hasMoisture, warning }
}
