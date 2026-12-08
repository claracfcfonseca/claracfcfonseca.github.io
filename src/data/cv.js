// All portfolio content lives here — edit this file to update the site.

export const profile = {
  name: 'Clara Fonseca',
  roles: ['UX Design', 'Product Design', 'Legal Design'],
  location: 'Mogi das Cruzes – SP',
  photo: `${import.meta.env.BASE_URL}clara.jpg`,
  email: 'claracfcfonseca@gmail.com',
  // Shown only when showPhone is true (the site is public).
  phone: '(31) 99835-1208',
  phoneHref: 'tel:+5531998351208',
  showPhone: false,
  linkedin: 'https://www.linkedin.com/in/claracfcfonseca',
  headline: 'Design que simplifica o complexo.',
  intro:
    'Estudante de Design de Produto pela FMU, com experiência em Legal Design e UX Writing. Busco uma oportunidade de estágio em UX/Product Design.',
}

export const about = [
  'Estudante de Design de Produto pela FMU, com formação complementar em UX Design e experiência profissional em Legal Design e UX Writing. Minha trajetória no Direito contribuiu para o desenvolvimento de habilidades em pensamento analítico, resolução de problemas, compreensão de necessidades e simplificação de informações complexas.',
  'Busco uma oportunidade de estágio em UX/Product Design para aplicar e desenvolver meus conhecimentos na criação de experiências digitais intuitivas, acessíveis e centradas nas pessoas.',
]

// Placeholder projects — replace with real case studies.
export const projects = [
  {
    title: 'Projeto em breve',
    tag: 'UX Design',
    description:
      'Estudo de caso em desenvolvimento: pesquisa, definição do problema, ideação e testes de usabilidade.',
    placeholder: true,
  },
  {
    title: 'Projeto em breve',
    tag: 'Legal Design',
    description:
      'Redesenho de um documento jurídico com Visual Law e UX Writing para torná-lo claro e acessível.',
    placeholder: true,
  },
  {
    title: 'Projeto em breve',
    tag: 'Product Design',
    description:
      'Projeto acadêmico do curso de Design de Produto na FMU, do briefing ao protótipo.',
    placeholder: true,
  },
]

export const experience = [
  {
    role: 'Advogada Contratualista e Legal Designer',
    org: 'Autônoma',
    period: '2024 – Atual',
    bullets: [
      'Condução de entrevistas com clientes para compreender necessidades, expectativas, dificuldades e objetivos.',
      'Elaboração de briefings para levantamento de requisitos e definição de soluções personalizadas.',
      'Coleta e análise de feedbacks para identificação de oportunidades de melhoria e aprimoramento das entregas.',
      'Aplicação de princípios de Legal Design e UX Writing para simplificação de informações complexas e melhoria da experiência de leitura.',
      'Estruturação e hierarquização de conteúdos, considerando clareza, acessibilidade e compreensão das informações.',
    ],
  },
]

export const education = [
  {
    school: 'FMU',
    course: 'Design de Produto',
    period: 'Em andamento · previsão 11/2028',
    current: true,
  },
  { school: 'CEDIN', course: 'Pós-graduação em Direito Contratual', period: '2024 – 2025' },
  { school: 'UNISC', course: 'Pós-graduação em Direito e Processo Tributário', period: '2022 – 2023' },
  { school: 'PUC Minas', course: 'Bacharelado em Direito', period: '2016 – 2020' },
]

export const courses = [
  { name: 'UX Design', org: 'Alura', status: 'cursando' },
  { name: 'Formação Completa em Legal Design e Visual Law', org: 'Gabriella Ibrahim' },
  { name: 'Curso de Legal Design e UX Writing', org: 'Bits Academy' },
  { name: 'Imersão em Contratos para Prestadores de Serviços', org: 'Gabriella Ibrahim' },
]

export const skills = [
  'Legal Design e UX Writing',
  'Design centrado no usuário',
  'Acessibilidade',
  'Design Thinking',
  'Organização da informação',
  'Hierarquia visual',
  'Comunicação visual',
  'Análise e resolução de problemas',
  'Pesquisa e análise documental',
  'Comunicação e colaboração',
]
