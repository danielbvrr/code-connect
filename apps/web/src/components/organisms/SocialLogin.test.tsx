import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { SocialLogin } from './SocialLogin.tsx'

test('informa o provedor escolhido', async () => {
  const user = userEvent.setup()
  const onSelect = vi.fn()
  render(<SocialLogin onSelect={onSelect} />)

  await user.click(screen.getByRole('button', { name: 'Github' }))
  await user.click(screen.getByRole('button', { name: 'Gmail' }))

  expect(onSelect.mock.calls).toEqual([['github'], ['gmail']])
})
