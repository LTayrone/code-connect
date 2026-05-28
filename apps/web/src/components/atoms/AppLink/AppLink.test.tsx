import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { AppLink } from './AppLink'

describe('AppLink', () => {
  it('renders as a router Link when "to" is provided', () => {
    render(
      <MemoryRouter>
        <AppLink to="/cadastro">Crie seu cadastro!</AppLink>
      </MemoryRouter>
    )
    const link = screen.getByRole('link', { name: /crie seu cadastro/i })
    expect(link).toBeInTheDocument()
    expect(link).toHaveAttribute('href', '/cadastro')
  })

  it('renders as a plain anchor when "href" is provided', () => {
    render(
      <MemoryRouter>
        <AppLink href="/esqueci">Esqueci a senha</AppLink>
      </MemoryRouter>
    )
    const link = screen.getByRole('link', { name: /esqueci a senha/i })
    expect(link).toBeInTheDocument()
    expect(link).toHaveAttribute('href', '/esqueci')
  })
})
