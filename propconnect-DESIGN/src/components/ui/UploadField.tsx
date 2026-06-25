import { Check, FileText, UploadCloud } from 'lucide-react'
import { cn } from '../../lib/cn'

type UploadStatus = 'empty' | 'uploaded' | 'error'

/** Presentational document/media upload field. */
export function UploadField({
  label,
  required = false,
  optional = false,
  status = 'empty',
  filename,
  error,
}: {
  label: string
  required?: boolean
  optional?: boolean
  status?: UploadStatus
  filename?: string
  error?: string
}) {
  const uploaded = status === 'uploaded'
  const isError = status === 'error'
  return (
    <div>
      <label className="mb-1.5 block text-[13px] font-medium text-secondary-foreground">
        {label} {required && <span className="text-destructive">*</span>}
        {optional && <span className="font-normal text-muted-foreground"> (optional)</span>}
      </label>
      {uploaded ? (
        <div className="flex items-center justify-between rounded-md border border-success/40 bg-success-bg px-3 py-2.5 text-[13px]">
          <span className="flex items-center gap-2 text-foreground">
            <FileText className="h-4 w-4 text-success" />
            {filename ?? 'document.pdf'}
          </span>
          <span className="inline-flex items-center gap-1 text-[12px] text-success">
            <Check className="h-3.5 w-3.5" /> stored in vault
          </span>
        </div>
      ) : (
        <div
          className={cn(
            'flex flex-col items-center justify-center gap-1 rounded-md border border-dashed px-3 py-5 text-center text-[12.5px]',
            isError ? 'border-destructive bg-destructive/5 text-destructive' : 'border-input bg-muted/40 text-muted-foreground',
          )}
        >
          <UploadCloud className="h-5 w-5" />
          <span>Drag a file or <span className="font-medium text-primary">browse</span></span>
        </div>
      )}
      {isError && error && <span className="mt-1 block text-[12px] text-destructive">{error}</span>}
    </div>
  )
}
