import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { expect, test } from 'vitest'
import { AuthPrompt } from './AuthPrompt.tsx'

test('mostra a pergunta e o link para a outra página', () => {
  render(
    <AuthPrompt
      question="Ainda não tem conta?"
      linkLabel="Crie seu cadastro!"
      href="/cadastro"
    />,
    { wrapper: MemoryRouter },
  )

  expect(screen.getByText('Ainda não tem conta?')).toBeInTheDocument()
  expect(
    screen.getByRole('link', { name: 'Crie seu cadastro!' }),
  ).toHaveAttribute('href', '/cadastro')
})
