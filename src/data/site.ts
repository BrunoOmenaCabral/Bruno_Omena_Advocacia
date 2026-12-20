/** Dados institucionais. Para alterar contato, textos de SEO ou domínio, edite apenas este arquivo. */
export const site = {
  /** Domínio definitivo, sem barra final (ex.: 'https://www.seudominio.com.br'). Vazio = ainda não definido. */
  url: '',
  nome: 'Bruno Omena Advocacia',
  advogado: 'Bruno Omena',
  oab: 'OAB/PE 53.699',
  email: 'brunoomena.adv@gmail.com',
  telefone: '(81) 99915-7026',
  telefoneE164: '+5581999157026',
  mensagemWhatsApp: 'Olá, gostaria de obter informações sobre a atuação jurídica do escritório.',
  titulo: 'Bruno Omena Advocacia | Direito à Saúde, Direito Médico e Direito Civil',
  descricao:
    'Bruno Omena, advogado em Recife, Pernambuco (OAB/PE 53.699). Atuação em Direito à Saúde, Direito Médico, Direito Civil e Direito do Consumidor.',
} as const

export const links = {
  whatsapp: `https://wa.me/${site.telefoneE164.slice(1)}?text=${encodeURIComponent(site.mensagemWhatsApp)}`,
  email: `mailto:${site.email}`,
  telefone: `tel:${site.telefoneE164}`,
}

export interface ItemDoMenu {
  id: string
  rotulo: string
}

export const navegacao: ItemDoMenu[] = [
  { id: 'inicio', rotulo: 'Início' },
  { id: 'advogado', rotulo: 'O Advogado' },
  { id: 'areas', rotulo: 'Áreas de Atuação' },
  { id: 'contato', rotulo: 'Contato' },
]
