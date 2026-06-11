import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import Carregador from './Carregador'

test('Esperar o que aparece depois — findBy', async () => {
  render(<Carregador />)
  expect(await screen.findByText('Pronto!')).toBeInTheDocument()
})
