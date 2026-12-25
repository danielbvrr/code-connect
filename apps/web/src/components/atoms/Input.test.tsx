import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { Input } from './Input.tsx'

test('mostra o placeholder e aceita digitação', async () => {
  const user = userEvent.setup()
  render(<Input placeholder="usuario123" />)

  const input = screen.getByPlaceholderText('usuario123')
  await user.type(input, 'maria')

  expect(input).toHaveValue('maria')
})
