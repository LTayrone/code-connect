import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { LoginForm } from './LoginForm'

const renderWithRouter = (ui: React.ReactElement) =>
  render(<MemoryRouter>{ui}</MemoryRouter>)

describe('LoginForm', () => {
  it('renders all form elements', () => {
    renderWithRouter(<LoginForm />)
    expect(screen.getByRole('heading', { name: 'Login' })).toBeInTheDocument()
    expect(screen.getByText('Boas-vindas! Faça seu login.')).toBeInTheDocument()
    expect(screen.getByLabelText('Email ou usuário')).toBeInTheDocument()
    expect(screen.getByLabelText('Senha')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument()
  })

  it('calls onSubmit with form values when submitted', () => {
    const handleSubmit = vi.fn()
    renderWithRouter(<LoginForm onSubmit={handleSubmit} />)

    fireEvent.change(screen.getByLabelText('Email ou usuário'), {
      target: { value: 'usuario123' },
    })
    fireEvent.change(screen.getByLabelText('Senha'), {
      target: { value: 'senha123' },
    })
    fireEvent.click(screen.getByRole('button', { name: /login/i }))

    expect(handleSubmit).toHaveBeenCalledWith({
      email: 'usuario123',
      password: 'senha123',
      rememberMe: false,
    })
  })

  it('toggles rememberMe state when checkbox is clicked', () => {
    renderWithRouter(<LoginForm />)
    const checkbox = screen.getByRole('checkbox')
    expect(checkbox).not.toBeChecked()
    fireEvent.click(checkbox)
    expect(checkbox).toBeChecked()
  })

  it('renders social login and register link', () => {
    renderWithRouter(<LoginForm />)
    expect(screen.getByAltText('Logo do Github')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /crie seu cadastro/i })).toBeInTheDocument()
  })
})
