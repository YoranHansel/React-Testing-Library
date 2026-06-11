import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Saudador from './Saudador'

test('Digitar, clicar e conferir a saudação', async () => {
  const user = userEvent.setup()
  render(<Saudador />)
  const input = screen.getByLabelText('Nome')
  await user.type(input, 'Ana')
  await user.click(screen.getByText('Saudar'))
  expect(screen.getByText('Olá, Ana')).toBeInTheDocument()
})
