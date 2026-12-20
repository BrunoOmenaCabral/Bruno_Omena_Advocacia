// Gera o HTML final de cada página, já com conteúdo e metadados de SEO.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { gerar, url } from '../.ssr/entry-server.js'

const dist = new URL('../dist/', import.meta.url)
const modelo = await readFile(new URL('index.html', dist), 'utf8')
const paginas = gerar()

const trocar = (html, busca, novo) => {
  if (!html.match(busca)) throw new Error(`Trecho não encontrado em index.html: ${busca}`)
  return html.replace(busca, () => novo)
}

const tagCss = modelo.match(/<link rel="stylesheet"[^>]*href="\.\/(assets\/[^"]+\.css)"[^>]*>/)
const tagJs = modelo.match(/<script type="module"[^>]*src="\.\/(assets\/[^"]+\.js)"[^>]*><\/script>/)
const estilos = await readFile(new URL(tagCss[1], dist), 'utf8')
const fontes = [...new Set(estilos.match(/(?:figtree-latin-wght|marcellus-latin-400)[^"')]+\.woff2/g))]

for (const { arquivo, raiz, menu, cabeca, corpo } of paginas) {
  let html = trocar(modelo, /<title>.*<\/title>/, cabeca)
  html = trocar(
    html,
    tagCss[0],
    [
      ...fontes.map((f) => `<link rel="preload" href="./assets/${f}" as="font" type="font/woff2" crossorigin />`),
      `<link rel="stylesheet" href="./${tagCss[1]}" />`,
    ].join('\n    '),
  )
  // Script clássico com "defer" (e não módulo): funciona também ao abrir o arquivo direto do computador.
  html = trocar(html, tagJs[0], `<script defer src="./${tagJs[1]}"></script>`)
  html = html.replace(/((?:href|src)=")\.\//g, `$1${raiz}`)
  html = trocar(
    html,
    '<div id="root"></div>',
    `<div id="root"${menu ? ` data-raiz="${raiz}" data-menu="${menu}"` : ''}>${corpo}</div>`,
  )
  const destino = new URL(arquivo, dist)
  await mkdir(new URL('./', destino), { recursive: true })
  await writeFile(destino, html)
}
await rm(new URL('../.ssr', import.meta.url), { recursive: true })

if (url) {
  const itens = paginas.map((p) => `<url><loc>${p.endereco}</loc></url>`)
  await writeFile(
    new URL('sitemap.xml', dist),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${itens.join('')}</urlset>\n`,
  )
} else {
  console.warn('\nAviso: defina o domínio em src/data/site.ts (campo "url") antes de publicar.')
}
console.log(`Site gerado em dist/: ${paginas.length} páginas`)
