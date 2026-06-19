import { useMemo } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine, ResponsiveContainer } from 'recharts'
import { useProjectStore } from '@/store/useProjectStore'
import { calculateTemperature } from '@/calculations/temperature'

export function TemperatureChart() {
  const { layers, componentType, tempInside, tempOutside, setTempInside, setTempOutside } = useProjectStore()

  const result = useMemo(() => {
    if (layers.length === 0) return null
    try {
      return calculateTemperature(layers, componentType, tempInside, tempOutside)
    } catch {
      return null
    }
  }, [layers, componentType, tempInside, tempOutside])

  const chartData = useMemo(() => {
    if (!result) return []
    const labels = ['Innenluft', ...layers.map(l => l.name), 'Außenluft']
    return result.boundaryTemps.map((temp, i) => ({
      name: labels[i] ?? `Grenze ${i}`,
      temp: Math.round(temp * 10) / 10,
    }))
  }, [result, layers])

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-xl p-6 space-y-4">
      <h2 className="text-lg font-bold text-white">Temperaturverlauf</h2>

      {/* Eingaben */}
      <div className="grid grid-cols-2 gap-4">
        <label className="flex flex-col gap-1">
          <span className="text-xs text-gray-400">Innentemperatur [°C]</span>
          <input
            type="number"
            value={tempInside}
            onChange={e => setTempInside(+e.target.value)}
            className="bg-gray-900 border border-gray-700 rounded px-3 py-2 text-white text-sm"
          />
        </label>
        <label className="flex flex-col gap-1">
          <span className="text-xs text-gray-400">Außentemperatur [°C]</span>
          <input
            type="number"
            value={tempOutside}
            onChange={e => setTempOutside(+e.target.value)}
            className="bg-gray-900 border border-gray-700 rounded px-3 py-2 text-white text-sm"
          />
        </label>
      </div>

      {chartData.length > 0 ? (
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 60 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis
                dataKey="name"
                tick={{ fill: '#9ca3af', fontSize: 10 }}
                angle={-40}
                textAnchor="end"
                interval={0}
              />
              <YAxis tick={{ fill: '#9ca3af', fontSize: 11 }} unit="°C" />
              <Tooltip
                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
                labelStyle={{ color: '#f3f4f6' }}
                itemStyle={{ color: '#60a5fa' }}
                formatter={(v) => [`${v} °C`, 'Temperatur']}
              />
              <ReferenceLine y={0} stroke="#ef4444" strokeDasharray="3 3" label={{ value: '0°C', fill: '#ef4444', fontSize: 10 }} />
              <Line type="monotone" dataKey="temp" stroke="#60a5fa" strokeWidth={2} dot={{ fill: '#60a5fa', r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="h-48 flex items-center justify-center text-gray-500">
          Schichten hinzufügen um Temperaturverlauf zu berechnen
        </div>
      )}

      {/* Grenzschicht-Tabelle */}
      {result && (
        <div className="space-y-1">
          <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Grenzschichttemperaturen</div>
          {chartData.map((d, i) => (
            <div key={i} className="flex justify-between text-xs py-1 border-b border-gray-700 last:border-0">
              <span className="text-gray-300">{d.name}</span>
              <span className={d.temp < 0 ? 'text-blue-400' : 'text-orange-400'}>{d.temp} °C</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
