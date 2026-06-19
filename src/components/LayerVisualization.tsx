import { useProjectStore } from '@/store/useProjectStore'

export function LayerVisualization() {
  const { layers } = useProjectStore()

  if (layers.length === 0) return (
    <div className="bg-gray-800 border border-gray-700 rounded-xl p-6 text-center text-gray-500">
      Keine Schichten zum Anzeigen
    </div>
  )

  const totalThickness = layers.reduce((sum, l) => sum + l.thickness, 0)
  const MIN_PERCENT = 3

  function getPercent(thickness: number) {
    const raw = (thickness / totalThickness) * 100
    return Math.max(raw, MIN_PERCENT)
  }

  const totalPercent = layers.reduce((sum, l) => sum + getPercent(l.thickness), 0)

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-xl p-6 space-y-4">
      <h2 className="text-lg font-bold text-white">Bauteilvisualisierung</h2>
      <div className="flex items-center justify-between text-xs text-gray-400 mb-2">
        <span>← Außen</span>
        <span>Innen →</span>
      </div>

      {/* Maßstäbliche Darstellung */}
      <div className="flex h-40 rounded-lg overflow-hidden border border-gray-600">
        {layers.map((layer) => {
          const pct = (getPercent(layer.thickness) / totalPercent) * 100
          return (
            <div
              key={layer.id}
              style={{ width: `${pct}%`, backgroundColor: layer.color }}
              className="relative group flex-shrink-0 overflow-hidden"
              title={`${layer.name}: ${layer.thickness} mm`}
            >
              {/* Tooltip on hover */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/50">
                <div className="text-center p-1">
                  <div className="text-white text-xs font-semibold leading-tight">{layer.name}</div>
                  <div className="text-gray-300 text-xs">{layer.thickness} mm</div>
                  <div className="text-gray-300 text-xs">λ={layer.lambda}</div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Legende */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {layers.map((layer) => (
          <div key={layer.id} className="flex items-center gap-2 text-xs">
            <div className="w-4 h-4 rounded-sm flex-shrink-0" style={{ backgroundColor: layer.color }} />
            <span className="text-gray-300 truncate">{layer.name}</span>
            <span className="text-gray-500 ml-auto flex-shrink-0">{layer.thickness} mm</span>
          </div>
        ))}
      </div>

      <div className="text-xs text-gray-500 text-center">
        Gesamtdicke: {totalThickness} mm
      </div>
    </div>
  )
}
