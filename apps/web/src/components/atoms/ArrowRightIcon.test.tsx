import { render } from '@testing-library/react'
import { expect, test } from 'vitest'
import { ArrowRightIcon } from './ArrowRightIcon.tsx'

test('é decorativo e aceita classes', () => {
  const { container } = render(<ArrowRightIcon className="size-4" />)

  const svg = container.querySelector('svg')
  expect(svg).toHaveAttribute('aria-hidden', 'true')
  expect(svg).toHaveClass('size-4')
})
