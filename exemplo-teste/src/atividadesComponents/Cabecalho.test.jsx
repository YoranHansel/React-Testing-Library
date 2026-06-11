import {render, screen} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Cabecalho from './Cabecalho'


test('tem o titulo do carrinho', () => {
  render(<Cabecalho />)
  expect(screen.getByRole('heading', { name: 'Carrinho' })).toBeInTheDocument;
})