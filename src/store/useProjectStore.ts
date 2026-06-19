import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Layer, ComponentType, Project } from '@/types'

interface ProjectStore {
  // Current session
  componentType: ComponentType
  layers: Layer[]
  projectName: string

  // Climate params
  tempInside: number
  tempOutside: number
  rhInside: number
  rhOutside: number

  // Projects
  projects: Project[]
  activeProjectId: string | null

  // Actions
  setComponentType: (t: ComponentType) => void
  addLayer: (layer: Layer) => void
  updateLayer: (id: string, updates: Partial<Layer>) => void
  removeLayer: (id: string) => void
  reorderLayers: (layers: Layer[]) => void
  setTempInside: (t: number) => void
  setTempOutside: (t: number) => void
  setRhInside: (r: number) => void
  setRhOutside: (r: number) => void
  setProjectName: (n: string) => void
  saveProject: () => void
  loadProject: (id: string) => void
  deleteProject: (id: string) => void
  newProject: () => void
}

const DEFAULT_LAYERS: Layer[] = [
  { id: '1', name: 'Außenputz', thickness: 15, lambda: 0.87, mu: 35, density: 1800, heatCapacity: 1000, color: '#d4cfc7' },
  { id: '2', name: 'Mauerziegel', thickness: 240, lambda: 0.56, mu: 10, density: 1400, heatCapacity: 1000, color: '#c97044' },
  { id: '3', name: 'Mineralwolle WLG 035', thickness: 160, lambda: 0.035, mu: 1, density: 20, heatCapacity: 1030, color: '#f5d78e' },
  { id: '4', name: 'Innenputz', thickness: 15, lambda: 0.7, mu: 10, density: 1400, heatCapacity: 1000, color: '#ede9e1' },
]

export const useProjectStore = create<ProjectStore>()(
  persist(
    (set, get) => ({
      componentType: 'wall',
      layers: DEFAULT_LAYERS,
      projectName: 'Neues Bauteil',
      tempInside: 20,
      tempOutside: -10,
      rhInside: 50,
      rhOutside: 80,
      projects: [],
      activeProjectId: null,

      setComponentType: (componentType) => set({ componentType }),
      addLayer: (layer) => set(s => ({ layers: [...s.layers, layer] })),
      updateLayer: (id, updates) => set(s => ({
        layers: s.layers.map(l => l.id === id ? { ...l, ...updates } : l),
      })),
      removeLayer: (id) => set(s => ({ layers: s.layers.filter(l => l.id !== id) })),
      reorderLayers: (layers) => set({ layers }),
      setTempInside: (tempInside) => set({ tempInside }),
      setTempOutside: (tempOutside) => set({ tempOutside }),
      setRhInside: (rhInside) => set({ rhInside }),
      setRhOutside: (rhOutside) => set({ rhOutside }),
      setProjectName: (projectName) => set({ projectName }),

      saveProject: () => {
        const { layers, componentType, projectName, activeProjectId, projects } = get()
        const now = new Date().toISOString()
        if (activeProjectId) {
          set({
            projects: projects.map(p =>
              p.id === activeProjectId
                ? { ...p, layers, componentType, name: projectName, updatedAt: now }
                : p,
            ),
          })
        } else {
          const newProject: Project = {
            id: crypto.randomUUID(),
            name: projectName,
            componentType,
            layers,
            createdAt: now,
            updatedAt: now,
          }
          set({ projects: [...projects, newProject], activeProjectId: newProject.id })
        }
      },

      loadProject: (id) => {
        const project = get().projects.find(p => p.id === id)
        if (project) {
          set({
            activeProjectId: id,
            layers: project.layers,
            componentType: project.componentType,
            projectName: project.name,
          })
        }
      },

      deleteProject: (id) => set(s => ({
        projects: s.projects.filter(p => p.id !== id),
        activeProjectId: s.activeProjectId === id ? null : s.activeProjectId,
      })),

      newProject: () => set({
        activeProjectId: null,
        layers: [],
        projectName: 'Neues Bauteil',
        componentType: 'wall',
      }),
    }),
    { name: 'thermix-store' },
  ),
)
