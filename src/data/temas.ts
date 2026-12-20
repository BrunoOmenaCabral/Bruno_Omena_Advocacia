import { marked } from 'marked'
import { areas, type Area, type Servico } from './areas'

// Usado apenas na geração das páginas: nada deste arquivo vai para o navegador do visitante.

export interface Secao {
  titulo: string
  html: string
}

export interface Tema extends Servico {
  area: Area
  /** Explicação do tema. */
  secoes: Secao[]
  /** "Documentos úteis" e "Base legal", exibidos em destaque ao final. */
  apoio: Secao[]
}

const fontes = import.meta.glob<string>('../temas/*.md', { query: '?raw', import: 'default', eager: true })

/** Espaço fixo em "nº 1", "art. 1" etc., para o número não cair sozinho na linha seguinte. */
const unirNumeros = (html: string) => html.replace(/(nº|arts?\.|Temas?|Súmulas?|REsp|§) (?=\d)/g, '$1\u00a0')

const dividir = (texto: string, nivel: '#' | '##') =>
  texto
    .split(new RegExp(`^${nivel} `, 'm'))
    .slice(1)
    .map((parte) => {
      const fim = parte.indexOf('\n')
      return { titulo: parte.slice(0, fim).trim(), corpo: parte.slice(fim + 1) }
    })

function temasDaArea(area: Area): Tema[] {
  const arquivo = `${area.id}.md`
  const blocos = new Map(
    dividir(fontes[`../temas/${arquivo}`].replace(/\r\n/g, '\n'), '#').map((b) => [b.titulo, b.corpo]),
  )
  const temas = area.servicos.map((servico) => {
    const corpo = blocos.get(servico.slug)
    if (!corpo) throw new Error(`src/temas/${arquivo}: falta o tema "# ${servico.slug}".`)
    blocos.delete(servico.slug)
    const secoes = dividir(corpo, '##').map(({ titulo, corpo }) => ({
      titulo,
      html: unirNumeros(marked.parse(corpo, { async: false })),
    }))
    const ehApoio = ({ titulo }: Secao) => /^(Documentos úteis|Base legal)/.test(titulo)
    return { ...servico, area, secoes: secoes.filter((s) => !ehApoio(s)), apoio: secoes.filter(ehApoio) }
  })
  if (blocos.size) throw new Error(`src/temas/${arquivo}: sem item em areas.ts: ${[...blocos.keys()].join(', ')}.`)
  return temas
}

export const temas = areas.flatMap(temasDaArea)
