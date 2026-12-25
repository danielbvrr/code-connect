import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { expect, test, vi } from 'vitest'
import { LoginForm } from './LoginForm.tsx'

test('envia os dados preenchidos', async () => {
  const user = userEvent.setup()
  const onSubmit = vi.fn()
  render(<LoginForm onSubmit={onSubmit} />, { wrapper: MemoryRouter })

  await user.type(screen.getByLabelText('Email ou usuário'), 'maria')
  await user.type(screen.getByLabelText('Senha'), 'segredo')
  await user.click(screen.getByRole('checkbox', { name: 'Lembrar-me' }))
  await user.click(screen.getByRole('button', { name: 'Login' }))

  expect(onSubmit).toHaveBeenCalledWith({
    login: 'maria',
    password: 'segredo',
    remember: false,
  })
})

test('não envia com os campos vazios', async () => {
  const user = userEvent.setup()
  const onSubmit = vi.fn()
  render(<LoginForm onSubmit={onSubmit} />, { wrapper: MemoryRouter })

  await user.click(screen.getByRole('button', { name: 'Login' }))

  expect(onSubmit).not.toHaveBeenCalled()
})
