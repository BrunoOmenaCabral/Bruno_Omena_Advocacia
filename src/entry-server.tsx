import { renderToString } from 'react-dom/server'
import { areas } from './data/areas'
import { site } from './data/site'
import { paginas, renderizavel, type Pagina } from './paginas'

export const url: string = site.url

const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const endereco = (arquivo: string) => `${url}/${arquivo === 'index.html' ? '' : arquivo}`

const autor = {
  '@type': 'Person',
  name: site.advogado,
  jobTitle: 'Advogado',
  identifier: { '@type': 'PropertyValue', propertyID: 'OAB/PE', value: '53.699' },
}

function dadosEstruturados({ arquivo, tema }: Pagina, imagem: string) {
  if (tema)
    return {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: tema.nome,
      description: tema.explicacao,
      inLanguage: 'pt-BR',
      about: tema.area.nome,
      author: autor,
      ...(url && { url: endereco(arquivo), isPartOf: { '@id': `${url}/#escritorio` } }),
    }

  return {
    '@context': 'https://schema.org',
    '@type': 'LegalService',
    name: site.nome,
    description: site.descricao,
    telephone: site.telefoneE164,
    email: site.email,
    ...(url && { '@id': `${url}/#escritorio`, url: `${url}/`, image: imagem, logo: `${url}/img/logo-960.webp` }),
    areaServed: [
      { '@type': 'City', name: 'Recife' },
      { '@type': 'State', name: 'Pernambuco' },
      { '@type': 'Country', name: 'Brasil' },
    ],
    knowsAbout: areas.map((a) => a.nome),
    founder: autor,
  }
}

/** Metadados de SEO, Open Graph e dados estruturados de cada página. */
function cabeca(pagina: Pagina) {
  const { arquivo, titulo, descricao, contexto } = pagina
  const imagem = `${url ? `${url}/` : contexto.raiz}img/compartilhamento.jpg`
  const meta = (atributo: 'name' | 'property', nome: string, conteudo: string) =>
    `<meta ${atributo}="${nome}" content="${esc(conteudo)}" />`
  const estruturados = dadosEstruturados(pagina, imagem)

  return [
    `<title>${esc(titulo)}</title>`,
    ...(url
      ? [`<link rel="canonical" href="${endereco(arquivo)}" />`, meta('property', 'og:url', endereco(arquivo))]
      : []),
    meta('name', 'description', descricao),
    meta('property', 'og:type', 'website'),
    meta('property', 'og:locale', 'pt_BR'),
    meta('property', 'og:site_name', site.nome),
    meta('property', 'og:title', titulo),
    meta('property', 'og:description', descricao),
    meta('property', 'og:image', imagem),
    meta('property', 'og:image:width', '1200'),
    meta('property', 'og:image:height', '630'),
    meta('property', 'og:image:alt', site.nome),
    meta('name', 'twitter:card', 'summary_large_image'),
    ...(estruturados
      ? [`<script type="application/ld+json">${JSON.stringify(estruturados).replace(/</g, '\\u003c')}</script>`]
      : []),
  ].join('\n    ')
}

export const gerar = () =>
  paginas.map((pagina) => ({
    arquivo: pagina.arquivo,
    raiz: pagina.contexto.raiz,
    menu: pagina.contexto.menu,
    endereco: endereco(pagina.arquivo),
    cabeca: cabeca(pagina),
    corpo: renderToString(renderizavel(pagina)),
  }))
