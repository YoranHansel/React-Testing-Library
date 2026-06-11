import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import PainelPedidos from './PainelPedidos'

test('O painel de pedidos finaliza com o total certo', async () => {
  const user = userEvent.setup()
  const spy = jest.fn()
  render(<PainelPedidos onFinalizar={spy} />)
  const botao = screen.getByText('Adicionar item')
  await user.click(botao)
  await user.click(botao)
  expect(screen.getByText('Itens: 2')).toBeInTheDocument()
  await user.click(screen.getByText('Finalizar pedido'))
  expect(spy).toHaveBeenCalledTimes(1)
  expect(spy).toHaveBeenCalledWith(2)
})
