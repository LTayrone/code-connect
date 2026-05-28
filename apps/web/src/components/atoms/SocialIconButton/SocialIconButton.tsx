import type { ButtonHTMLAttributes } from 'react'

interface SocialIconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  iconSrc: string
  iconAlt: string
  label: string
}

export function SocialIconButton({ iconSrc, iconAlt, label, className = '', ...props }: SocialIconButtonProps) {
  return (
    <button
      type="button"
      className={`inline-flex flex-col items-center gap-1.5 px-6 py-3 rounded-lg border border-border bg-surface-2 hover:bg-surface hover:border-brand-500 transition-colors cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-500 ${className}`}
      {...props}
    >
      <img src={iconSrc} alt={iconAlt} className="w-6 h-6 object-contain" />
      <span className="text-xs text-text-muted font-medium">{label}</span>
    </button>
  )
}
