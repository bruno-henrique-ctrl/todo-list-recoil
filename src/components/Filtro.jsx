import { memo } from 'react';
import styled from 'styled-components';
import { useRecoilState } from 'recoil';
import { FiltroState } from '../atoms/FiltroState.js';

const Filtro = memo(() => {
    const [filtro, setFiltro] = useRecoilState(FiltroState);

    return (
        <Container>
            <FiltroBotao
                type='button'
                onClick={() => setFiltro('todos')}
                disabled={filtro === 'todos'}
            >
                Todas
            </FiltroBotao>
            <FiltroBotao
                type='button'
                onClick={() => setFiltro('concluidas')}
                disabled={filtro === 'concluidas'}
            >
                Concluídas
            </FiltroBotao>
            <FiltroBotao
                type='button'
                onClick={() => setFiltro('pendentes')}
                disabled={filtro === 'pendentes'}
            >
                Pendentes
            </FiltroBotao>
        </Container>
    );
});

export default Filtro;

const Container = styled.div`
    display: flex;
    justify-content: center;
    gap: 12px;
    margin: 20px 0;
`;

const FiltroBotao = styled.button.withConfig({
    shouldForwardProp: (prop) => prop !== 'ativo',
})`
    padding: 8px 16px;
    font-size: 15px;
    font-weight: 500;
    border-radius: 6px;
    background-color: ${({ ativo }) => (ativo ? '#c0392b' : '#2a2a2a')};
    color: ${({ ativo }) => (ativo ? '#333' : '#fff')};
    transition: all 0.2s ease;
    cursor: pointer;

    &:hover:not(:disabled) {
        background-color: ${({ ativo }) => (ativo ? '#c0392b' : '#2a2a2a')};
    }

    &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
    }
`;