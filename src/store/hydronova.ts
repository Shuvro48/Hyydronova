import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type Lang = 'en' | 'bn'
type Mode = 'citizen' | 'expert'

interface Store {
  language: Lang
  mode: Mode
  setLanguage: (l: Lang) => void
  setMode: (m: Mode) => void
  riskScore: number
  setRiskScore: (n: number) => void
}

export const useStore = create<Store>()(
  persist(
    (set) => ({
      language: 'bn',
      mode: 'citizen',
      setLanguage: (language) => set({ language }),
      setMode: (mode) => set({ mode }),
      riskScore: 68,
      setRiskScore: (riskScore) => set({ riskScore }),
    }),
    {
      name: 'hydronova-store',
      partialize: (s) => ({ language: s.language, mode: s.mode }),
    }
  )
)
