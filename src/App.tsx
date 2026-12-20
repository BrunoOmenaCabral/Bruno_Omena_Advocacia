import type { ReactNode } from 'react'
import { Advogado } from './components/Advogado'
import { Areas } from './components/Areas'
import { Cabecalho } from './components/Cabecalho'
import { Contato } from './components/Contato'
import { Hero } from './components/Hero'
import { Rodape } from './components/Rodape'
import { WhatsAppFlutuante } from './components/WhatsAppFlutuante'
import { useReveal } from './hooks/useReveal'

/** Estrutura comum a todas as páginas. */
export const Moldura = ({ children }: { children: ReactNode }) => (
  <>
    <a
      href="#conteudo"
      className="fixed top-3 left-3 z-50 -translate-y-20 rounded-sm bg-ink px-4 py-3 text-white focus:translate-y-0"
    >
      Ir para o conteúdo
    </a>
    <div id="cabecalho">
      <Cabecalho />
    </div>
    {children}
    <Rodape />
    <WhatsAppFlutuante />
  </>
)

export function App() {
  useReveal()
  return (
    <Moldura>
      <main id="conteudo">
        <Hero />
        <Advogado />
        <Areas />
        <Contato />
      </main>
    </Moldura>
  )
}
