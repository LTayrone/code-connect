import { render, screen } from '@testing-library/react'
import { AuthBanner } from './AuthBanner'

describe('AuthBanner', () => {
  it('renders banner image with alt text', () => {
    render(<AuthBanner src="/Banner_Inicial.png" alt="Banner de login" />)
    expect(screen.getByAltText('Banner de login')).toBeInTheDocument()
  })

  it('uses default alt when none provided', () => {
    render(<AuthBanner src="/Banner_Inicial.png" />)
    expect(screen.getByAltText('Banner ilustrativo')).toBeInTheDocument()
  })

  it('renders logo inside the banner', () => {
    render(<AuthBanner src="/Banner_Inicial.png" />)
    expect(screen.getByText(/connect/i)).toBeInTheDocument()
  })
})
