import { useSetRecoilState } from "recoil";
import styled from "styled-components";
import { ListaState } from "../atoms/ListaState.js";

const ListaItem = ({ item }) => {
    const setLista = useSetRecoilState(ListaState);

    const toggleItem = (id) => {
        setLista((prev) =>
            prev.map((tarefa) =>
                tarefa.id === id ? { ...tarefa, concluida: !tarefa.concluida } : tarefa
            )
        );
    };

    const deleteItem = (id) => {
        setLista((prev) => prev.filter((tarefa) => tarefa.id !== id));
    };

    return (
        <Item>
            <Conteudo>
                <Checkbox
                    type="checkbox"
                    checked={item.concluida}
                    onChange={() => toggleItem(item.id)}
                />
                <Texto concluida={item.concluida}>{item.texto}</Texto>
            </Conteudo>

            <Button type="button" onClick={() => deleteItem(item.id)}>
                Excluir
            </Button>
        </Item>
    );
};

export default ListaItem;

const Item = styled.li`
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: #2a2a2a;
    padding: 12px 16px;
    margin-bottom: 10px;
    border-radius: 6px;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    transition: background 0.2s ease;
    
    &:hover {
        background: #202020ff;
    }
`

const Conteudo = styled.div`
    display: flex;
    align-items: center;
    gap: 10px;
    flex: 1;
`

const Texto = styled.span.withConfig({
  shouldForwardProp: (prop) => prop !== "concluida",
})`
  font-size: 16px;
  color: ${({ concluida }) => (concluida ? "#aaa" : "#fff")};
  text-decoration: ${({ concluida }) => (concluida ? "line-through" : "none")};
  transition: color 0.2s ease;
`;

const Checkbox = styled.input`
    width: 18px;
    height: 18px;
    cursor: pointer;
`

const Button = styled.button` 
    background: #676767;
    border: none;
    color: white;
    padding: 6px 12px;
    border-radius: 4px;
    cursor: pointer;
    font-size: 14px;
    transition: background 0.2s ease;


    &:hover {
        background: #c0392b;
    }
`
