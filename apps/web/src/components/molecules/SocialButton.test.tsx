import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, test, vi } from 'vitest'
import { SocialButton } from './SocialButton.tsx'

test('é identificado pelo provedor e responde ao clique', async () => {
  const user = userEvent.setup()
  const onClick = vi.fn()
  render(<SocialButton name="Github" iconSrc="/github.png" onClick={onClick} />)

  await user.click(screen.getByRole('button', { name: 'Github' }))

  expect(onClick).toHaveBeenCalledOnce()
})
