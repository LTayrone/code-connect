import { render, screen } from '@testing-library/react'
import { FormField } from './FormField'

describe('FormField', () => {
  it('renders label and input', () => {
    render(<FormField id="email" label="Email ou usuário" />)
    expect(screen.getByLabelText('Email ou usuário')).toBeInTheDocument()
  })

  it('shows error message when error prop is provided', () => {
    render(<FormField id="email" label="Email" error="Campo obrigatório" />)
    expect(screen.getByRole('alert')).toHaveTextContent('Campo obrigatório')
  })

  it('does not show error when error prop is absent', () => {
    render(<FormField id="email" label="Email" />)
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })
})
