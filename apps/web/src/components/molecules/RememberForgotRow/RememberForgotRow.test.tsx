import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { RememberForgotRow } from './RememberForgotRow'

describe('RememberForgotRow', () => {
  it('renders checkbox and forgot link', () => {
    render(
      <MemoryRouter>
        <RememberForgotRow rememberMe={false} onRememberMeChange={vi.fn()} />
      </MemoryRouter>
    )
    expect(screen.getByLabelText('Lembrar-me')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /esqueci a senha/i })).toBeInTheDocument()
  })

  it('calls onRememberMeChange when checkbox is toggled', () => {
    const handleChange = vi.fn()
    render(
      <MemoryRouter>
        <RememberForgotRow rememberMe={false} onRememberMeChange={handleChange} />
      </MemoryRouter>
    )
    fireEvent.click(screen.getByRole('checkbox'))
    expect(handleChange).toHaveBeenCalledWith(true)
  })
})
