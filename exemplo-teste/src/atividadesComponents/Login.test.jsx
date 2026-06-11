import {render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Login from './Login';


test('nao mostra erro antes de tentar', () => {
  render(<Login />)
  expect(screen.queryByText(/senha incorreta/i)).not.toBeInTheDocument;
})