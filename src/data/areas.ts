export type AreaId = 'saude' | 'medico' | 'civil' | 'consumidor'

export interface Servico {
  nome: string
  explicacao: string
  /** Identificador do conteúdo "Conheça mais", em src/temas/, e nome da página gerada. */
  slug: string
}

export interface Area {
  id: AreaId
  nome: string
  /** Pasta das páginas da área no endereço do site. */
  pasta: string
  resumo: string
  servicos: Servico[]
}

export const areas: Area[] = [
  {
    id: 'saude',
    nome: 'Direito à Saúde',
    pasta: 'direito-a-saude',
    resumo:
      'Atuação jurídica na proteção dos direitos dos beneficiários de planos de saúde, especialmente em questões contratuais, reajustes, cancelamentos e negativas de cobertura.',
    servicos: [
      {
        nome: 'Falso coletivo',
        slug: 'falso-coletivo',
        explicacao:
          'Plano contratado por CNPJ, mas com poucos beneficiários, geralmente da mesma família. Na prática, pode funcionar como um plano familiar.',
      },
      {
        nome: 'Coletivo por adesão',
        slug: 'coletivo-por-adesao',
        explicacao:
          'Plano contratado por meio de entidade de classe ou associação, como a OAB e os conselhos de Medicina. Há casos em que a pessoa precisa se associar a uma entidade apenas para ter acesso ao plano.',
      },
      {
        nome: 'Planos antigos não adaptados',
        slug: 'planos-antigos-nao-adaptados',
        explicacao:
          'Contratos anteriores à Lei nº 9.656/1998 que não foram ajustados a ela. Seguem, em regra, o que foi pactuado, o que exige análise atenta das cláusulas.',
      },
      {
        nome: 'Reajustes de mensalidade',
        slug: 'reajustes-de-mensalidade',
        explicacao:
          'O reajuste anual e o reajuste por mudança de faixa etária têm regras próprias. Verificam-se a previsão em contrato e os critérios aplicados.',
      },
      {
        nome: 'Cancelamento e rescisão unilateral',
        slug: 'cancelamento-e-rescisao',
        explicacao:
          'Encerramento do contrato por iniciativa da operadora. Há hipóteses permitidas em lei e situações que podem ser consideradas abusivas.',
      },
      {
        nome: 'Negativa de tratamento',
        slug: 'negativa-de-tratamento',
        explicacao: 'Recusa da operadora em autorizar terapias, internações ou exames indicados pelo médico.',
      },
      {
        nome: 'Negativa de procedimentos e cirurgias',
        slug: 'negativa-de-procedimentos-e-cirurgias',
        explicacao:
          'Recusa total ou parcial, inclusive quanto a materiais, próteses ou à técnica indicada pelo médico.',
      },
      {
        nome: 'Negativa de medicamentos',
        slug: 'negativa-de-medicamentos',
        explicacao:
          'Recusa de fornecimento ou custeio, como nos casos de medicamentos de alto custo ou fora do rol da ANS.',
      },
      {
        nome: 'Cobertura assistencial',
        slug: 'cobertura-assistencial',
        explicacao: 'Definição do que o plano deve cobrir, conforme o contrato, a lei e as normas da ANS.',
      },
    ],
  },
  {
    id: 'medico',
    nome: 'Direito Médico',
    pasta: 'direito-medico',
    resumo:
      'Assessoria jurídica voltada à proteção dos interesses de médicos e profissionais da área da saúde, com atuação preventiva, consultiva e contenciosa.',
    servicos: [
      {
        nome: 'Contratos médicos',
        slug: 'contratos-medicos',
        explicacao:
          'Elaboração, revisão e estruturação de contratos com pacientes, clínicas, hospitais e operadoras de planos de saúde.',
      },
      {
        nome: 'Assessoria jurídica para médicos e clínicas',
        slug: 'assessoria-para-medicos-e-clinicas',
        explicacao: 'Orientação nas questões jurídicas do dia a dia profissional e da gestão do estabelecimento.',
      },
      {
        nome: 'Relações entre médicos e clínicas',
        slug: 'relacoes-entre-medicos-e-clinicas',
        explicacao:
          'Definição, em contrato, de funções, remuneração, responsabilidades e regras de entrada e saída de profissionais e sócios.',
      },
      {
        nome: 'Compliance em saúde',
        slug: 'compliance-em-saude',
        explicacao:
          'Organização de documentos, rotinas e políticas internas conforme as normas sanitárias, éticas e de proteção de dados.',
      },
      {
        nome: 'Responsabilidade civil médica',
        slug: 'responsabilidade-civil-medica',
        explicacao:
          'Orientação preventiva sobre prontuário, dever de informação e termo de consentimento na relação com o paciente.',
      },
      {
        nome: 'Sindicâncias e processos no CRM',
        slug: 'sindicancias-e-processos-no-crm',
        explicacao:
          'Defesa em sindicâncias e processos ético-profissionais perante os Conselhos Regionais de Medicina.',
      },
      {
        nome: 'Conflitos da atividade médica',
        slug: 'conflitos-da-atividade-medica',
        explicacao:
          'Divergências com hospitais, clínicas, operadoras, sócios ou pacientes ligadas ao exercício da profissão.',
      },
    ],
  },
  {
    id: 'civil',
    nome: 'Direito Civil e Contratual',
    pasta: 'direito-civil',
    resumo:
      'Atuação na prevenção e resolução de conflitos envolvendo relações obrigacionais, contratos e interesses patrimoniais.',
    servicos: [
      {
        nome: 'Contratos',
        slug: 'contratos',
        explicacao:
          'Elaboração, revisão e negociação, com definição clara de obrigações, prazos, garantias e encerramento.',
      },
      {
        nome: 'Obrigações contratuais',
        slug: 'obrigacoes-contratuais',
        explicacao: 'Análise do que cada parte assumiu e das consequências previstas no contrato e na lei.',
      },
      {
        nome: 'Cobrança e recuperação de créditos',
        slug: 'cobranca-e-recuperacao-de-creditos',
        explicacao: 'Medidas extrajudiciais e judiciais para o recebimento de valores em aberto.',
      },
      {
        nome: 'Inadimplemento contratual',
        slug: 'inadimplemento-contratual',
        explicacao: 'Descumprimento ou atraso no que foi combinado, com análise de multa, rescisão e perdas e danos.',
      },
      {
        nome: 'Responsabilidade civil',
        slug: 'responsabilidade-civil',
        explicacao:
          'Reparação de danos causados por ato ilícito ou por descumprimento de contrato, quando juridicamente cabível.',
      },
      {
        nome: 'Negociação extrajudicial',
        slug: 'negociacao-extrajudicial',
        explicacao: 'Busca de acordo entre as partes, formalizado por escrito, sem necessidade de processo.',
      },
      {
        nome: 'Prevenção e resolução de conflitos',
        slug: 'prevencao-e-resolucao-de-conflitos',
        explicacao: 'Identificação de riscos antes do litígio e escolha do meio adequado para resolver a divergência.',
      },
      {
        nome: 'Demandas cíveis',
        slug: 'demandas-civeis',
        explicacao: 'Assessoria em processos judiciais que envolvam contratos, obrigações, patrimônio e indenizações.',
      },
    ],
  },
  {
    id: 'consumidor',
    nome: 'Direito do Consumidor',
    pasta: 'direito-do-consumidor',
    resumo:
      'Proteção jurídica nas relações de consumo, tanto para pessoas físicas quanto para empresas, com atuação em questões contratuais e conflitos envolvendo fornecedores e consumidores.',
    servicos: [
      {
        nome: 'Responsabilidade do fornecedor',
        slug: 'responsabilidade-do-fornecedor',
        explicacao:
          'Dever de fabricantes, comerciantes e prestadores de serviços de responder pelo que oferecem ao mercado.',
      },
      {
        nome: 'Descumprimento de oferta',
        slug: 'descumprimento-de-oferta',
        explicacao: 'Quando o fornecedor não cumpre o preço, o prazo ou as condições anunciadas ou contratadas.',
      },
      {
        nome: 'Vícios e defeitos',
        slug: 'vicios-e-defeitos',
        explicacao:
          'O vício afeta a qualidade ou o uso do produto ou serviço. O defeito compromete a segurança e pode causar dano ao consumidor.',
      },
      {
        nome: 'Cobranças indevidas',
        slug: 'cobrancas-indevidas',
        explicacao: 'Exigência de valores não contratados, já pagos ou sem fundamento.',
      },
      {
        nome: 'Falhas na prestação de serviços',
        slug: 'falhas-na-prestacao-de-servicos',
        explicacao: 'Serviço não realizado, incompleto ou diferente do que foi contratado.',
      },
      {
        nome: 'Danos materiais e morais',
        slug: 'danos-materiais-e-morais',
        explicacao:
          'Reparação do prejuízo financeiro ou da ofensa a direitos da personalidade, quando juridicamente cabível.',
      },
      {
        nome: 'Cláusulas abusivas',
        slug: 'clausulas-abusivas',
        explicacao:
          'Disposições que colocam o consumidor em desvantagem exagerada e podem ser revistas ou declaradas nulas.',
      },
      {
        nome: 'Consumidores pessoas físicas e jurídicas',
        slug: 'consumidores-pessoas-fisicas-e-juridicas',
        explicacao:
          'A proteção também pode alcançar empresas, em especial quando são destinatárias finais do produto ou serviço.',
      },
    ],
  },
]
