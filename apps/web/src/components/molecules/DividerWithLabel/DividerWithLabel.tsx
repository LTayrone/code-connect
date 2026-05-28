interface DividerWithLabelProps {
  label: string
}

export function DividerWithLabel({ label }: DividerWithLabelProps) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex-1 h-px bg-border" aria-hidden="true" />
      <span className="text-xs text-text-muted whitespace-nowrap">{label}</span>
      <span className="flex-1 h-px bg-border" aria-hidden="true" />
    </div>
  )
}
