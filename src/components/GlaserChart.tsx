import { useMemo } from 'react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { useProjectStore } from '@/store/useProjectStore'
import { calculateGlaser } from '@/calculations/glaser'
import { cn } from '@/utils/cn'

export function GlaserChart() {
  const { layers, componentType, tempInside, tempOutside, rhInside, rhOutside, setRhInside, setRhOutside } = useProjectStore()

  const result = useMemo(() => {
    if (layers.length === 0) return null
    try {
      return calculateGlaser(layers, componentType, tempInside, tempOutside, rhInside, rhOutside)
    } catch {
      return null
    }
  }, [layers, componentType, tempInside, tempOutside, rhInside, rhOutside])

  const chartData = useMemo(() => {
    if (!result) return []
    return result.layers.map(l => ({
      name: l.name,
      pSat: Math.round(l.pSat),
      pAct: Math.round(l.pActual),
    }))
  }, [result])

  const warningConfig = {
    none: { label: 'Kein Tauwasser', cls: 'bg-green-900/30 border-green-700 text-green-400' },
    minor: { label: 'Geringer Tauwasserausfall – prüfen!', cls: 'bg-yellow-900/30 border-yellow-700 text-yellow-400' },
    critical: { label: 'Kritischer Tauwasserausfall – Konstruktion überarbeiten!', cls: 'bg-red-900/30 border-red-700 text-red-400' },
  }

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-xl p-6 space-y-4">
      <h2 className="text-lg font-bold text-white">Feuchteschutz (Glaser-Verfahren)</h2>
      <p className="text-xs text-gray-400">nach DIN 4108-3</p>

      <div className="grid grid-cols-2 gap-4">
        <label className="flex flex-col gap-1">
          <span className="text-xs text-gray-400">rel. Feuchte innen [%]</span>
          <input type="number" value={rhInside} onChange={e => setRhInside(+e.target.value)}
            className="bg-gray-900 border border-gray-700 rounded px-3 py-2 text-white text-sm" min={0} max={100} />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-xs text-gray-400">rel. Feuchte außen [%]</span>
          <input type="number" value={rhOutside} onChange={e => setRhOutside(+e.target.value)}
            className="bg-gray-900 border border-gray-700 rounded px-3 py-2 text-white text-sm" min={0} max={100} />
        </label>
      </div>

      {result && (
        <div className={cn('flex items-center gap-2 px-3 py-2 rounded-lg text-sm border', warningConfig[result.warning].cls)}>
          {result.warning === 'none' ? '✓' : '⚠'} {warningConfig[result.warning].label}
        </div>
      )}

      {chartData.length > 0 ? (
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 60 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="name" tick={{ fill: '#9ca3af', fontSize: 10 }} angle={-40} textAnchor="end" interval={0} />
              <YAxis tick={{ fill: '#9ca3af', fontSize: 11 }} unit=" Pa" />
              <Tooltip
                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
                labelStyle={{ color: '#f3f4f6' }}
              />
              <Legend wrapperStyle={{ color: '#9ca3af', fontSize: 12, paddingTop: 8 }} />
              <Area type="monotone" dataKey="pSat" name="Sättigungsdampfdruck" stroke="#22c55e" fill="#22c55e20" strokeWidth={2} />
              <Area type="monotone" dataKey="pAct" name="Wasserdampfdruck" stroke="#3b82f6" fill="#3b82f620" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="h-48 flex items-center justify-center text-gray-500">
          Schichten hinzufügen um Feuchteanalyse zu berechnen
        </div>
      )}
    </div>
  )
}
