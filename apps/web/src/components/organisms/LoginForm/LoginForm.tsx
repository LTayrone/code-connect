import { useState } from 'react'
import { Button } from '../../atoms/Button'
import { AppLink } from '../../atoms/AppLink'
import { FormField } from '../../molecules/FormField'
import { RememberForgotRow } from '../../molecules/RememberForgotRow'
import { DividerWithLabel } from '../../molecules/DividerWithLabel'
import { SocialLoginRow } from '../../molecules/SocialLoginRow'

interface LoginFormValues {
  email: string
  password: string
  rememberMe: boolean
}

interface LoginFormProps {
  onSubmit?: (values: LoginFormValues) => void
}

const ArrowRightIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
)

const ClipboardIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="inline-block"
  >
    <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
  </svg>
)

export function LoginForm({ onSubmit }: LoginFormProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const values = { email, password, rememberMe }
    console.log(values)
    onSubmit?.(values)
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-text-primary mb-1">Login</h1>
        <p className="text-text-muted text-sm">Boas-vindas! Faça seu login.</p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
        <FormField
          id="email"
          label="Email ou usuário"
          type="text"
          placeholder="usuario123"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="username"
        />

        <FormField
          id="password"
          label="Senha"
          type="password"
          placeholder="••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
        />

        <RememberForgotRow
          rememberMe={rememberMe}
          onRememberMeChange={setRememberMe}
        />

        <Button type="submit" fullWidth rightIcon={<ArrowRightIcon />}>
          Login
        </Button>
      </form>

      <DividerWithLabel label="ou entre com outras contas" />

      <SocialLoginRow />

      <p className="text-center text-sm text-text-muted">
        Ainda não tem conta?{' '}
        <AppLink to="/cadastro" className="font-semibold inline-flex items-center gap-1">
          Crie seu cadastro! <ClipboardIcon />
        </AppLink>
      </p>
    </div>
  )
}
