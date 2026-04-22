import { create } from 'zustand'

export const useStore = create((set) => ({
  activePanel: null,
  setActivePanel: (panel) => set({ activePanel: panel }),
  closePanel: () => set({ activePanel: null }),
  isLoaded: false,
  setLoaded: () => set({ isLoaded: true }),
  showHint: true,
  hideHint: () => set({ showHint: false }),
  hoveredObject: null,
  setHoveredObject: (obj) => set({ hoveredObject: obj }),
}))