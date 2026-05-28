import { Logo } from '../../atoms/Logo'

interface AuthBannerProps {
  src: string
  alt?: string
}

export function AuthBanner({ src, alt = 'Banner ilustrativo' }: AuthBannerProps) {
  return (
    <div className="relative w-full h-full min-h-[300px] md:min-h-0">
      <img
        src={src}
        alt={alt}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      <div className="absolute bottom-6 left-6">
        <Logo />
      </div>
    </div>
  )
}
