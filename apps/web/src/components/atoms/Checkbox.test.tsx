import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test } from 'vitest'
import { Checkbox } from './Checkbox.tsx'

test('alterna entre marcado e desmarcado ao clicar', async () => {
  const user = userEvent.setup()
  render(<Checkbox aria-label="Lembrar-me" />)

  const checkbox = screen.getByRole('checkbox', { name: 'Lembrar-me' })
  expect(checkbox).not.toBeChecked()
  await user.click(checkbox)

  expect(checkbox).toBeChecked()
})
