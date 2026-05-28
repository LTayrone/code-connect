import type { InputHTMLAttributes } from 'react'

interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string
}

export function TextInput({ id, className = '', ...props }: TextInputProps) {
  return (
    <input
      id={id}
      className={`w-full rounded-lg border border-border bg-surface-2 px-4 py-3 text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-colors text-sm ${className}`}
      {...props}
    />
  )
}
