import { useState } from 'react'
import { Trash2, Plus, GripVertical, Copy, ChevronDown, ChevronUp } from 'lucide-react'
import { useProjectStore } from '@/store/useProjectStore'
import { MATERIALS, CATEGORIES, MANUFACTURERS } from '@/data/materials'
import type { Layer } from '@/types'
import { cn } from '@/utils/cn'

function generateId() {
  return crypto.randomUUID()
}

const COMPONENT_LABELS = {
  wall: 'Wand',
  roof: 'Dach',
  floor: 'Boden',
  ceiling: 'Decke',
}

export function LayerEditor() {
  const { layers, componentType, addLayer, updateLayer, removeLayer, reorderLayers, setComponentType } = useProjectStore()
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [manufacturerFilter, setManufacturerFilter] = useState('')
  const [showMaterials, setShowMaterials] = useState(false)
  const [dragIdx, setDragIdx] = useState<number | null>(null)

  const filteredMaterials = MATERIALS.filter(m => {
    const matchSearch = m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.manufacturer.toLowerCase().includes(search.toLowerCase())
    const matchCat = !categoryFilter || m.category === categoryFilter
    const matchMfr = !manufacturerFilter || m.manufacturer === manufacturerFilter
    return matchSearch && matchCat && matchMfr
  })

  function addMaterial(mat: typeof MATERIALS[0]) {
    addLayer({
      id: generateId(),
      name: mat.name,
      thickness: 100,
      lambda: mat.lambda,
      mu: mat.mu,
      density: mat.density,
      heatCapacity: mat.heatCapacity,
      color: mat.color,
      materialId: mat.id,
    })
    setShowMaterials(false)
  }

  function addCustomLayer() {
    addLayer({
      id: generateId(),
      name: 'Neue Schicht',
      thickness: 100,
      lambda: 0.5,
      mu: 10,
      density: 1000,
      heatCapacity: 1000,
      color: '#94a3b8',
    })
  }

  function duplicateLayer(layer: Layer) {
    addLayer({ ...layer, id: generateId() })
  }

  function handleDragStart(idx: number) {
    setDragIdx(idx)
  }

  function handleDragOver(e: React.DragEvent, idx: number) {
    e.preventDefault()
    if (dragIdx === null || dragIdx === idx) return
    const newLayers = [...layers]
    const [moved] = newLayers.splice(dragIdx, 1)
    newLayers.splice(idx, 0, moved)
    reorderLayers(newLayers)
    setDragIdx(idx)
  }

  return (
    <div className="space-y-4">
      {/* Bauteiltyp */}
      <div className="flex gap-2 flex-wrap">
        {(Object.entries(COMPONENT_LABELS) as [keyof typeof COMPONENT_LABELS, string][]).map(([k, v]) => (
          <button
            key={k}
            onClick={() => setComponentType(k)}
            className={cn(
              'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
              componentType === k
                ? 'bg-blue-600 text-white'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700',
            )}
          >
            {v}
          </button>
        ))}
      </div>

      {/* Schichtliste */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-gray-400 px-1 mb-1">
          <span>← Außen</span>
          <span>Innen →</span>
        </div>
        {layers.length === 0 && (
          <div className="text-center py-8 text-gray-500 border border-dashed border-gray-700 rounded-lg">
            Keine Schichten. Material hinzufügen oder manuell eingeben.
          </div>
        )}
        {layers.map((layer, idx) => (
          <div
            key={layer.id}
            draggable
            onDragStart={() => handleDragStart(idx)}
            onDragOver={(e) => handleDragOver(e, idx)}
            onDragEnd={() => setDragIdx(null)}
            className={cn(
              'bg-gray-800 border border-gray-700 rounded-lg p-3 transition-opacity',
              dragIdx === idx && 'opacity-50',
            )}
          >
            <div className="flex items-center gap-2 mb-2">
              <div className="cursor-grab text-gray-600 hover:text-gray-400">
                <GripVertical size={16} />
              </div>
              <div className="w-4 h-4 rounded-sm flex-shrink-0" style={{ backgroundColor: layer.color }} />
              <input
                value={layer.name}
                onChange={e => updateLayer(layer.id, { name: e.target.value })}
                className="flex-1 bg-transparent text-sm font-medium text-white outline-none border-b border-transparent focus:border-blue-500"
              />
              <button onClick={() => duplicateLayer(layer)} className="text-gray-500 hover:text-gray-300 p-1">
                <Copy size={14} />
              </button>
              <button onClick={() => removeLayer(layer.id)} className="text-gray-500 hover:text-red-400 p-1">
                <Trash2 size={14} />
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <label className="flex flex-col gap-1">
                <span className="text-gray-400">Dicke [mm]</span>
                <input
                  type="number"
                  value={layer.thickness}
                  onChange={e => updateLayer(layer.id, { thickness: +e.target.value })}
                  className="bg-gray-900 border border-gray-700 rounded px-2 py-1 text-white w-full"
                  min={1}
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-gray-400">λ [W/(m·K)]</span>
                <input
                  type="number"
                  value={layer.lambda}
                  onChange={e => updateLayer(layer.id, { lambda: +e.target.value })}
                  className="bg-gray-900 border border-gray-700 rounded px-2 py-1 text-white w-full"
                  step={0.001}
                  min={0.001}
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-gray-400">μ [-]</span>
                <input
                  type="number"
                  value={layer.mu}
                  onChange={e => updateLayer(layer.id, { mu: +e.target.value })}
                  className="bg-gray-900 border border-gray-700 rounded px-2 py-1 text-white w-full"
                  min={1}
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-gray-400">ρ [kg/m³]</span>
                <input
                  type="number"
                  value={layer.density}
                  onChange={e => updateLayer(layer.id, { density: +e.target.value })}
                  className="bg-gray-900 border border-gray-700 rounded px-2 py-1 text-white w-full"
                  min={1}
                />
              </label>
            </div>
          </div>
        ))}
      </div>

      {/* Aktionen */}
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={addCustomLayer}
          className="flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg text-sm transition-colors"
        >
          <Plus size={16} />
          Manuell hinzufügen
        </button>
        <button
          onClick={() => setShowMaterials(!showMaterials)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm transition-colors"
        >
          {showMaterials ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          Aus Datenbank
        </button>
      </div>

      {/* Materialdatenbank */}
      {showMaterials && (
        <div className="bg-gray-800 border border-gray-700 rounded-lg p-4 space-y-3">
          <input
            placeholder="Material suchen..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 outline-none focus:border-blue-500"
          />
          <div className="flex gap-2 flex-wrap">
            <select
              value={categoryFilter}
              onChange={e => setCategoryFilter(e.target.value)}
              className="bg-gray-900 border border-gray-700 rounded px-2 py-1 text-xs text-white"
            >
              <option value="">Alle Kategorien</option>
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
            <select
              value={manufacturerFilter}
              onChange={e => setManufacturerFilter(e.target.value)}
              className="bg-gray-900 border border-gray-700 rounded px-2 py-1 text-xs text-white"
            >
              <option value="">Alle Hersteller</option>
              {MANUFACTURERS.map(m => <option key={m}>{m}</option>)}
            </select>
          </div>
          <div className="max-h-64 overflow-y-auto space-y-1">
            {filteredMaterials.map(mat => (
              <button
                key={mat.id}
                onClick={() => addMaterial(mat)}
                className="w-full text-left px-3 py-2 hover:bg-gray-700 rounded-lg transition-colors flex items-center gap-3"
              >
                <div className="w-4 h-4 rounded-sm flex-shrink-0" style={{ backgroundColor: mat.color }} />
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-white truncate">{mat.name}</div>
                  <div className="text-xs text-gray-400">{mat.category}{mat.manufacturer ? ` · ${mat.manufacturer}` : ''} · λ={mat.lambda}</div>
                </div>
              </button>
            ))}
            {filteredMaterials.length === 0 && (
              <div className="text-center py-4 text-gray-500 text-sm">Keine Materialien gefunden</div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
