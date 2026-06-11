import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Salvador from './Salvador'

test('O aviso só aparece depois do clique', async () => {
  const user = userEvent.setup()
  render(<Salvador />)
  expect(screen.queryByText('Salvo!')).toBeNull()
  await user.click(screen.getByText('Salvar'))
  expect(screen.getByText('Salvo!')).toBeInTheDocument()
})
