// Conteúdo da vitrine. Todos os dados são fictícios (projeto de portfólio).

export const PROFISSIONAL = {
  nome: 'Dra. Helena Prado',
  cargo: 'Biomédica esteta',
  registro: 'CRBM-SP 00000 · registro fictício',
  bio: 'Há doze anos atende peles sensíveis e rotinas corridas. Prefere poucos passos bem feitos a protocolos longos, e explica cada um deles antes de começar.',
  citacao:
    'Cuidar da pele não precisa ser complicado. Precisa fazer sentido para quem você é hoje.'
};

export const AVALIACAO = {
  id: 'avaliacao',
  nome: 'Avaliação Estética Individual',
  duracao: 40,
  preco: 'R$ 180',
  precoNota: 'abatidos do primeiro tratamento, se você seguir em até 30 dias',
  etapas: [
    {
      tempo: '0–10 min',
      titulo: 'Conversa',
      texto: 'Sua rotina, seu histórico de pele, o que incomoda e o que você espera. Sem pressa.'
    },
    {
      tempo: '10–25 min',
      titulo: 'Análise da pele',
      texto: 'Textura, oleosidade, sensibilidade e manchas, observadas com luz adequada e toque.'
    },
    {
      tempo: '25–40 min',
      titulo: 'Plano por escrito',
      texto: 'O que fazer, o que evitar e quanto custa. Você leva o plano para casa e decide com calma.'
    }
  ]
};

export const TRATAMENTOS = [
  {
    id: 'limpeza',
    nome: 'Limpeza Facial Botânica',
    duracao: 60,
    foco: 'Renovação e viço',
    descricao:
      'Higienização profunda com extração suave, ativos calmantes e máscara hidratante sob medida para devolver luminosidade sem agredir a barreira da pele.',
    indicacao: 'Todos os tipos de pele, inclusive sensíveis.',
    cuidados: 'Evite sol direto e ácidos nas 48 horas seguintes.'
  },
  {
    id: 'drenagem',
    nome: 'Drenagem & Escultura Manual',
    duracao: 75,
    foco: 'Leveza e contorno',
    descricao:
      'Manobras rítmicas e precisas que reduzem a retenção de líquidos, aliviam tensões musculares e definem o contorno corporal de forma natural.',
    indicacao: 'Inchaço, pós-viagem ou rotina de bem-estar.',
    cuidados: 'Não indicada em trombose, infecções ativas ou nos três primeiros meses de gestação.'
  },
  {
    id: 'firmeza',
    nome: 'Revitalização & Firmeza Facial',
    duracao: 50,
    foco: 'Firmeza e textura',
    descricao:
      'Radiofrequência em temperatura confortável combinada a séruns de alta concentração para estimular colágeno e suavizar linhas finas.',
    indicacao: 'Peles que buscam firmeza progressiva, em sessões espaçadas.',
    cuidados:
      'Não indicada para gestantes, pessoas com marcapasso ou implantes metálicos na região tratada.'
  }
];

export const TODOS_OS_SERVICOS = [AVALIACAO, ...TRATAMENTOS];

export const DEPOIMENTOS = [
  {
    texto:
      'Cheguei procurando um procedimento rápido e saí com um plano que realmente respeitou minha pele. O ambiente é silencioso e nada apressado.',
    autora: 'Camila F.',
    detalhe: 'Pinheiros · Avaliação e Limpeza'
  },
  {
    texto:
      'A drenagem mudou minha disposição na semana. Não tem aquela sensação de clínica fria; cada detalhe parece pensado com calma.',
    autora: 'Renata V.',
    detalhe: 'Vila Madalena · Drenagem'
  },
  {
    texto:
      'O que mais me ganhou foi a honestidade na avaliação. Indicaram só o que fazia sentido para o meu momento, sem empurrar pacotes.',
    autora: 'Mariana L.',
    detalhe: 'Jardins · Avaliação'
  }
];

export const DUVIDAS = [
  {
    pergunta: 'Quanto custa a primeira avaliação?',
    resposta:
      'R$ 180. Se você seguir com algum tratamento em até 30 dias, o valor é abatido. Você não precisa fechar nada no dia.'
  },
  {
    pergunta: 'Os procedimentos doem ou deixam marcas?',
    resposta:
      'Os protocolos são confortáveis. A radiofrequência aquece a pele de forma gradual e a extração é suave. Na maioria dos casos, você volta à rotina no mesmo dia.'
  },
  {
    pergunta: 'Tenho pele sensível ou estou grávida. Posso fazer?',
    resposta:
      'Conte isso na avaliação. Alguns tratamentos têm contraindicações (listadas em cada um acima) e ajustamos ativos e técnicas ao seu caso.'
  },
  {
    pergunta: 'E se eu precisar remarcar?',
    resposta:
      'Avise com até 24 horas de antecedência pelo WhatsApp e remarcamos sem custo.'
  },
  {
    pergunta: 'Este agendamento é real?',
    resposta:
      'Não. Este site é uma vitrine de portfólio: ao escolher um horário, você vê a simulação do fluxo, sem envio de dados e sem reserva criada.'
  }
];

export const CONTATO = {
  endereco: 'Rua fictícia dos Jardins, 240',
  bairro: 'Jardins, São Paulo',
  whatsapp: '(11) 90000-0000',
  horarios: [
    ['Segunda a sexta', '09h às 19h'],
    ['Sábado', '09h às 14h'],
    ['Domingo', 'fechado']
  ]
};
