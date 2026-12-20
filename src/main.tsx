import '@fontsource-variable/figtree'
import '@fontsource/marcellus/400.css'
import './index.css'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'
import { Cabecalho } from './components/Cabecalho'
import { Contexto } from './contexto'

const raiz = document.getElementById('root')!

if (import.meta.env.DEV) {
  // Em desenvolvimento, a página é montada no navegador a partir do endereço.
  void import('./paginas').then(({ paginas, renderizavel }) => {
    const pagina = paginas.find((p) => `/${p.arquivo}` === location.pathname) ?? paginas[0]
    document.title = pagina.titulo
    createRoot(raiz).render(renderizavel(pagina))
  })
} else if (raiz.dataset.menu) {
  // Páginas de texto já chegam prontas: só o cabeçalho (menu do celular) precisa de JavaScript.
  hydrateRoot(
    document.getElementById('cabecalho')!,
    <Contexto value={{ raiz: raiz.dataset.raiz!, menu: raiz.dataset.menu }}>
      <Cabecalho />
    </Contexto>,
  )
} else {
  hydrateRoot(raiz, <App />)
}
