export const currentUser = {
  nome: 'Felipe Fróes Pereira',
  matricula: '566',
  curso: 'Engenharia de Software',
  cursoSigla: 'GES',
  periodo: 4,
  campus: 'Santa Rita do Sapucaí',
  email: 'felipe.froes@ges.inatel.br',
  cr: 8.8,
  curriculoSalvo: {
    nomeArquivo: 'Curriculo_FelipeFroes_2026.pdf',
    atualizadoEm: 'há 3 dias',
    tamanho: '245 KB',
    habilidades: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Git', 'IHC']
  }
};

export const initialJobs = [
  {
    id: 'vaga-01',
    titulo: 'Estágio Dev Front-end',
    empresa: 'Centro de Competência Inatel (ICC)',
    tipoConvenio: 'Inatel Selo ✓',
    seloTipo: 'inatel',
    convenioAtivo: true,
    local: 'Santa Rita do Sapucaí • Campus Inatel',
    modalidade: 'Estágio',
    regime: 'Híbrido (2x presencial)',
    cursoAlvo: 'GES',
    bolsa: 1800.00,
    cargaHoraria: '30h semanais • 6h diárias flexíveis',
    beneficios: [
      'Bolsa-Auxílio de R$ 1.800,00',
      'Vale Transporte integral',
      'Seguro de Acidentes Pessoais em Grupo',
      'Horário flexível compatível com as aulas do Inatel',
      'Ambiente com mentoria de mestres e doutores do ICC'
    ],
    requisitos: [
      'Estar cursando Engenharia de Software ou Telecomunicações a partir do 3º período',
      'Conhecimentos sólidos em HTML5 semântico, CSS3 e JavaScript (ES6+)',
      'Experiência básica com versionamento em Git / GitHub',
      'Noções fundamentais de IHC (Interação Humano-Computador), usabilidade e design responsivo',
      'Boa comunicação interpessoal e vontade de aprender React e TypeScript'
    ],
    sobreEmpresa: 'O Centro de Competência Inatel (ICC) é uma unidade de P&D de classe mundial instalada dentro do campus. Atua no desenvolvimento de soluções de software e conectividade de alta complexidade para multinacionais e órgãos governamentais.',
    dataPublicacao: 'Hoje',
    vagasDisponiveis: 2
  },
  {
    id: 'vaga-02',
    titulo: 'Estágio QA & Software Test',
    empresa: 'Empresa Parceira Conveniada',
    tipoConvenio: 'Parceira ✓',
    seloTipo: 'parceira',
    convenioAtivo: true,
    local: 'Remoto (Atuação Nacional)',
    modalidade: 'Estágio',
    regime: '100% Remoto',
    cursoAlvo: 'GES',
    bolsa: 2000.00,
    cargaHoraria: '30h semanais • 6h diárias',
    beneficios: [
      'Bolsa-Auxílio de R$ 2.000,00',
      'Auxílio Home Office mensal',
      'Seguro de Vida e Gympass',
      'Programa estruturado de capacitação em automação'
    ],
    requisitos: [
      'Cursando Engenharia de Software, Computação ou Sistemas',
      'Noções de ciclo de testes (unitários, integração e regressão)',
      'Familiaridade com ferramentas de API como Postman ou Insomnia',
      'Diferencial: noções de automação com Cypress ou Playwright'
    ],
    sobreEmpresa: 'Empresa conveniada ao Núcleo de Estágios e Serviços Profissionais (NESP/Inatel), especializada em plataformas cloud corporativas com clientes em toda a América Latina.',
    dataPublicacao: 'Há 2 dias',
    vagasDisponiveis: 1
  },
  {
    id: 'vaga-03',
    titulo: 'Estágio em Desenvolvimento Full-Stack',
    empresa: 'Inatel Smart Campus Labs',
    tipoConvenio: 'Inatel Selo ✓',
    seloTipo: 'inatel',
    convenioAtivo: true,
    local: 'Santa Rita do Sapucaí • Prédio 5',
    modalidade: 'Estágio',
    regime: 'Presencial',
    cursoAlvo: 'GES',
    bolsa: 1950.00,
    cargaHoraria: '30h semanais',
    beneficios: [
      'Bolsa-Auxílio de R$ 1.950,00',
      'Seguro de Vida Inatel',
      'Acesso livre a laboratórios avançados e equipamentos de IoT',
      'Possibilidade de aproveitamento como horas complementares'
    ],
    requisitos: [
      'Cursando GES a partir do 4º período',
      'Conhecimento em React, Node.js e bancos de dados SQL',
      'Interesse por desenvolvimento de APIs RESTful e websockets'
    ],
    sobreEmpresa: 'Laboratório dedicado a soluções inteligentes para o campus do Inatel, integrando sensores, portais acadêmicos e microsserviços.',
    dataPublicacao: 'Há 3 dias',
    vagasDisponiveis: 3
  },
  {
    id: 'vaga-04',
    titulo: 'Estágio em Redes e Sistemas Embarcados',
    empresa: 'Ericsson Inatel Innovation Hub',
    tipoConvenio: 'Parceira ✓',
    seloTipo: 'parceira',
    convenioAtivo: true,
    local: 'Santa Rita do Sapucaí • Edifício Central',
    modalidade: 'Estágio',
    regime: 'Híbrido',
    cursoAlvo: 'GEC',
    bolsa: 2200.00,
    cargaHoraria: '30h semanais',
    beneficios: [
      'Bolsa-Auxílio de R$ 2.200,00',
      'Vale Refeição e Vale Transporte',
      'Treinamento em tecnologias 5G e Open RAN'
    ],
    requisitos: [
      'Cursando Engenharia de Computação ou Telecomunicações',
      'Linguagem C/C++ ou Python',
      'Conceitos de redes TCP/IP e Linux embarcado'
    ],
    sobreEmpresa: 'Parceria de inovação entre a Ericsson e o Inatel desenvolvendo tecnologia de telecomunicações de ponta.',
    dataPublicacao: 'Há 5 dias',
    vagasDisponiveis: 2
  }
];

export const initialApplications = [
  {
    id: 'cand-01',
    vagaId: 'vaga-01',
    tituloVaga: 'Estágio Dev Front-end',
    empresa: 'Centro de Competência Inatel (ICC)',
    tipoConvenio: 'Inatel Selo ✓',
    dataEnvio: 'Hoje às 10:15',
    curriculoEnviado: 'Curriculo_FelipeFroes_2026.pdf',
    matriculaVinculada: '566',
    statusTag: 'EM ANÁLISE',
    statusIndex: 1, // 0: Enviado, 1: Em Análise, 2: Entrevista, 3: Resultado
    etapaDescricao: 'Seu currículo foi recebido pelo setor de RH do ICC e está sob avaliação da equipe técnica.',
    concluida: false
  },
  {
    id: 'cand-02',
    vagaId: 'vaga-02',
    tituloVaga: 'Estágio QA & Software Test',
    empresa: 'Empresa Parceira Conveniada',
    tipoConvenio: 'Parceira ✓',
    dataEnvio: 'Enviado há 5 dias',
    curriculoEnviado: 'Curriculo_FelipeFroes_2026.pdf',
    matriculaVinculada: '566',
    statusTag: 'CV ENVIADO',
    statusIndex: 0,
    etapaDescricao: 'Candidatura registrada no NESP. Aguardando triagem inicial da empresa conveniada.',
    concluida: false
  },
  {
    id: 'cand-03',
    vagaId: 'vaga-05',
    tituloVaga: 'Iniciação Científica em Software',
    empresa: 'Laboratório WOCA Inatel',
    tipoConvenio: 'Inatel Selo ✓',
    dataEnvio: 'Finalizado em 15/10/2026',
    curriculoEnviado: 'Curriculo_FelipeFroes_2026.pdf',
    matriculaVinculada: '566',
    statusTag: 'APROVADO',
    statusIndex: 3,
    etapaDescricao: 'Processo concluído com êxito. Termo de estágio/IC assinado digitalmente.',
    concluida: true
  }
];
