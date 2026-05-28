import { render, screen, fireEvent } from '@testing-library/react'
import { TextInput } from './TextInput'

describe('TextInput', () => {
  it('renders with given id', () => {
    render(<TextInput id="email" />)
    expect(screen.getByRole('textbox')).toBeInTheDocument()
  })

  it('shows placeholder text', () => {
    render(<TextInput id="email" placeholder="usuario123" />)
    expect(screen.getByPlaceholderText('usuario123')).toBeInTheDocument()
  })

  it('calls onChange when user types', () => {
    const handleChange = vi.fn()
    render(<TextInput id="email" onChange={handleChange} />)
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'test@mail.com' } })
    expect(handleChange).toHaveBeenCalledTimes(1)
  })

  it('renders as password input when type=password', () => {
    render(<TextInput id="senha" type="password" />)
    const input = document.getElementById('senha') as HTMLInputElement
    expect(input.type).toBe('password')
  })
})
