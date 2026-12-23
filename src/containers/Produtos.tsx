import { useSelector } from 'react-redux'

import Produto from '../components/Produto'
import { useGetProdutosQuery } from '../services/api'
import { RootState } from '../store'

import * as S from './styles'

const ProdutosComponent = () => {
  const { data: produtos, isLoading, isError } = useGetProdutosQuery()
  const favoritos = useSelector((state: RootState) => state.favoritos.itens)

  const produtoEstaNosFavoritos = (id: number) =>
    favoritos.some((f) => f.id === id)

  if (isLoading) return <p>Carregando produtos...</p>
  if (isError) return <p>Não foi possível carregar os produtos.</p>

  return (
    <S.Produtos>
      {produtos?.map((produto) => (
        <Produto
          estaNosFavoritos={produtoEstaNosFavoritos(produto.id)}
          key={produto.id}
          produto={produto}
        />
      ))}
    </S.Produtos>
  )
}

export default ProdutosComponent
