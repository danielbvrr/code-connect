import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { FormField } from './FormField.tsx'

test('associa o rótulo ao campo, que aceita digitação', async () => {
  const user = userEvent.setup()
  render(<FormField label="Senha" type="password" />)

  const input = screen.getByLabelText('Senha')
  await user.type(input, 'segredo')

  expect(input).toHaveValue('segredo')
})
