import styled, { createGlobalStyle } from 'styled-components'
import Input from './components/Input.jsx'
import { RecoilRoot } from 'recoil'
import ListaTarefas from './components/ListaTarefas.jsx'
import Filtro from './components/Filtro.jsx'
import Persistencia from './components/Persistencia.jsx'

const App = () => (
  <RecoilRoot>
    <Container>
      <GlobalStyled />
      <Input />
      <Filtro />
      <ListaTarefas />
      <Persistencia />
    </Container>
  </RecoilRoot>
)

export default App

const Container = styled.div`
  background-color: #000;
  height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  color: white;
`

const GlobalStyled = createGlobalStyle`
  /* ================================
    CSS Reset Profissional (2025)
    Base: Josh Comeau, Andy Bell
    ================================ */

  /* 1. Remove margem e padding padrões, e define box-sizing global */
  *,
  *::before,
  *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  /* 2. Remove estilização padrão de listas */
  ul,
  ol {
    list-style: none;
  }

  /* 3. Remove aspas automáticas em blockquotes e quotes */
  blockquote,
  q {
    quotes: none;
  }

  blockquote::before,
  blockquote::after,
  q::before,
  q::after {
    content: '';
  }

  /* 4. Herda fontes */
  input,
  button,
  textarea,
  select {
    font: inherit;
    color: inherit;
    background: none;
    border: none;
    outline: none;
  }

  /* 5. Imagens e vídeos responsivos */
  img,
  picture,
  video,
  canvas,
  svg {
    display: block;
    max-width: 100%;
    height: auto;
  }

  /* 6. Botões sem estilização default */
  button {
    background: none;
    border: none;
    cursor: pointer;
  }

  /* 7. Links sem sublinhado por padrão */
  a {
    text-decoration: none;
    color: inherit;
  }

  /* 8. Formatação básica do html e body */
  html:focus-within {
    scroll-behavior: smooth;
  }

  html,
  body {
    height: 100%;
    font-family: system-ui, sans-serif;
    background-color: #fff;
    color: #222;
    line-height: 1.5;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  /* 9. Tabela sem espaçamento */
  table {
    border-collapse: collapse;
    border-spacing: 0;
  }

  /* 10. Cursor padrão para elementos clicáveis */
  button,
  [role="button"] {
    cursor: pointer;
  }
`
