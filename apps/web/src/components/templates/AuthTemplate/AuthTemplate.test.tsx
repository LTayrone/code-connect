import { render, screen } from '@testing-library/react'
import { AuthTemplate } from './AuthTemplate'

describe('AuthTemplate', () => {
  it('renders banner slot', () => {
    render(
      <AuthTemplate banner={<div>Banner content</div>}>
        <p>Form content</p>
      </AuthTemplate>
    )
    expect(screen.getByText('Banner content')).toBeInTheDocument()
  })

  it('renders children slot', () => {
    render(
      <AuthTemplate banner={<div>Banner</div>}>
        <p>Form content</p>
      </AuthTemplate>
    )
    expect(screen.getByText('Form content')).toBeInTheDocument()
  })
})
