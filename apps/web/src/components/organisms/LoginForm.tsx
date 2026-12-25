import type { SubmitEvent } from 'react'
import { ArrowRightIcon } from '../atoms/ArrowRightIcon.tsx'
import { Button } from '../atoms/Button.tsx'
import { TextLink } from '../atoms/TextLink.tsx'
import { CheckboxField } from '../molecules/CheckboxField.tsx'
import { FormField } from '../molecules/FormField.tsx'

export type LoginValues = {
  login: string
  password: string
  remember: boolean
}

type LoginFormProps = {
  onSubmit: (values: LoginValues) => void
}

export function LoginForm({ onSubmit }: LoginFormProps) {
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)

    onSubmit({
      login: String(data.get('login')),
      password: String(data.get('password')),
      remember: data.has('remember'),
    })
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col">
      <div className="flex flex-col gap-4">
        <FormField
          label="Email ou usuário"
          name="login"
          placeholder="usuario123"
          autoComplete="username"
          required
        />
        <FormField
          label="Senha"
          name="password"
          type="password"
          placeholder="******"
          autoComplete="current-password"
          required
        />
      </div>

      <div className="mt-2 flex items-center justify-between">
        <CheckboxField label="Lembrar-me" name="remember" defaultChecked />
        <TextLink href="/recuperar-senha" className="text-body underline">
          Esqueci a senha
        </TextLink>
      </div>

      <Button type="submit" className="mt-8">
        Login
        <ArrowRightIcon />
      </Button>
    </form>
  )
}
