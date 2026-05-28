import { render, screen, fireEvent } from '@testing-library/react'
import { Checkbox } from './Checkbox'

describe('Checkbox', () => {
  it('renders label text', () => {
    render(<Checkbox id="remember" label="Lembrar-me" />)
    expect(screen.getByLabelText('Lembrar-me')).toBeInTheDocument()
  })

  it('starts unchecked by default', () => {
    render(<Checkbox id="remember" label="Lembrar-me" />)
    expect(screen.getByRole('checkbox')).not.toBeChecked()
  })

  it('calls onChange when toggled', () => {
    const handleChange = vi.fn()
    render(<Checkbox id="remember" label="Lembrar-me" onChange={handleChange} />)
    fireEvent.click(screen.getByRole('checkbox'))
    expect(handleChange).toHaveBeenCalledTimes(1)
  })

  it('reflects checked state via prop', () => {
    render(<Checkbox id="remember" label="Lembrar-me" checked onChange={vi.fn()} />)
    expect(screen.getByRole('checkbox')).toBeChecked()
  })
})
