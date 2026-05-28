import type { InputHTMLAttributes } from 'react'

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  id: string
  label: string
}

export function Checkbox({ id, label, className = '', ...props }: CheckboxProps) {
  return (
    <label htmlFor={id} className={`inline-flex items-center gap-2 cursor-pointer group ${className}`}>
      <input
        id={id}
        type="checkbox"
        className="sr-only peer"
        {...props}
      />
      <span
        className="w-4 h-4 rounded border border-border bg-surface-2 flex items-center justify-center peer-checked:bg-brand-500 peer-checked:border-brand-500 transition-colors peer-focus:ring-2 peer-focus:ring-brand-500 peer-focus:ring-offset-1 peer-focus:ring-offset-surface shrink-0"
        aria-hidden="true"
      >
        <svg
          className="w-3 h-3 text-white hidden peer-checked:block"
          viewBox="0 0 12 12"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M2 6L5 9L10 3"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="text-sm text-text-muted group-hover:text-text-primary transition-colors select-none">
        {label}
      </span>
    </label>
  )
}
