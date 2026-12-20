import type { ReactNode } from 'react'
import { App, Moldura } from './App'
import { PaginaDoTema } from './components/PaginaDoTema'
import { Contexto, type ContextoDaPagina } from './contexto'
import { site } from './data/site'
import { temas, type Tema } from './data/temas'

export interface Pagina {
  /** Arquivo gerado em dist/. */
  arquivo: string
  titulo: string
  descricao: string
  contexto: ContextoDaPagina
  conteudo: ReactNode
  tema?: Tema
}

/** Todas as páginas do site: a inicial e um "Conheça mais" para cada item das áreas de atuação. */
export const paginas: Pagina[] = [
  {
    arquivo: 'index.html',
    titulo: site.titulo,
    descricao: site.descricao,
    contexto: { raiz: './' },
    conteudo: <App />,
  },
  ...temas.map((tema) => ({
    arquivo: `${tema.area.pasta}/${tema.slug}.html`,
    titulo: `${tema.nome} | ${tema.area.nome} | ${site.nome}`,
    descricao: tema.explicacao,
    contexto: { raiz: '../', menu: 'areas' },
    conteudo: (
      <Moldura>
        <PaginaDoTema tema={tema} />
      </Moldura>
    ),
    tema,
  })),
]

export const renderizavel = ({ contexto, conteudo }: Pagina) => <Contexto value={contexto}>{conteudo}</Contexto>
