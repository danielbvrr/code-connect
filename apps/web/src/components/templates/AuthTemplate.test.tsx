import { render, screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { AuthTemplate } from './AuthTemplate.tsx'

test('mostra o banner, os títulos e o conteúdo recebido', () => {
  render(
    <AuthTemplate bannerSrc="/banner.png" title="Cadastro" subtitle="Olá!">
      <button type="button">Enviar</button>
    </AuthTemplate>,
  )

  expect(screen.getByRole('img', { name: 'Code Connect' })).toHaveAttribute(
    'src',
    '/banner.png',
  )
  expect(
    screen.getByRole('heading', { level: 1, name: 'Cadastro' }),
  ).toBeInTheDocument()
  expect(screen.getByText('Olá!')).toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Enviar' })).toBeInTheDocument()
})
