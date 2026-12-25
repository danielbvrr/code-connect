import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { Button } from './Button.tsx'

test('mostra o rótulo e responde ao clique', async () => {
  const user = userEvent.setup()
  const onClick = vi.fn()
  render(<Button onClick={onClick}>Login</Button>)

  await user.click(screen.getByRole('button', { name: 'Login' }))

  expect(onClick).toHaveBeenCalledOnce()
})
