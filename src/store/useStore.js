import { create } from 'zustand'

export const useStore = create((set) => ({
  // Panel actif (null = aucun)
  activePanel: null,
  setActivePanel: (panel) => set({ activePanel: panel }),
  closePanel: () => set({ activePanel: null }),

  // État du chargement
  isLoaded: false,
  setLoaded: () => set({ isLoaded: true }),

  // Navigation hint visible
  showHint: true,
  hideHint: () => set({ showHint: false }),

  // Objet hover en cours
  hoveredObject: null,
  setHoveredObject: (obj) => set({ hoveredObject: obj }),
}))