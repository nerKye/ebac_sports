import { createSlice, PayloadAction } from '@reduxjs/toolkit'

import { Produto } from '../../App'

type FavoritosState = {
  itens: Produto[]
}

const initialState: FavoritosState = {
  itens: []
}

const favoritosSlice = createSlice({
  name: 'favoritos',
  initialState,
  reducers: {
    // se o produto já é favorito, sai da lista; se não é, entra
    favoritar: (state, action: PayloadAction<Produto>) => {
      const indice = state.itens.findIndex((p) => p.id === action.payload.id)

      if (indice >= 0) {
        state.itens.splice(indice, 1)
      } else {
        state.itens.push(action.payload)
      }
    }
  }
})

export const { favoritar } = favoritosSlice.actions

export default favoritosSlice.reducer
