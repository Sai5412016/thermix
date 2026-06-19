import { useState } from 'react'
import { Layers, BarChart3, Thermometer, Droplets, Save, FolderOpen, Plus } from 'lucide-react'
import { LayerEditor } from './components/LayerEditor'
import { ResultPanel } from './components/ResultPanel'
import { LayerVisualization } from './components/LayerVisualization'
import { TemperatureChart } from './components/TemperatureChart'
import { GlaserChart } from './components/GlaserChart'
import { useProjectStore } from './store/useProjectStore'
import { cn } from './utils/cn'

type Tab = 'build' | 'visual' | 'temp' | 'glaser'

const TABS: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: 'build', label: 'Aufbau', icon: <Layers size={18} /> },
  { id: 'visual', label: 'Grafik', icon: <BarChart3 size={18} /> },
  { id: 'temp', label: 'Temperatur', icon: <Thermometer size={18} /> },
  { id: 'glaser', label: 'Feuchte', icon: <Droplets size={18} /> },
]

export default function App() {
  const [tab, setTab] = useState<Tab>('build')
  const [showProjects, setShowProjects] = useState(false)
  const { projectName, setProjectName, saveProject, loadProject, deleteProject, newProject, projects } = useProjectStore()

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-900 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-sm">U</div>
            <span className="font-bold text-lg">Thermix</span>
            <span className="text-xs text-gray-500 hidden sm:block">Bauphysik · Profi-Rechner</span>
          </div>

          <div className="flex-1 min-w-0">
            <input
              value={projectName}
              onChange={e => setProjectName(e.target.value)}
              className="bg-transparent text-sm text-gray-300 outline-none border-b border-transparent focus:border-blue-500 w-full max-w-xs"
              placeholder="Projektname..."
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={saveProject}
              className="flex items-center gap-1 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 rounded-lg text-xs transition-colors"
            >
              <Save size={14} />
              <span className="hidden sm:block">Speichern</span>
            </button>
            <button
              onClick={() => setShowProjects(!showProjects)}
              className="flex items-center gap-1 px-3 py-1.5 bg-gray-700 hover:bg-gray-600 rounded-lg text-xs transition-colors"
            >
              <FolderOpen size={14} />
              <span className="hidden sm:block">Projekte</span>
            </button>
            <button
              onClick={newProject}
              className="flex items-center gap-1 px-3 py-1.5 bg-gray-700 hover:bg-gray-600 rounded-lg text-xs transition-colors"
            >
              <Plus size={14} />
              <span className="hidden sm:block">Neu</span>
            </button>
          </div>
        </div>

        {/* Projekte-Dropdown */}
        {showProjects && (
          <div className="border-t border-gray-800 bg-gray-900 px-4 py-3 max-w-6xl mx-auto">
            {projects.length === 0 ? (
              <div className="text-sm text-gray-500">Noch keine gespeicherten Projekte.</div>
            ) : (
              <div className="flex flex-wrap gap-2">
                {projects.map(p => (
                  <div key={p.id} className="flex items-center gap-1 bg-gray-800 rounded-lg px-3 py-1.5">
                    <button onClick={() => { loadProject(p.id); setShowProjects(false) }} className="text-sm text-white hover:text-blue-400">
                      {p.name}
                    </button>
                    <button onClick={() => deleteProject(p.id)} className="text-gray-500 hover:text-red-400 text-xs ml-2">✕</button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tabs */}
        <div className="border-t border-gray-800 max-w-6xl mx-auto px-4 flex gap-0 overflow-x-auto">
          {TABS.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={cn(
                'flex items-center gap-2 px-4 py-3 text-sm border-b-2 transition-colors whitespace-nowrap',
                tab === t.id
                  ? 'border-blue-500 text-blue-400'
                  : 'border-transparent text-gray-400 hover:text-gray-200',
              )}
            >
              {t.icon}
              {t.label}
            </button>
          ))}
        </div>
      </header>

      {/* Content */}
      <main className="max-w-6xl mx-auto px-4 py-6">
        {tab === 'build' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-gray-800 border border-gray-700 rounded-xl p-6">
              <h2 className="text-lg font-bold text-white mb-4">Schichtaufbau</h2>
              <LayerEditor />
            </div>
            <div>
              <ResultPanel />
            </div>
          </div>
        )}
        {tab === 'visual' && <LayerVisualization />}
        {tab === 'temp' && <TemperatureChart />}
        {tab === 'glaser' && <GlaserChart />}
      </main>

      <footer className="border-t border-gray-800 mt-12 py-6 text-center text-xs text-gray-600">
        Thermix – Bauphysik-Rechner · Berechnungen nach DIN EN ISO 6946 & DIN 4108-3 · Keine Gewähr für Planungszwecke
      </footer>
    </div>
  )
}
