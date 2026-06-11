import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import CampoSenha from './CampoSenha'

test('O campo e o texto de ajuda', () => {
  render(<CampoSenha />)
  expect(screen.getByLabelText('Senha')).toBeInTheDocument()
  expect(screen.getByText('Mínimo 8 caracteres')).toBeInTheDocument()
})
