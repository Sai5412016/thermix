import { useMemo } from 'react'
import { useProjectStore } from '@/store/useProjectStore'
import { calculateUValue } from '@/calculations/uwert'
import { cn } from '@/utils/cn'

const GEG_LIMITS: Record<string, number> = {
  wall: 0.24,
  roof: 0.20,
  floor: 0.30,
  ceiling: 0.20,
}

export function ResultPanel() {
  const { layers, componentType } = useProjectStore()

  const result = useMemo(() => {
    if (layers.length === 0) return null
    try {
      return calculateUValue(layers, componentType)
    } catch {
      return null
    }
  }, [layers, componentType])

  if (!result) return (
    <div className="bg-gray-800 border border-gray-700 rounded-xl p-6 text-center text-gray-500">
      Schichten hinzufügen um Ergebnisse zu sehen
    </div>
  )

  const gegLimit = GEG_LIMITS[componentType]
  const gegOk = result.uValue <= gegLimit
  const passivhausOk = result.uValue <= 0.15

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-xl p-6 space-y-4">
      <h2 className="text-lg font-bold text-white">Ergebnis</h2>

      {/* U-Wert groß */}
      <div className="text-center py-4 border border-gray-700 rounded-lg">
        <div className="text-xs text-gray-400 mb-1">U-Wert</div>
        <div className={cn(
          'text-4xl font-bold',
          result.uValue <= 0.15 ? 'text-green-400' :
          result.uValue <= gegLimit ? 'text-blue-400' :
          'text-red-400',
        )}>
          {result.uValue.toFixed(3)}
        </div>
        <div className="text-sm text-gray-400 mt-1">W/(m²·K)</div>
      </div>

      {/* Details */}
      <div className="grid grid-cols-2 gap-3 text-sm">
        <div className="bg-gray-900 rounded-lg p-3">
          <div className="text-gray-400 text-xs">R-Wert gesamt</div>
          <div className="text-white font-semibold">{result.rTotal.toFixed(3)} m²·K/W</div>
        </div>
        <div className="bg-gray-900 rounded-lg p-3">
          <div className="text-gray-400 text-xs">Gesamtdicke</div>
          <div className="text-white font-semibold">{result.totalThickness} mm</div>
        </div>
        <div className="bg-gray-900 rounded-lg p-3">
          <div className="text-gray-400 text-xs">Rsi</div>
          <div className="text-white font-semibold">{result.rsi} m²·K/W</div>
        </div>
        <div className="bg-gray-900 rounded-lg p-3">
          <div className="text-gray-400 text-xs">Rse</div>
          <div className="text-white font-semibold">{result.rse} m²·K/W</div>
        </div>
      </div>

      {/* Normprüfung */}
      <div className="space-y-2">
        <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Normprüfung</div>
        <NormBadge label={`GEG (≤ ${gegLimit} W/m²K)`} ok={gegOk} />
        <NormBadge label="Passivhaus (≤ 0.15 W/m²K)" ok={passivhausOk} />
      </div>

      {/* Schichten-Aufschlüsselung */}
      <div className="space-y-1">
        <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Schichtwiderstände</div>
        {result.layers.map((l, i) => (
          <div key={i} className="flex justify-between text-xs py-1 border-b border-gray-700 last:border-0">
            <span className="text-gray-300">{l.name}</span>
            <span className="text-gray-400">{l.r.toFixed(3)} m²·K/W</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function NormBadge({ label, ok }: { label: string; ok: boolean }) {
  return (
    <div className={cn(
      'flex items-center gap-2 px-3 py-2 rounded-lg text-sm',
      ok ? 'bg-green-900/30 border border-green-700 text-green-400' : 'bg-red-900/30 border border-red-700 text-red-400',
    )}>
      <span>{ok ? '✓' : '✗'}</span>
      <span>{label}</span>
    </div>
  )
}
