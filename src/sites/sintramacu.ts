import type { Site } from './types.ts'

const VIDEO = 'https://videos.pexels.com/video-files/31751344/13528205_1280_720_25fps.mp4'

export const sintramacu: Site = {
  sigla: 'SINTRAMAÇU',
  slogan: 'Movimentação de mercadorias',
  nomeCompleto: 'Sindicato dos Trabalhadores na Movimentação de Mercadorias em Geral e Logística de Manhuaçu-MG',
  cidadeSede: 'Manhuaçu · MG',
  logo: './logo.png',
  cores: { primaria: '#00703a', escura: '#00512a', destaque: '#7fd3a5', escuro: '#1f2421' },
  seo: {
    titulo: 'SINTRAMAÇU | Mão de Obra em Movimentação de Mercadorias — Manhuaçu, Vale do Aço e Valadares',
    descricao:
      'Equipes de carga, descarga e apoio logístico para empresas de Manhuaçu, Vale do Aço e Governador Valadares, conforme a Lei 12.023/2009.',
  },
  hero: {
    selo: 'Manhuaçu · Vale do Aço · Governador Valadares',
    titulo: 'Mão de obra para movimentação de mercadorias, dentro da lei.',
    destaque: 'dentro da lei.',
    texto:
      'O SINTRAMAÇU organiza e fornece equipes de carga, descarga e apoio logístico para indústrias, atacados, centros de distribuição e transportadoras, com o trabalho regulamentado pela Lei Federal nº 12.023/2009.',
    video: VIDEO,
    poster: 'https://images.pexels.com/photos/15016531/pexels-photo-15016531.jpeg?auto=compress&cs=tinysrgb&w=1600',
    marcos: [
      { titulo: 'Lei 12.023', sub: 'Trabalho avulso' },
      { titulo: 'Diárias', sub: 'ou acordo coletivo' },
      { titulo: 'Leste de MG', sub: '3 polos atendidos' },
    ],
  },
  faixa: ['Lei Federal nº 12.023/2009', 'Carga e descarga', 'Diárias ou acordo coletivo', 'Manhuaçu', 'Vale do Aço', 'Governador Valadares'],
  servicos: [
    { icone: 'caminhao', titulo: 'Carga e Descarga', texto: 'Carregamento e descarregamento de caminhões, carretas e contêineres, no ritmo combinado com a sua operação.' , foto: 'https://images.pexels.com/photos/5876475/pexels-photo-5876475.jpeg?auto=compress&cs=tinysrgb&w=800' },
    { icone: 'caixas', titulo: 'Movimentação Interna', texto: 'Separação, paletização, organização de mercadorias e abastecimento de áreas de armazenagem.' , foto: 'https://images.pexels.com/photos/35665496/pexels-photo-35665496.jpeg?auto=compress&cs=tinysrgb&w=800' },
    { icone: 'prancheta', titulo: 'Apoio Logístico', texto: 'Conferência de volumes, apoio no recebimento e na expedição de mercadorias.' , foto: 'https://images.pexels.com/photos/4487383/pexels-photo-4487383.jpeg?auto=compress&cs=tinysrgb&w=800' },
    { icone: 'mais', titulo: 'Sob Medida', texto: 'Equipes por diária ou por acordo coletivo, para safras, picos sazonais, inventários e demandas pontuais.' , foto: 'https://images.pexels.com/photos/34908275/pexels-photo-34908275.jpeg?auto=compress&cs=tinysrgb&w=800' },
  ],
  regiao: {
    titulo: 'Presença no Leste de Minas',
    texto: 'Com sede em Manhuaçu, o SINTRAMAÇU atende empresas da região e leva sua estrutura aos polos industriais e logísticos do Vale do Aço e de Governador Valadares.',
    lugares: [
      { nome: 'Manhuaçu e região', detalhe: 'Sede do sindicato' },
      { nome: 'Vale do Aço', detalhe: 'Ipatinga, Timóteo, Coronel Fabriciano e Santana do Paraíso' },
      { nome: 'Governador Valadares', detalhe: 'Atacado, distribuição e transporte' },
    ],
  },
  porque: [
    { titulo: 'Amparo legal', texto: 'O trabalho avulso em movimentação de mercadorias tem lei própria (12.023/2009), com intermediação do sindicato.' },
    { titulo: 'Um só ponto de contato', texto: 'Você combina a demanda com o sindicato, que organiza a escala e a equipe.' },
    { titulo: 'Flexibilidade', texto: 'Equipe do tamanho da sua necessidade: por diária ou por acordo coletivo.' },
  ],
  contatos: [
    { setor: 'Presidente', nome: 'Valmir José Siqueira', descricao: '', telefone: '(33) 98455-9567', whatsapp: '5533984559567' },
    { setor: 'Administrador', nome: 'Olivio José Siqueira Filho', descricao: '', telefone: '(33) 99803-6516', whatsapp: '5533998036516' },
    { setor: 'Vice-tesoureiro', nome: 'Valdir Siqueira', descricao: '', telefone: '(33) 98424-2752', whatsapp: '5533984242752' },
  ],
  vagas: {
    titulo: 'Quer trabalhar com o SINTRAMAÇU?',
    texto: 'Cadastre-se pra entrar na escala do sindicato.',
    beneficios: ['Trabalho regulamentado pela Lei 12.023/2009', 'Oportunidades em Manhuaçu, Vale do Aço e Valadares', 'Diárias e turnos variados'],
    funcoes: ['Carga e descarga', 'Movimentação interna / paletização', 'Conferente / apoio logístico', 'Outra'],
  },
  faq: [
    { p: 'Como funciona a contratação pelo sindicato?', r: 'A empresa informa a demanda (dias, horários e volume) e o SINTRAMAÇU organiza a equipe. O trabalho avulso em movimentação de mercadorias segue a Lei 12.023/2009, que prevê a intermediação do sindicato.' },
    { p: 'Vocês atendem fora de Manhuaçu?', r: 'Sim. Além de Manhuaçu e região, atendemos empresas do Vale do Aço e de Governador Valadares.' },
    { p: 'Como é feito o orçamento?', r: 'O valor depende do tipo de serviço, do número de trabalhadores, da escala e do tempo de contrato. Fale com a gente pra receber uma proposta.' },
    { p: 'Dá pra contratar só pra um dia ou um pico de movimento?', r: 'Sim. Atendemos por diária ou por acordo coletivo.' },
  ],
  whatsapp: '5533998036516',
  email: 'Sintramassu1@outlook.com',
  cnpj: '22.058.432/0001-96',
  ano: new Date().getFullYear(),
}
