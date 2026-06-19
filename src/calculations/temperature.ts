/**
 * Temperaturverlauf durch ein Bauteil
 * Linearer Abfall proportional zum Wärmedurchgangswiderstand
 * Grundlage: DIN EN ISO 6946
 */

import type { Layer, ComponentType, TemperatureResult } from '@/types'
import { calculateUValue } from './uwert'

export function calculateTemperature(
  layers: Layer[],
  componentType: ComponentType,
  tempInside: number,
  tempOutside: number,
): TemperatureResult {
  const result = calculateUValue(layers, componentType)
  const deltaT = tempInside - tempOutside
  const q = result.uValue * deltaT // Wärmestromdichte W/m²

  const boundaryTemps: number[] = []
  let currentTemp = tempInside - q * result.rsi
  boundaryTemps.push(tempInside)
  boundaryTemps.push(currentTemp)

  const layerResults = result.layers.map(l => {
    const tempIn = currentTemp
    currentTemp = currentTemp - q * l.r
    boundaryTemps.push(currentTemp)
    return { name: l.name, tempIn, tempOut: currentTemp }
  })

  return { layers: layerResults, boundaryTemps }
}
