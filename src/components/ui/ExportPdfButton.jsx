import { FileDown } from 'lucide-react'
import { useExportPdf } from '../../context/ExportContext'

// Opens the browser print dialog. Nothing is downloaded automatically; the
// visitor picks "Save as PDF" as the destination in the print dialog.
export default function ExportPdfButton({
  className = '',
  label = 'Export to PDF',
  ...rest
}) {
  const { exportPdf, isPreparing } = useExportPdf()
  const text = isPreparing ? 'Preparing print view...' : label

  return (
    <button
      type="button"
      onClick={exportPdf}
      aria-busy={isPreparing || undefined}
      title="Opens the print dialog. Choose Save as PDF as the destination."
      className={`no-print ${className}`}
      {...rest}
    >
      <FileDown size={15} aria-hidden="true" />
      {text}
    </button>
  )
}
