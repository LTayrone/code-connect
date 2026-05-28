import { SocialIconButton } from '../../atoms/SocialIconButton'

export function SocialLoginRow() {
  return (
    <div className="flex items-center justify-center gap-4">
      <SocialIconButton
        iconSrc="/Github.png"
        iconAlt="Logo do Github"
        label="Github"
        onClick={() => console.log('Github login')}
      />
      <SocialIconButton
        iconSrc="/Google.png"
        iconAlt="Logo do Google"
        label="Gmail"
        onClick={() => console.log('Google login')}
      />
    </div>
  )
}
