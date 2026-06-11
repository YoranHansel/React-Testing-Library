import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Chat from './Chat'

test('Digitar no campo de mensagem', async () => {
  const user = userEvent.setup()
  render(<Chat />)
  const campo = screen.getByLabelText('Mensagem')
  await user.type(campo, 'olá')
  expect(campo).toHaveValue('olá')
})
