import { render, screen, fireEvent } from '@testing-library/react'
import { SocialIconButton } from './SocialIconButton'

describe('SocialIconButton', () => {
  it('renders the icon image with alt text', () => {
    render(
      <SocialIconButton iconSrc="/Github.png" iconAlt="Github logo" label="Github" />
    )
    expect(screen.getByAltText('Github logo')).toBeInTheDocument()
  })

  it('renders the label', () => {
    render(
      <SocialIconButton iconSrc="/Github.png" iconAlt="Github logo" label="Github" />
    )
    expect(screen.getByText('Github')).toBeInTheDocument()
  })

  it('fires onClick when clicked', () => {
    const handleClick = vi.fn()
    render(
      <SocialIconButton
        iconSrc="/Github.png"
        iconAlt="Github logo"
        label="Github"
        onClick={handleClick}
      />
    )
    fireEvent.click(screen.getByRole('button'))
    expect(handleClick).toHaveBeenCalledTimes(1)
  })
})
