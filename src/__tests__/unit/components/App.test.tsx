import { expect, it } from 'vitest'
import { render } from '@testing-library/react'
import App from '../../../App'

it('renders app heading', () => {
  const { getByText } = render(<App />)
  expect(getByText(/hello vite/i)).toBeInTheDocument()
})
