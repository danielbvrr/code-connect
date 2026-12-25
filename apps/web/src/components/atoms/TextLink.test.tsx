import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router'
import { expect, test } from 'vitest'
import { TextLink } from './TextLink.tsx'

test('navega para o destino informado', async () => {
  const user = userEvent.setup()
  render(
    <MemoryRouter>
      <Routes>
        <Route path="/" element={<TextLink href="/destino">Ir</TextLink>} />
        <Route path="/destino" element={<p>Chegou</p>} />
      </Routes>
    </MemoryRouter>,
  )

  await user.click(screen.getByRole('link', { name: 'Ir' }))

  expect(screen.getByText('Chegou')).toBeInTheDocument()
})
