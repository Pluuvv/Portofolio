import { createContext, useContext } from 'react'

// Shared so Navbar, Hero, Footer and Projects can all trigger the same
// print/PDF export flow owned by App.
export const ExportContext = createContext({
  exportPdf: () => {},
  isPreparing: false,
  forceRender: false,
})

export function useExportPdf() {
  return useContext(ExportContext)
}
