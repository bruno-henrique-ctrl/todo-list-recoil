import styled from "styled-components"
import { useEffect, useState } from "react"
import { useRecoilState } from "recoil"
import { ListaState } from "../atoms/ListaState.js"

const Input = () => {
    const [name, setName] = useState('')
    const [tarefas, setTarefas] = useRecoilState(ListaState)
    const [labelStyle, setLabelStyle] = useState('45px')

    useEffect(() => {
        if (name != '') {
            setLabelStyle('30px')
        } else {
            setLabelStyle('45px')
        }
    }, [name])

    const handleInputChange = (e) => {
        setName(e.target.value)
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        if (name.trim() === "") return;

        if (tarefas.some(t => t.texto === name.trim())) {
            alert("Essa tarefa já existe!");
            return;
        }

        setTarefas([...tarefas, { id: Date.now(), texto: name, concluida: false }]);
        setName("");
    };

    return (
        <Form onSubmit={handleSubmit}>
            <Label
                htmlFor="name"
                style={{ top: labelStyle }}
                >Nome da Tarefa:
            </Label>
            <InputField
                type="text"
                id="name"
                value={name}
                onChange={handleInputChange}
            />
            <Button type="submit">Adicionar Tarefa</Button>
        </Form>
    )
}

export default Input

const Form = styled.form`
    display: flex;
    color: #fff;
    flex-direction: column;
    gap: 12px;
    background-color: #2a2a2a;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);
    max-width: 400px;
    width: 100%;
    margin: 0 auto;
`;

const Label = styled.label`
    font-weight: 500;
    font-size: 16px;
    color: #fff;
    position: relative;
    left: 15px;
    transition: 0.3s ease;
`;

const InputField = styled.input`
    color: #fff;
    padding: 10px 14px;
    font-size: 16px;
    border: 1px solid #ccc;
    border-radius: 6px;
    transition: border-color 0.2s ease;

    &:focus {
        border-color: #c0392b;
        outline: none;
    }
`;

const Button = styled.button`
    background-color: #676767;
    color: #fff;
    padding: 10px 14px;
    font-size: 16px;
    font-weight: 500;
    border: none;
    border-radius: 6px;
    transition: background 0.2s ease;
    cursor: pointer;

    &:hover {
        background-color: #525252ff;
    }

    &:disabled {
        background-color: #ccc;
        cursor: not-allowed;
    }
`;