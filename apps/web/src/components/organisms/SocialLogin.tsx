import { SocialButton } from '../molecules/SocialButton.tsx'

export type SocialProvider = 'github' | 'gmail'

const providers: { id: SocialProvider; name: string; iconSrc: string }[] = [
  { id: 'github', name: 'Github', iconSrc: '/github.png' },
  { id: 'gmail', name: 'Gmail', iconSrc: '/gmail.png' },
]

type SocialLoginProps = {
  onSelect: (provider: SocialProvider) => void
}

export function SocialLogin({ onSelect }: SocialLoginProps) {
  return (
    <div className="flex flex-col items-center gap-2">
      <p className="flex w-full items-center gap-4 text-body whitespace-nowrap before:h-px before:flex-1 before:bg-field after:h-px after:flex-1 after:bg-field">
        ou entre com outras contas
      </p>
      <div className="flex items-start gap-6">
        {providers.map(({ id, name, iconSrc }) => (
          <SocialButton
            key={id}
            name={name}
            iconSrc={iconSrc}
            onClick={() => onSelect(id)}
          />
        ))}
      </div>
    </div>
  )
}
