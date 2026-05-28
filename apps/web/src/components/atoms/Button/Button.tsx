import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: 'primary'
  fullWidth?: boolean
  rightIcon?: ReactNode
}

export function Button({
  children,
  variant = 'primary',
  fullWidth = false,
  rightIcon,
  className = '',
  ...props
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 focus:ring-offset-surface disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer'

  const variants = {
    primary:
      'bg-brand-500 hover:bg-brand-600 text-white px-6 py-3 text-base',
  }

  const width = fullWidth ? 'w-full' : ''

  return (
    <button
      className={`${base} ${variants[variant]} ${width} ${className}`}
      {...props}
    >
      {children}
      {rightIcon && <span aria-hidden="true">{rightIcon}</span>}
    </button>
  )
}
