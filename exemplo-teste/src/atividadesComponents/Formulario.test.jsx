import {render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Formulario from './Formulario';

test('tem o botao de enviar', () => {
  render(<Formulario />)
  expect(screen.getByRole('button', { name: 'Enviar' })).toBeInTheDocument;
})