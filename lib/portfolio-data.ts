export type Destaque = {
  icon: string
  value: string
}

export type CaseOption = {
  title: string
  description: string
  status: "escolhida" | "descartada"
  note: string
}

export type CaseDecision = {
  title: string
  oQue: string
  porque: string
}

export type CaseRisk = {
  tipo: string
  texto: string
}

export type CaseMetric = {
  value: string
  label: string
  hipotetica?: boolean
}

export type CaseImage = {
  src: string
  alt: string
  caption?: string
}

export type CaseDetail = {
  heroKicker: string
  heroHeadline: string
  heroWidget?: "amount" | "search" | "chat"
  resumoProjeto: string[]
  destaques: Destaque[]
  contexto: string[]
  conflito: { sintomas: string[]; central: string }
  objetivo: string
  opcoes: CaseOption[]
  solucao: { intro: string; nucleos: string[] }
  processo: { metodologia: string; decisoes: CaseDecision[]; imagens?: CaseImage[] }
  riscos: CaseRisk[]
  tradeoffs: string[]
  metricas: CaseMetric[]
  aprendizados: { proximoPasso: string; principal: string }
}

export type CaseStudy = {
  id: string
  category: string
  title: string
  bullets: string[]
  image: string
  imageAlt: string
  accent: string
  cardBg: string
  detail: CaseDetail
}

export const caseSections: { id: string; label: string }[] = [
  { id: "contexto", label: "Contexto" },
  { id: "conflito", label: "Conflito" },
  { id: "objetivo", label: "Objetivo" },
  { id: "possibilidades", label: "Possibilidades de soluções" },
  { id: "solucao", label: "Solução" },
  { id: "processo", label: "Processo" },
  { id: "riscos", label: "Riscos" },
  { id: "tradeoffs", label: "Trade-offs" },
  { id: "metricas", label: "Métricas e Resultados" },
  { id: "aprendizados", label: "Aprendizados" },
]

export const cases: CaseStudy[] = [
  {
    id: "clari-cachos",
    category: "MOBILE / B2B",
    title: "SISTEMA DE GESTÃO PARA RECEPCIONISTAS DE SALÃO: PREÇOS, ESTOQUE E FLUXO DE CAIXA",
    bullets: [
      "App mobile offline-first para consulta de preços e registro de vendas",
      "Fechamento de caixa automático, substituindo a conferência manual",
      "Processo em Double Diamond, com alternativas de solução documentadas",
    ],
    image: "/case-mobile.png",
    imageAlt: "Mockup de app mobile do sistema Clari Cachos em tons neutros",
    accent: "var(--espresso)",
    cardBg: "var(--card-sand)",
    detail: {
      heroKicker: "Product Design B2B · Sistema para salão de cabelos cacheados",
      heroHeadline: "Facilitando o atendimento de clientes mesmo sem conexão.",
      resumoProjeto: [
        "App mobile B2B para consulta de preços, registro de vendas e fechamento de caixa diário",
        "Arquitetura offline-first, eliminando a dependência de um único computador",
        "Processo em Double Diamond, com alternativas de solução documentadas antes da escolha final",
        "Uso de AI Agents no Figma para acelerar a prototipagem de interação",
      ],
      destaques: [
        { icon: "route", value: "3 núcleos funcionais: preço, venda e fechamento de caixa" },
        { icon: "check-circle-2", value: "Confirmação de venda em duas camadas: salvo → sincronizado" },
        { icon: "gauge", value: "Cache local para consulta de preço mesmo offline" },
        { icon: "sparkles", value: "Prototipagem de interação acelerada com AI Agents no Figma" },
      ],
      contexto: [
        "A **Clari Cachos** é um salão de cabelos cacheados que operava sua rotina comercial e financeira de maneira manual e fragmentada, dependendo de **um único computador (com energia instável)** para consulta de preços e registro de vendas.",
      ],
      conflito: {
        sintomas: [
          "Quedas de energia durante o funcionamento do salão, mesmo com gerador, faziam o computador demorar a reiniciar;",
          "O atendimento era interrompido, aumentando o tempo de espera das clientes;",
          "A instabilidade colocava em risco o registro das vendas.",
        ],
        central:
          "Um único computador sustentava duas tarefas essenciais do salão: consultar preços e registrar vendas. Quando ele parava, o atendimento também era comprometido.",
      },
      objetivo:
        "Criar um app simples o suficiente para o dia a dia do salão, resistente à instabilidade de conexão ou hardware, priorizando a consulta de preços e o registro de vendas rápidos.",
      opcoes: [
        {
          title: "Reforçar o sistema existente",
          status: "descartada",
          description: "Trocar o computador e adicionar um backup manual formalizado em papel.",
          note: "Descartada: resolveria o sintoma, mas o negócio continuaria refém de um único ponto de falha.",
        },
        {
          title: "App web responsivo dependente de conexão constante",
          status: "descartada",
          description: "Mais simples de desenvolver, acessível de qualquer navegador.",
          note: "Descartada: replicaria o mesmo problema central — queda de energia ou conexão parava o atendimento.",
        },
        {
          title: "App mobile offline-first para as tarefas críticas",
          status: "escolhida",
          description:
            "Consulta de preço e registro de venda funcionam offline, sincronizando com o fechamento de caixa quando a conexão retorna.",
          note: "Escolhida por atacar a causa raiz — a dependência de conexão constante — e não apenas o sintoma.",
        },
      ],
      solucao: {
        intro:
          "Um app mobile com **três núcleos funcionais integrados**, desenhado para não competir com a agilidade do atendimento presencial.",
        nucleos: [
          "Consulta de preços — tabela de serviços e combos acessível em poucos toques, com preços disponíveis mesmo offline via cache local",
          "Registro de venda — fluxo simplificado para lançar o serviço no momento em que ele acontece, com confirmação em duas camadas (salvo localmente → sincronizado)",
          "Fechamento de caixa diário — consolidação automática das vendas do dia, substituindo a conferência manual por uma visão clara do faturamento",
        ],
      },
      processo: {
        metodologia:
          "Double Diamond como estrutura geral: divergência para entender o problema (imersão no contexto do salão) → convergência nas três frentes prioritárias → divergência em alternativas de fluxo → convergência na solução final prototipada em Figma, com uso de AI Agents para acelerar testes de comportamento de interação.",
        decisoes: [
          {
            title: "Consulta de preço resiliente à instabilidade de conexão",
            oQue: "Em caso de queda, a tela entra em estado offline com indicador visual discreto, mas os preços continuam acessíveis via cache local.",
            porque: "Reduz a insegurança da equipe ao informar valores mesmo durante falhas.",
          },
          {
            title: "Confirmação de venda em duas camadas",
            oQue: "O botão muda de 'Salvando...' para 'Salvo', com ícone de check; um segundo indicador confirma a sincronização com o fechamento de caixa.",
            porque: "Reduz a dúvida da equipe sobre perda de informação — problema recorrente no sistema anterior.",
          },
          {
            title: "Preço total sempre visível durante a jornada de venda",
            oQue: "O resumo do pagamento fica fixo na parte inferior da tela, seguindo o padrão familiar de 'ver sacola' de e-commerce — só aparece após o primeiro produto adicionado.",
            porque: "Evita exibir 'R$ 0,00' sem contexto e mantém a equipe orientada durante o atendimento.",
          },
        ],
      },
      riscos: [
        { tipo: "Técnico", texto: "Dados desatualizados em cache: se um preço mudar enquanto o app está offline, a equipe pode informar um valor incorreto até a próxima sincronização." },
        { tipo: "Técnico", texto: "Falha de sincronização silenciosa: uma venda registrada offline que não sincroniza corretamente pode gerar divergência no fechamento de caixa sem que ninguém perceba." },
        { tipo: "Adoção", texto: "Curva de adoção da equipe: usuárias sem familiaridade com apps podem preferir voltar ao papel em momentos de pressão, especialmente nas primeiras semanas." },
      ],
      tradeoffs: [
        "Optei por autenticação e configurações minimalistas, abrindo mão de personalização por perfil de usuário em troca de menor fricção no uso diário.",
        "O funcionamento offline-first resolve o conflito central, mas aumenta a complexidade técnica e exige lógica extra de sincronização e resolução de conflitos de dados.",
        "Foquei nas três frentes prioritárias (preço, venda, fechamento), deixando de fora — propositalmente — gestão de estoque e agenda de horários, para não diluir a solução do problema real.",
      ],
      metricas: [
        { value: "Redução", label: "no tempo de consulta de preço durante o atendimento", hipotetica: true },
        { value: "Zero", label: "vendas registradas via papel ou anotação paralela", hipotetica: true },
        { value: "Redução", label: "no tempo de fechamento de caixa diário", hipotetica: true },
        { value: "Redução", label: "na divergência entre vendas registradas e caixa conferido", hipotetica: true },
      ],
      aprendizados: {
        proximoPasso:
          "Validar essas hipóteses com testes de usabilidade reais junto à equipe do salão, além de medir as métricas propostas após um período de uso prático: atualmente elas são projeções baseadas na vivência de campo, não dados coletados.",
        principal:
          "Em ferramentas operacionais para pequenos negócios, a resiliência a falhas (conexão, hardware) pode ser um requisito de design tão importante quanto a usabilidade da interface, portanto a melhor tela do mundo não ajuda se ela trava no momento exato em que a cliente está esperando um preço.",
      },
    },
  },
  {
    id: "agente-ia-salao-cachos",
    category: "AI / UX AGÊNTICA · B2B",
    title: "FACILITANDO O AGENDAMENTO DE SERVIÇOS DO SALÃO",
    bullets: [
      "Agente de agendamento que exibe preço e horários disponíveis em tempo real",
      "Painel de agenda compartilhado entre a dona do salão e a recepcionista",
      "Desenhado a partir de journey maps e service blueprint da operação real",
    ],
    image: "/case-research.png",
    imageAlt: "Fluxo de conversa do agente de IA para agendamento no Salão Cachos",
    accent: "var(--espresso)",
    cardBg: "var(--card-pearl)",
    detail: {
      heroKicker: "UX Agêntica · Agendamento inteligente",
      heroHeadline: "Informação certa, pra pessoa certa, na hora de agendar",
      heroWidget: "chat",
      resumoProjeto: [
        "Mapeamento de duas jornadas de cliente (WhatsApp e presencial)",
        "Service blueprint da operação de venda presencial",
        "Redução deliberada de escopo: de um agente multifuncional para dois focos prioritários",
        "Painel de agenda compartilhado entre dona e recepcionista",
      ],
      destaques: [
        { icon: "clock", value: "Escopo reduzido de 4 funções para 2 focos prioritários" },
        { icon: "message-circle", value: "Preço exibido no momento da escolha do serviço" },
        { icon: "calendar", value: "Painel de agenda compartilhado entre dona e recepcionista" },
        { icon: "flag", value: "Projeto em fase de conceito — métricas de impacto projetadas, não medidas" },
      ],
      contexto: [
        "O atendimento do **Salão Cachos** acontecia por dois canais desconectados: WhatsApp, para agendamento de horários, e presencial, para cobrança de procedimentos e venda de produtos.",
        "Para investigar como essa operação funciona na prática, mapeei duas jornadas de cliente (agendamento via WhatsApp e atendimento presencial de compra de produto) e um **service blueprint** da operação de venda presencial, revelando o que acontece nos bastidores enquanto a recepcionista atende.",
      ],
      conflito: {
        sintomas: [
          "A cliente decide agendar sem saber o preço do serviço, gerando hesitação ou abandono da conversa no meio do processo",
          "A verificação de horário disponível é manual — recepcionista confere a agenda por fora, criando risco de conflito de horário (dois agendamentos no mesmo slot)",
          "A dona do salão não tem uma visão consolidada da agenda; depende de perguntar ou revisar o histórico de conversas pra saber o que está marcado",
        ],
        central:
          "A informação que deveria estar disponível no momento certo — preço pra quem agenda, disponibilidade pra quem confirma, visão geral pra quem administra — está fragmentada entre pessoas e canais, forçando checagem manual em cada ponta.",
      },
      objetivo:
        "Garantir que a cliente veja o preço do serviço no momento da escolha e só receba horários realmente disponíveis, e que a dona do salão tenha uma visão consolidada e confiável da agenda, sem precisar checar manualmente cada conversa.",
      opcoes: [
        {
          title: "Tabela de preços fixa para a recepcionista",
          status: "descartada",
          description: "Manter o agendamento manual, mas criar uma tabela de preços fixa para a recepcionista consultar mais rápido.",
          note: "Descartada porque não resolve a falta de visibilidade da dona sobre a agenda, só acelera uma etapa isolada.",
        },
        {
          title: "Painel de agenda separado, sem integração",
          status: "descartada",
          description: "Um painel de agenda para a dona, alimentado manualmente, sem conexão direta com o canal de agendamento da cliente.",
          note: "Descartada porque recria a fragmentação entre canais que é o próprio conflito central do case.",
        },
        {
          title: "Agente de agendamento com painel integrado",
          status: "escolhida",
          description: "Chatbot de agendamento com preço e disponibilidade em tempo real, alimentando diretamente o painel de agenda da dona e da recepcionista.",
          note: "Escolhida por resolver as duas pontas (cliente e dona/recepcionista) a partir de uma única fonte de dado, sem etapa manual de repasse.",
        },
      ],
      solucao: {
        intro:
          "Um agente de agendamento que exibe preço e disponibilidade no momento certo da conversa, e que alimenta automaticamente um painel de agenda compartilhado — eliminando a etapa manual de \"avisar\" o agendamento pra dentro do salão.",
        nucleos: [
          "Exibição do preço do serviço no exato momento em que a cliente o seleciona, sem precisar perguntar",
          "Verificação de disponibilidade em tempo real, mostrando apenas horários livres e eliminando conflito de agenda",
          "Painel de agenda consolidada para a dona do salão e para a recepcionista, refletindo automaticamente os agendamentos feitos pelo chatbot",
        ],
      },
      processo: {
        metodologia:
          "Pesquisa → Jornada do Usuário → Service Blueprint → Identificação de problemas → Ideação → Wireframe → Protótipo → Teste, usando as duas jornadas e o blueprint como base de evidência para desenhar o fluxo do agente.",
        decisoes: [
          {
            title: "Uso do Service Blueprint antes da ideação",
            oQue: "Mapeei as camadas frontstage/backstage/sistemas antes de partir para wireframe.",
            porque: "Evitou o risco de propor uma solução só de interface para um problema que era, na raiz, de processo.",
          },
          {
            title: "Corte de escopo do chatbot",
            oQue: "O fluxo inicial cobria catálogo, pedido, pagamento e atendimento humano; reduzi para agendamento e visão de agenda.",
            porque: "O escopo amplo diluía o foco e inflava a complexidade sem evidência de que resolvia o conflito central identificado no blueprint.",
          },
          {
            title: "Preço exibido no momento da seleção, não como etapa separada",
            oQue: "O valor do serviço aparece assim que a cliente o escolhe, sem precisar perguntar.",
            porque: "Evita o padrão observado na jornada de compra (busca de preço desacoplada da decisão), aplicando o mesmo princípio ao agendamento antes mesmo de ele apresentar o problema.",
          },
          {
            title: "Painel de agenda como extensão do chatbot, não sistema à parte",
            oQue: "Dona e recepcionista veem a mesma fonte de dado que a cliente gerou ao agendar.",
            porque: "Elimina a etapa manual de avisar o agendamento pra dentro do salão, que era um dos sintomas mapeados no blueprint.",
          },
        ],
        imagens: [
          {
            src: "/case-agente-ia/blueprint-as-is.png",
            alt: "Service blueprint do agendamento via WhatsApp, processo atual e manual",
            caption: "Service Blueprint AS-IS — Agendamento manual (processo atual)",
          },
          {
            src: "/case-agente-ia/blueprint-to-be.png",
            alt: "Service blueprint do agendamento com o agente de IA, preço e disponibilidade automáticos",
            caption: "Service Blueprint TO-BE — Agendamento com agente de IA",
          },
        ],
      },
      riscos: [
        { tipo: "Técnico", texto: "Dependência de integração em tempo real entre o chatbot e o painel de agenda — se a sincronização falhar ou atrasar, o horário exibido à cliente pode ficar desatualizado." },
        { tipo: "Adoção", texto: "A dona do salão pode preferir manter o controle manual da agenda por hábito, mesmo com o painel disponível, se não houver confiança inicial no dado automatizado." },
        { tipo: "Negócio", texto: "Se o preço exibido automaticamente não for atualizado junto com mudanças reais de tabela (promoções, reajustes), o chatbot pode gerar expectativa incorreta na cliente." },
      ],
      tradeoffs: [
        "Escolhi focar só em agendamento e agenda em vez de manter o escopo multifuncional original, abrindo mão de cobrir catálogo e pagamento em troca de profundidade e coerência nos dois pontos que realmente resolvem o conflito central.",
        "Escolhi um painel único compartilhado entre dona e recepcionista em vez de visões separadas por papel, abrindo mão de personalização por função em troca de uma fonte única de verdade, mais simples de manter.",
      ],
      metricas: [
        { value: "0", label: "conflitos de horário esperados, com checagem de disponibilidade em tempo real", hipotetica: true },
        { value: "100%", label: "dos agendamentos exibindo preço no momento da escolha do serviço", hipotetica: true },
        { value: "1", label: "fonte única de dado entre chatbot e painel de agenda (dona e recepcionista)", hipotetica: true },
      ],
      aprendizados: {
        proximoPasso:
          "Validar o Service Blueprint e o fluxo reduzido diretamente com a dona do salão e a recepcionista, confirmando se o corte de escopo realmente reflete a prioridade delas ou se algum ponto descartado (ex: pagamento) era mais crítico do que a observação externa sugeriu.",
        principal:
          "Reduzir escopo é uma decisão de design, não uma renúncia — um fluxo que tenta resolver tudo geralmente resolve mal os pontos que realmente importam, e nomear com clareza o que fica de fora é tão relevante quanto nomear o que fica dentro.",
      },
    },
  },
  {
    id: "copiloto-ia",
    category: "INTELIGÊNCIA ARTIFICIAL",
    title: "Copiloto de IA para times de vendas",
    bullets: [
      "Design de interface conversacional e estados de confiança",
      "Adoção de 71% entre os vendedores em 6 semanas",
      "Economia média de 5h por semana por usuário",
    ],
    image: "/case-ai.png",
    imageAlt: "Mockup de dashboard web com interface de chat de IA",
    accent: "var(--espresso)",
    cardBg: "var(--card-sand)",
    detail: {
      heroKicker: "Inteligência artificial · Copiloto de vendas",
      heroHeadline: "Um copiloto que devolveu 5 horas por semana a cada vendedor.",
      heroWidget: "chat",
      resumoProjeto: [
        "Interface conversacional para consultar o CRM em linguagem natural",
        "Design de estados de confiança e tratamento da incerteza da IA",
        "Sugestões de próximo passo dentro do fluxo do vendedor",
        "Sistema de feedback para refinar as respostas ao longo do tempo",
      ],
      destaques: [
        { icon: "clock", value: "5h economizadas por semana / usuário" },
        { icon: "users", value: "71% de adoção em 6 semanas" },
        { icon: "sparkles", value: "82% das respostas avaliadas como úteis" },
        { icon: "target", value: "+19% em taxa de follow-up" },
      ],
      contexto: [
        "A **Cadence** vende software B2B e sua força de vendas gastava horas garimpando informação espalhada entre CRM, e-mails e planilhas antes de cada contato.",
        "A empresa queria usar IA para acelerar isso, mas o desafio de design não era o modelo — era **a confiança**: um vendedor não repassa ao cliente uma informação que ele não tem certeza se está correta.",
      ],
      conflito: {
        sintomas: [
          "Vendedores não confiavam em respostas sem saber a origem do dado",
          "Respostas longas demais atrapalhavam durante uma ligação ao vivo",
          "Sem feedback, a IA não melhorava e a adoção caía após a novidade inicial",
        ],
        central:
          "Uma IA que responde tudo com a mesma certeza é inútil para vendas — o vendedor precisa saber quando pode confiar e de onde veio a informação.",
      },
      objetivo:
        "Projetar uma experiência de copiloto que o vendedor use de fato no dia a dia, comunicando a confiança da IA e cabendo no ritmo de uma conversa de vendas.",
      opcoes: [
        {
          title: "Copiloto contextual no CRM",
          status: "escolhida",
          description: "Um painel lateral que entende o registro aberto e responde sobre ele.",
          note: "Escolhida por viver dentro do fluxo de trabalho, sem troca de contexto.",
        },
        {
          title: "Chatbot em janela separada",
          status: "descartada",
          description: "Um chat autônomo, desacoplado do CRM.",
          note: "Descartada: exigia copiar e colar contexto e quebrava o fluxo durante as ligações.",
        },
        {
          title: "Follow-ups automáticos por e-mail",
          status: "descartada",
          description: "A IA redigiria e enviaria os follow-ups sozinha.",
          note: "Descartada: risco alto de erro sem revisão humana e baixa sensação de controle.",
        },
      ],
      solucao: {
        intro:
          "Um copiloto que vive ao lado do registro do CRM e sempre mostra **de onde veio cada resposta**, com sinais visuais de quão confiante ele está.",
        nucleos: [
          "Citação de fonte em toda resposta: qual campo, e-mail ou documento",
          "Indicador de confiança — alta, média ou 'preciso confirmar'",
          "Respostas curtas por padrão, com opção de expandir",
          "Sugestões de próximo passo acionáveis com um toque",
        ],
      },
      processo: {
        metodologia:
          "Co-design com 6 vendedores, testes de conceito com protótipos de fidelidade crescente e um piloto de 6 semanas com métricas de adoção e feedback qualitativo.",
        decisoes: [
          {
            title: "Mostrar a fonte sempre",
            oQue: "Toda resposta cita o dado de origem.",
            porque: "Sem rastreabilidade, o vendedor simplesmente não usava a resposta.",
          },
          {
            title: "Assumir a incerteza de forma explícita",
            oQue: "Quando a confiança é baixa, a IA diz 'preciso confirmar' em vez de inventar.",
            porque: "Uma resposta errada com tom seguro destrói a confiança de forma permanente.",
          },
        ],
      },
      riscos: [
        { tipo: "Técnico", texto: "Alucinações do modelo poderiam gerar informação incorreta em contexto sensível de vendas." },
        { tipo: "Adoção", texto: "Respostas lentas ou irrelevantes fariam o vendedor voltar ao método manual." },
        { tipo: "Negócio", texto: "Erros repassados a clientes poderiam prejudicar negociações reais." },
      ],
      tradeoffs: [
        "Escolhi respostas curtas com fonte em vez de respostas completas e ricas, abrindo mão de profundidade em troca de velocidade e confiança durante a ligação.",
        "Priorizei a transparência da incerteza em vez de sempre dar uma resposta, abrindo mão da sensação de onipotência da IA em troca de credibilidade.",
      ],
      metricas: [
        { value: "5h", label: "economizadas por semana / usuário" },
        { value: "71%", label: "adoção em 6 semanas" },
        { value: "82%", label: "respostas avaliadas como úteis" },
        { value: "+19%", label: "taxa de follow-up", hipotetica: true },
      ],
      aprendizados: {
        proximoPasso:
          "Fechar o loop de feedback para que as avaliações dos vendedores refinem automaticamente o ranqueamento das fontes.",
        principal:
          "Em produtos de IA, o design de confiança importa mais que o design da resposta. Comunicar incerteza bem é o que faz a ferramenta ser usada.",
      },
    },
  },
]

export function getCaseById(id: string): CaseStudy | undefined {
  return cases.find((c) => c.id === id)
}

export function getNextCase(id: string): CaseStudy {
  const index = cases.findIndex((c) => c.id === id)
  return cases[(index + 1) % cases.length]
}

export type TimelineItem = {
  period: string
  role: string
  company: string
  description: string
}

export const timeline: TimelineItem[] = [
  {
    period: "2026",
    role: "Product Designer",
    company: "Remoto · Brasil",
    description:
      "Product Design end-to-end para produtos B2B e institucionais, do discovery ao protótipo interativo, com uso de IA para acelerar exploração de soluções.",
  },
  {
    period: "2025",
    role: "Recepcionista",
    company: "Greenlife Academia 24h",
    description:
      "Atendimento ao público, cadastro de clientes, organização de agendas e administração da unidade.",
  },
  {
    period: "2019 — 2022",
    role: "Analista de Sistema Júnior",
    company: "CCN Certificadora",
    description:
      "Desenvolvimento de funcionalidades para e-commerce e sistema ERP (Sankhya-OM) com Ruby on Rails em ambiente Linux.",
  },
  {
    period: "2023",
    role: "Bolsista de Inovação Tecnológica",
    company: "M. Dias Branco",
    description:
      "Pesquisas, prototipação e interfaces para solução de alertas de segurança em chão de fábrica.",
  },
  {
    period: "2022 — 2023 ",
    role: "Estágio de Desenvolvimento de Software",
    company: "Boavista Tecnologia",
    description:
      "Desenvolvimento de aplicação web com Java, Spring Boot, PostgreSQL e AngularTS 10",
  },
]
