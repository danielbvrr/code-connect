import type { ReactNode } from 'react'
import { TextLink } from '../atoms/TextLink.tsx'

type AuthPromptProps = {
  question: string
  linkLabel: string
  href: string
  icon?: ReactNode
}

export function AuthPrompt({
  question,
  linkLabel,
  href,
  icon,
}: AuthPromptProps) {
  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-body">{question}</p>
      <TextLink href={href} className="flex items-center gap-3 text-lg text-primary">
        {linkLabel}
        {icon}
      </TextLink>
    </div>
  )
}
