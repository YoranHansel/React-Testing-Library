import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import LoginExercicio from './LoginExercicio'

test('O login só dá boas-vindas com os dois campos preenchidos', async () => {
  const user = userEvent.setup()
  render(<LoginExercicio />)
  await user.click(screen.getByText('Entrar'))
  expect(screen.getByText('Preencha tudo')).toBeInTheDocument()
  await user.type(screen.getByLabelText('Usuário'), 'joao')
  await user.type(screen.getByLabelText('Senha'), '12345678')
  await user.click(screen.getByText('Entrar'))
  expect(screen.getByText('Bem-vindo')).toBeInTheDocument()
  expect(screen.queryByText('Preencha tudo')).toBeNull()
})
