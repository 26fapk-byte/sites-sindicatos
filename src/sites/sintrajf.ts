import type { Site } from './types.ts'

const VIDEO = 'https://videos.pexels.com/video-files/31751344/13528205_1280_720_25fps.mp4'

export const sintrajf: Site = {
  sigla: 'SINTRAJF',
  slogan: 'Unidos seremos fortes',
  nomeCompleto: 'Sindicato dos Trabalhadores na Movimentação de Mercadorias de Juiz de Fora',
  cidadeSede: 'Juiz de Fora · MG',
  // logo: '/logo.png',  // PENDENTE: arquivo da logo do SINTRAJF
  cores: { primaria: '#1f6b3a', escura: '#164f2b', destaque: '#6fdc95', escuro: '#0f1f15' },
  seo: {
    titulo: 'SINTRAJF | Mão de Obra Logística — Juiz de Fora',
    descricao:
      'Mão de obra para logística e movimentação de mercadorias em Juiz de Fora e região, com segurança jurídica pela Lei 12.023/2009.',
  },
  hero: {
    selo: 'Conformidade & alta produtividade',
    titulo: 'Eficiência logística com segurança jurídica.',
    destaque: 'segurança jurídica.',
    texto:
      'O SINTRAJF regula, treina e fornece as equipes para movimentação de mercadorias em Juiz de Fora e região. Sem risco trabalhista. Sem burocracia.',
    video: VIDEO,
    poster: 'https://images.pexels.com/photos/15016531/pexels-photo-15016531.jpeg?auto=compress&cs=tinysrgb&w=1600',
    marcos: [
      { titulo: 'Lei 12.023', sub: 'Garantia federal' },
      { titulo: 'NR11 / NR12', sub: 'Certificações ativas' },
      { titulo: 'JF & Região', sub: 'Cobertura MG' },
    ],
  },
  faixa: ['Lei Federal nº 12.023/2009', 'NR-11 · NR-12 ativos', 'Juiz de Fora & Região — MG', 'Trabalho avulso regulamentado', 'Carga e descarga', 'Operação de empilhadeira'],
  servicos: [
    { icone: 'caminhao', titulo: 'Carga e Descarga', texto: 'Equipes para estufagem, desova de contêineres e fluxo ágil de veículos pesados. EPIs regulamentados.' , foto: 'https://images.pexels.com/photos/5876475/pexels-photo-5876475.jpeg?auto=compress&cs=tinysrgb&w=800' },
    { icone: 'empilhadeira', titulo: 'Operação de Empilhadeira', texto: 'Operadores com NR11 e NR12 ativas. Empilhadeiras elétricas, retráteis e a combustão.' , foto: 'https://images.pexels.com/photos/15016531/pexels-photo-15016531.jpeg?auto=compress&cs=tinysrgb&w=800' },
    { icone: 'prancheta', titulo: 'Gestão de Estoque', texto: 'Conferentes para controle de SKUs, auditoria de notas fiscais e inventários cíclicos.' , foto: 'https://images.pexels.com/photos/4487383/pexels-photo-4487383.jpeg?auto=compress&cs=tinysrgb&w=800' },
    { icone: 'pessoas', titulo: 'Soluções Sob Medida', texto: 'Mão de obra temporária ou fixa para picos sazonais, Black Friday e demandas especiais.' , foto: 'https://images.pexels.com/photos/34908275/pexels-photo-34908275.jpeg?auto=compress&cs=tinysrgb&w=800' },
  ],
  // numeros: PENDENTE (anos de atuação, trabalhadores, empresas atendidas)
  regiao: {
    titulo: 'Juiz de Fora e região',
    texto: 'Sede em Juiz de Fora, com atendimento aos polos industriais e logísticos próximos.',
    lugares: [
      { nome: 'Juiz de Fora', detalhe: 'Sede administrativa' },
      { nome: 'Região da Zona da Mata', detalhe: 'Polos industriais próximos' },
    ],
  },
  porque: [
    { titulo: 'Amparo legal', texto: 'O trabalho avulso em movimentação de mercadorias tem lei própria (12.023/2009), com intermediação do sindicato.' },
    { titulo: 'Equipe treinada', texto: 'Segurança operacional, uso de EPIs e NR11/NR12 ativas quando a função exige.' },
    { titulo: 'Flexibilidade', texto: 'Diárias, escalas por turno ou contratos de longo prazo, do tamanho da sua demanda.' },
  ],
  contatos: [
    { setor: 'Presidência', nome: 'José Carlos', descricao: 'Coordenação estratégica, relações institucionais e acordos coletivos.', telefone: '(33) 98434-7001', whatsapp: '5533984347001' },
    { setor: 'Setor contábil — Lucra Contábil', nome: 'Cristina', descricao: 'Faturamento B2B, certidões negativas, guias de recolhimento e auditoria fiscal.', telefone: '(33) 9944-8666', whatsapp: '553399448666' },
    { setor: 'Sede administrativa', nome: 'Sede Geral', descricao: 'Juiz de Fora — MG. Atendimento presencial sob agendamento prévio.', telefone: '(32) 3211-4427', whatsapp: '553232114427' },
  ],
  consultor: { setor: 'Consultor comercial', nome: 'Flávio Frire', descricao: 'Orçamentos B2B, contratos e propostas.', telefone: '(32) 99883-3803', whatsapp: '5532998833803' },
  vagas: {
    titulo: 'Trabalhe com o SINTRAJF',
    texto: 'Profissional de logística em Juiz de Fora? Cadastre-se pra entrar na escala do sindicato.',
    beneficios: [
      'Trabalho avulso regulamentado pela Lei 12.023/2009',
      'EPIs e equipamentos de segurança inclusos',
      'Cursos de qualificação gratuitos',
      'Turnos flexíveis: diurno, noturno e fins de semana',
    ],
    funcoes: ['Ajudante de carga/descarga', 'Operador de empilhadeira (habilitado)', 'Conferente / auxiliar de estoque', 'Supervisor de operações'],
  },
  faq: [
    { p: 'Como o SINTRAJF garante a segurança jurídica?', r: 'A operação segue a Lei 12.023/2009 e as normas trabalhistas, com certidões de regularidade em dia.' },
    { p: 'As equipes já vêm treinadas?', r: 'Sim. Em segurança operacional, uso de EPIs e com NR11/NR12 ativas quando a função exige.' },
    { p: 'Como funciona o valor?', r: 'Depende da complexidade, do número de trabalhadores, da escala e do tempo de contrato. Trabalhamos com diárias e planos de longo prazo.' },
    { p: 'Atendem fora de Juiz de Fora?', r: 'Sim. A sede é em Juiz de Fora, mas atendemos os polos industriais da região.' },
  ],
  whatsapp: '5532998833803',
  ano: new Date().getFullYear(),
}
