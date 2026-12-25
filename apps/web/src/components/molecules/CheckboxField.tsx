import type { ComponentProps } from 'react'
import { Checkbox } from '../atoms/Checkbox.tsx'

type CheckboxFieldProps = ComponentProps<typeof Checkbox> & {
  label: string
}

export function CheckboxField({ label, ...checkboxProps }: CheckboxFieldProps) {
  return (
    <label className="flex cursor-pointer items-center gap-2 text-body text-muted">
      <Checkbox {...checkboxProps} />
      {label}
    </label>
  )
}
