import type { InputHTMLAttributes } from 'react'

type InputProps = InputHTMLAttributes<HTMLInputElement>

export function Input({ className = '', ...props }: InputProps) {
  return (
    <input
      className={`h-10 w-full rounded bg-field px-4 text-body text-surface placeholder:text-surface focus-visible:outline-2 focus-visible:outline-primary ${className}`}
      {...props}
    />
  )
}
