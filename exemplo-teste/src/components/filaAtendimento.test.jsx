import {render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import FilaAtendimento from './filaAtendimento';

test('começa com a fila vazia', () =>{
    render(<FilaAtendimento/>)
    expect(screen.getByText('Chamados na fila: 0')).toBeInTheDocument;
    expect(screen.getByText('🟢 Fila vazia')).toBeInTheDocument;
});

test('clicar em "Novo atendimento" aumenta fila', async () =>{
    const user = userEvent.setup();

    render(<FilaAtendimento/>);
    const botaoNovo = screen.getByRole('button', {name: "Novo chamado"});

    await user.click(botaoNovo);
    await user.click(botaoNovo);

    expect(screen.getByText("Chamados na fila: 2")).toBeInTheDocument;
})

test('O alerta de fila lotada só aparece depois de 8 chamados na fila', async () =>{
    const user = userEvent.setup();

    render(<FilaAtendimento/>);
    expect(screen.queryByRole("alert")).not.toBeInTheDocument

    const botaoNovo = screen.getByRole('button', {name: "Novo chamado"});
    for(let i=0; i<8; i++) await user.click(botaoNovo);

    expect(screen.getByRole('alert')).toBeInTheDocument
})