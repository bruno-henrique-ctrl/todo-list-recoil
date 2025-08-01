import { useMemo } from 'react';
import styled from 'styled-components';
import ListaItem from './ListaItem.jsx';
import { useRecoilValue } from 'recoil';
import { ListaSelector } from '../selectors/ListaSelector.js';

const ListaTarefas = () => {
    const listaFiltrada = useRecoilValue(ListaSelector);

    const listaMemoria = useMemo(() => {
        if (!Array.isArray(listaFiltrada)) return [];
        return listaFiltrada.map(item => <ListaItem key={item.id} item={item} />);
    }, [listaFiltrada]);

    return (
        <Lista>
            {listaMemoria}
        </Lista>
    );
};

export default ListaTarefas

const Lista = styled.ul`
    display: flex;
    flex-direction: column;
    max-width: 400px;
    width: 100%;
    margin: 0 auto;
`