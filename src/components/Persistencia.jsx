import { useEffect, useState } from "react";
import { useRecoilState } from "recoil";
import { ListaState } from "../atoms/ListaState.js";

const Persistencia = () => {
    const [tarefas, setTarefas] = useRecoilState(ListaState);
    const [carregado, setCarregado] = useState(false);

    useEffect(() => {
        const tarefasSalvas = localStorage.getItem('tarefas');
        if (tarefasSalvas) {
            setTarefas(JSON.parse(tarefasSalvas));
        }
        setCarregado(true);
    }, []);

    useEffect(() => {
        if (carregado) {
            localStorage.setItem('tarefas', JSON.stringify(tarefas));
        }
    }, [tarefas, carregado]);

    return null;
};

export default Persistencia;
