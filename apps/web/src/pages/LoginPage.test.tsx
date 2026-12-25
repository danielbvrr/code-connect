import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { expect, test, vi } from 'vitest'
import { LoginPage } from './LoginPage.tsx'

test('mostra a página e envia o login', async () => {
  const user = userEvent.setup()
  const onLogin = vi.fn()
  render(<LoginPage onLogin={onLogin} />, { wrapper: MemoryRouter })

  expect(screen.getByRole('heading', { name: 'Login' })).toBeInTheDocument()
  expect(
    screen.getByRole('link', { name: 'Crie seu cadastro!' }),
  ).toBeInTheDocument()

  await user.type(screen.getByLabelText('Email ou usuário'), 'maria')
  await user.type(screen.getByLabelText('Senha'), 'segredo')
  await user.click(screen.getByRole('button', { name: 'Login' }))

  expect(onLogin).toHaveBeenCalledWith({
    login: 'maria',
    password: 'segredo',
    remember: true,
  })
})
