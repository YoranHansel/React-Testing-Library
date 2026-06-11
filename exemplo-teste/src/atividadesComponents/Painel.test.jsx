import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import Painel from './Painel'

test('O título e o botão aparecem juntos', () => {
  render(<Painel />)
  expect(screen.getByRole('heading', { name: /Carrinho/i })).toBeInTheDocument()
  expect(screen.getByRole('button', { name: /Finalizar compra/i })).toBeInTheDocument()
})
