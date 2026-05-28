import { render, screen } from '@testing-library/react'
import { SocialLoginRow } from './SocialLoginRow'

describe('SocialLoginRow', () => {
  it('renders Github icon with correct alt', () => {
    render(<SocialLoginRow />)
    expect(screen.getByAltText('Logo do Github')).toBeInTheDocument()
  })

  it('renders Google icon with correct alt', () => {
    render(<SocialLoginRow />)
    expect(screen.getByAltText('Logo do Google')).toBeInTheDocument()
  })

  it('renders both social labels', () => {
    render(<SocialLoginRow />)
    expect(screen.getByText('Github')).toBeInTheDocument()
    expect(screen.getByText('Gmail')).toBeInTheDocument()
  })
})
