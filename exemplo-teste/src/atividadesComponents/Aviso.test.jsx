import {render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Aviso from './Aviso';

test('mostra a mensagem de sucesso', () => {
  render(<Aviso />)
  expect(screen.getByText('Cadastro salvo com sucesso')).toBeInTheDocument;  // use /sucesso/i
})