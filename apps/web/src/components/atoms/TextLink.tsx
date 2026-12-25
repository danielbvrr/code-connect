import type { AnchorHTMLAttributes } from 'react'
import { Link } from 'react-router'

type TextLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string
}

export function TextLink({ href, className = '', ...props }: TextLinkProps) {
  return (
    <Link
      to={href}
      className={`rounded hover:brightness-125 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${className}`}
      {...props}
    />
  )
}
