import { ClipboardIcon } from '../components/atoms/ClipboardIcon.tsx'
import { AuthPrompt } from '../components/molecules/AuthPrompt.tsx'
import { LoginForm } from '../components/organisms/LoginForm.tsx'
import type { LoginValues } from '../components/organisms/LoginForm.tsx'
import { SocialLogin } from '../components/organisms/SocialLogin.tsx'
import type { SocialProvider } from '../components/organisms/SocialLogin.tsx'
import { AuthTemplate } from '../components/templates/AuthTemplate.tsx'

type LoginPageProps = {
  onLogin?: (values: LoginValues) => void
  onSocialLogin?: (provider: SocialProvider) => void
}

// A autenticação ainda não existe na API: por ora os eventos não fazem nada.
export function LoginPage({
  onLogin = () => {},
  onSocialLogin = () => {},
}: LoginPageProps) {
  return (
    <AuthTemplate
      bannerSrc="/banner-login.png"
      title="Login"
      subtitle="Boas-vindas! Faça seu login."
    >
      <LoginForm onSubmit={onLogin} />
      <div className="-mx-3.5 mt-8">
        <SocialLogin onSelect={onSocialLogin} />
      </div>
      <div className="mt-7">
        <AuthPrompt
          question="Ainda não tem conta?"
          linkLabel="Crie seu cadastro!"
          href="/cadastro"
          icon={<ClipboardIcon />}
        />
      </div>
    </AuthTemplate>
  )
}
