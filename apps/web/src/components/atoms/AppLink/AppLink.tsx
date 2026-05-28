import { Link, type LinkProps } from 'react-router-dom'
import type { AnchorHTMLAttributes, ReactNode } from 'react'

type AppLinkProps =
  | ({ to: string; children: ReactNode; className?: string } & Omit<LinkProps, 'to'>)
  | ({ href: string; to?: never; children: ReactNode; className?: string } & AnchorHTMLAttributes<HTMLAnchorElement>)

export function AppLink({ children, className = '', ...props }: AppLinkProps) {
  const base = 'text-brand-500 hover:text-brand-400 transition-colors underline-offset-2 hover:underline'

  if ('to' in props && props.to) {
    const { to, ...rest } = props as { to: string } & LinkProps
    return (
      <Link to={to} className={`${base} ${className}`} {...rest}>
        {children}
      </Link>
    )
  }

  const { href, ...rest } = props as { href: string } & AnchorHTMLAttributes<HTMLAnchorElement>
  return (
    <a href={href} className={`${base} ${className}`} {...rest}>
      {children}
    </a>
  )
}
