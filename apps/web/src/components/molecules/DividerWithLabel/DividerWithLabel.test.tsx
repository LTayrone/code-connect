import { render, screen } from '@testing-library/react'
import { DividerWithLabel } from './DividerWithLabel'

describe('DividerWithLabel', () => {
  it('renders the label text', () => {
    render(<DividerWithLabel label="ou entre com outras contas" />)
    expect(screen.getByText('ou entre com outras contas')).toBeInTheDocument()
  })
})
