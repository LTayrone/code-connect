import { render, screen, fireEvent } from '@testing-library/react'
import { Button } from './Button'

describe('Button', () => {
  it('renders children', () => {
    render(<Button>Entrar</Button>)
    expect(screen.getByRole('button', { name: /entrar/i })).toBeInTheDocument()
  })

  it('fires onClick when clicked', () => {
    const handleClick = vi.fn()
    render(<Button onClick={handleClick}>Clique</Button>)
    fireEvent.click(screen.getByRole('button'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('renders with fullWidth class when fullWidth is true', () => {
    render(<Button fullWidth>Login</Button>)
    expect(screen.getByRole('button')).toHaveClass('w-full')
  })

  it('renders rightIcon when provided', () => {
    render(<Button rightIcon={<span>→</span>}>Login</Button>)
    expect(screen.getByText('→')).toBeInTheDocument()
  })

  it('is disabled when disabled prop is passed', () => {
    render(<Button disabled>Login</Button>)
    expect(screen.getByRole('button')).toBeDisabled()
  })
})
