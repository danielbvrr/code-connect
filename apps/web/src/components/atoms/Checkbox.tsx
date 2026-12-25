import type { InputHTMLAttributes } from 'react'

type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>

export function Checkbox({ className = '', ...props }: CheckboxProps) {
  return (
    <span className="relative inline-flex size-6">
      <input
        type="checkbox"
        className={`peer size-full cursor-pointer appearance-none rounded border-2 border-field focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${className}`}
        {...props}
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="pointer-events-none absolute inset-0 hidden text-primary peer-checked:block"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="m6 13 4 4 8-10" />
      </svg>
    </span>
  )
}
