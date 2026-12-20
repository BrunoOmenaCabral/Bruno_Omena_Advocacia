import { createContext, useContext } from 'react'

export interface ContextoDaPagina {
  /** Prefixo relativo até a raiz do site: './' na raiz, '../' nas páginas de cada tema. */
  raiz: string
  /** Item do menu em destaque fora da página inicial (nela, o destaque acompanha a rolagem). */
  menu?: string
}

export const Contexto = createContext<ContextoDaPagina>({ raiz: './' })

/** Monta os endereços internos de acordo com a página atual. */
export function useCaminhos() {
  const { raiz, menu } = useContext(Contexto)
  return {
    menu,
    inicial: !menu,
    arquivo: (caminho: string) => `${raiz}${caminho}`,
    secao: (id: string) => (menu ? `${raiz}index.html#${id}` : `#${id}`),
  }
}
