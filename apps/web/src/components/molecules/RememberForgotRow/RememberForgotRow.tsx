import { Checkbox } from '../../atoms/Checkbox'
import { AppLink } from '../../atoms/AppLink'

interface RememberForgotRowProps {
  rememberMe: boolean
  onRememberMeChange: (checked: boolean) => void
}

export function RememberForgotRow({ rememberMe, onRememberMeChange }: RememberForgotRowProps) {
  return (
    <div className="flex items-center justify-between gap-2">
      <Checkbox
        id="remember-me"
        label="Lembrar-me"
        checked={rememberMe}
        onChange={(e) => onRememberMeChange(e.target.checked)}
      />
      <AppLink href="#" className="text-sm no-underline hover:underline">
        Esqueci a senha
      </AppLink>
    </div>
  )
}
