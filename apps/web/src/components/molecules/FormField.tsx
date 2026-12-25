import { useId } from 'react'
import type { InputHTMLAttributes } from 'react'
import { Input } from '../atoms/Input.tsx'

type FormFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
}

export function FormField({ label, id, ...inputProps }: FormFieldProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={inputId} className="text-lg">
        {label}
      </label>
      <Input id={inputId} {...inputProps} />
    </div>
  )
}
