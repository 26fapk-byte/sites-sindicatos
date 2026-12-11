export type Icone = 'caminhao' | 'empilhadeira' | 'prancheta' | 'pessoas' | 'caixas' | 'mais'

export interface Contato {
  setor: string
  nome: string
  descricao: string
  telefone?: string // exibido
  whatsapp?: string // só dígitos, com 55
}

export interface Site {
  sigla: string
  slogan: string
  nomeCompleto: string
  cidadeSede: string
  logo?: string // caminho em /public/<site>; sem logo mostra só a sigla
  cores: { primaria: string; escura: string; destaque: string; escuro: string }
  seo: { titulo: string; descricao: string }
  hero: {
    selo: string
    titulo: string
    destaque: string // palavras do título que ficam coloridas
    texto: string
    video: string
    poster?: string
    marcos: { titulo: string; sub: string }[]
  }
  faixa: string[]
  servicos: { titulo: string; texto: string; icone: Icone; foto?: string }[] // fotos: Pexels (licença livre)
  numeros?: { valor: number; prefixo?: string; sufixo?: string; legenda: string }[]
  regiao: { titulo: string; texto: string; lugares: { nome: string; detalhe: string }[] }
  porque: { titulo: string; texto: string }[]
  contatos: Contato[]
  consultor?: Contato
  vagas: { titulo: string; texto: string; beneficios: string[]; funcoes: string[] }
  faq: { p: string; r: string }[]
  // canal principal: WhatsApp se tiver, senão e-mail
  whatsapp?: string
  email?: string
  cnpj?: string
  ano: number
}
