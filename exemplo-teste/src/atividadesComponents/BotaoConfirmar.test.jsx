import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import BotaoConfirmar from './BotaoConfirmar'

test('Espiar o callback com jest.fn', async () => {
  const user = userEvent.setup()
  const spy = jest.fn()
  render(<BotaoConfirmar onConfirmar={spy} />)
  expect(spy).not.toHaveBeenCalled()
  await user.click(screen.getByText('Confirmar'))
  expect(spy).toHaveBeenCalledTimes(1)
})
