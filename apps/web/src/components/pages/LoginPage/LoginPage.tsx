import { AuthTemplate } from '../../templates/AuthTemplate'
import { AuthBanner } from '../../organisms/AuthBanner'
import { LoginForm } from '../../organisms/LoginForm'

export function LoginPage() {
  return (
    <AuthTemplate
      banner={<AuthBanner src="/Banner_Inicial.png" alt="Mulher em frente a tela com elementos de tecnologia" />}
    >
      <LoginForm />
    </AuthTemplate>
  )
}
