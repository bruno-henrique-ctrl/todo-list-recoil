import { selector } from "recoil";
import { FiltroState } from "../atoms/FiltroState.js";
import { ListaState } from "../atoms/ListaState.js";

export const ListaSelector = selector({
  key: 'ListaSelector',
  get: ({ get }) => {
    const lista = get(ListaState);
    const filtro = get(FiltroState);

    switch (filtro) {
      case 'concluidas':
        return lista.filter(item => item.concluida);
      case 'pendentes':
        return lista.filter(item => !item.concluida);
      default:
        return lista;
    }
  },
});
