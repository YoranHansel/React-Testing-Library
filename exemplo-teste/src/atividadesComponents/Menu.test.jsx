import {render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Menu from './Menu';


test('tem o link de sair', () => {
  render(<Menu />)
  expect(screen.getByRole('link', { name: 'Sair' })).toBeInTheDocument;
})