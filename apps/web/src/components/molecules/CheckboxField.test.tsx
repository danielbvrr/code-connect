import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { CheckboxField } from './CheckboxField.tsx'

test('marca a opção ao clicar no texto', async () => {
  const user = userEvent.setup()
  render(<CheckboxField label="Lembrar-me" />)

  await user.click(screen.getByText('Lembrar-me'))

  expect(screen.getByRole('checkbox', { name: 'Lembrar-me' })).toBeChecked()
})
