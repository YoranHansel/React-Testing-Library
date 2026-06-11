import {render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Saudacao from './Saudacao';

test('mostra a mensagem de boas-vindas', () => {
  render(<Saudacao />)                          // TODO: montar
  expect(screen.getByText('Bem-vindo')).toBeInTheDocument; // TODO: achar pelo texto
})