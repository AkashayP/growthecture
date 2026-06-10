import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'outline'

interface ButtonProps {
  children: ReactNode
  variant?: ButtonVariant
  showArrow?: boolean
  className?: string
  href?: string
}

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-accent hover:bg-accent-hover text-white border border-transparent',
  secondary:
    'bg-transparent text-white border border-border hover:border-muted',
  outline:
    'bg-transparent text-white border border-white/20 hover:border-white/40',
}

export function Button({
  children,
  variant = 'primary',
  showArrow = false,
  className = '',
  href = '#',
}: ButtonProps) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-colors ${variants[variant]} ${className}`

  return (
    <a href={href} className={classes}>
      {children}
      {showArrow && <ArrowRight size={16} />}
    </a>
  )
}
