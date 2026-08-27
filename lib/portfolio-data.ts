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
    title: "Organização de pedidos e agendamentos vindos do WhatsApp",
    bullets: [
      "Dashboard para facilitar a organização de pedidos e agendamentos na recepção.",
      "Dois fluxos mapeados: o atendimento da cliente pelo chat e a rotina da recepcionista no sistema.",
      "Telas prototipadas com apoio de IA, seguindo o design system definido para o projeto.",
    ],
    image: "/case-clari-cachos/mockups-recepcao.png",
    imageAlt: "Seis telas do dashboard de recepção do Clari Cachos em mockups de celular",
    accent: "var(--espresso)",
    cardBg: "var(--card-sand)",
    detail: {
      heroKicker: "B2B · Design System · Google Stitch",
      heroHeadline: "Organização de pedidos e agendamentos vindos do WhatsApp.",
      resumoProjeto: [
        "Sistema para organizar pedidos e agendamentos recebidos pelo WhatsApp",
        "Fluxo de atendimento automatizado inspirado em experiências de marcas como a Pague Menos pelo WhatsApp",
        "Foco na rotina da recepcionista e na organização dos atendimentos",
        "Prototipação das telas com apoio do Google Stitch, seguindo o Design System definida para o projeto",
      ],
      destaques: [
        { icon: "route", value: "Dois fluxos mapeados: atendimento no chat e operação da recepção" },
        { icon: "check-circle-2", value: "Fila única para organizar pedidos e agendamentos" },
        { icon: "sparkles", value: "Telas prototipadas com apoio do Google Stitch" },
        { icon: "flag", value: "Foco na rotina da recepcionista" },
      ],
      contexto: [
        "A **Clari Cachos** recebia pedidos de produtos e agendamentos pelo WhatsApp Business, com a recepcionista respondendo principalmente por meio de mensagens rápidas salvas no aplicativo.",
        "**Não havia um fluxo organizado para diferenciar pedidos de agendamentos.** A recepcionista precisava conduzir cada conversa manualmente, mensagem por mensagem, dificultando a organização dos atendimentos."
      ],
      conflito: {
        sintomas: [
          "Pedidos e agendamentos ficavam misturados no WhatsApp, sem uma forma clara de separar cada tipo de solicitação;",
          "A recepcionista precisava acompanhar manualmente o que já estava pronto, o que aguardava confirmação e o que precisava ser reagendado;",
          "Com muitas conversas ao mesmo tempo, mensagens importantes podiam se perder no meio do chat.",
        ],
        central:
          "A recepcionista precisava conciliar várias tarefas ao mesmo tempo: atender quem estava no salão, responder pedidos pelo WhatsApp, tirar dúvidas e ajudar as clientes a escolherem produtos.",
      },
      objetivo:
        "Criar uma interface que ajudasse a recepcionista a organizar pedidos e agendamentos recebidos pelo WhatsApp, permitindo acompanhar cada atendimento com clareza e agir rapidamente, mesmo enquanto atendia as clientes presencialmente.",
      opcoes: [
        {
          title: "Manter o atendimento apenas pelo WhatsApp",
          status: "descartada",
          description: "Continuar usando o WhatsApp como única ferramenta para atender clientes, receber pedidos e agendamentos.",
          note: "Descartada porque não resolve a sobrecarga da recepcionista nem facilita o acompanhamento dos atendimentos.",
        },
        {
          title: "Sistema de tickets separado do WhatsApp",
          status: "descartada",
          description: "Organiza os atendimentos, mas exige que a recepcionista registre manualmente cada solicitação no sistema.",
          note: "Descartada porque adicionaria uma tarefa à rotina da recepcionista, em vez de reduzir sua sobrecarga.",
        },
        {
          title: "Fluxo estruturado no WhatsApp + dashboard da recepção",
          status: "escolhida",
          description:
            "Inspirado em concorrentes como a Pague Menos: um bot conduz a cliente entre \"fazer pedido\" e \"agendar horário\" (com cadastro na primeira vez) e alimenta diretamente a fila da recepção, com status e ações para cada atendimento.",
          note: "Escolhida porque reduz o trabalho manual da recepcionista e facilita o acompanhamento dos atendimentos.",
        },
      ],
      solucao: {
        intro:
          "Uma interface mobile-first para a recepcionista, pensada para **facilitar o acompanhamento dos atendimentos** durante a rotina do salão.",
        nucleos: [
          "Fila de solicitações — cards de resumo (novos pedidos, agendamentos, aguardando ação) e uma lista vertical em que pedido e agendamento são visualmente distintos à primeira olhada, dentro do mesmo sistema visual",
          "Detalhes do pedido — informações dos produtos, valores e tipo de entrega, com status claros para acompanhar cada etapa do pedido",
          "Detalhes do agendamento — informações da cliente, serviço, data e horário, com confirmação simples e destaque para o desconto de aniversário",
        ],
      },
      processo: {
        metodologia:
          "Double Diamond como estrutura do projeto, com dois fluxos principais mapeados: a jornada da cliente no WhatsApp e a operação da recepção no sistema. O primeiro mostra o caminho desde o início da conversa até o pedido ou agendamento; o segundo mostra como a recepcionista recebe, confere e acompanha cada solicitação. A identidade visual foi definida antes da prototipagem e aplicada aos prompts usados no Google Stitch, agilizando a criação e comparação das telas.",
        decisoes: [
          {
            title: "Pedidos e agendamentos fáceis de identificar",
            oQue: "Cada card carrega um ícone e um recorte de informação diferente (produtos e valor vs. serviço e horário).",
            porque: "Permite que a recepcionista reconheça o tipo de solicitação sem precisar abrir o card.",
          },
          {
            title: "Progressão de status sempre visível na tela de detalhe",
            oQue: "O pedido mostra Aguardando → Embalado → Enviado como uma linha do tempo, com o estágio atual destacado em rosa.",
            porque: "Elimina qualquer dúvida sobre o que falta fazer, sem exigir que a recepcionista infira o status pelo contexto.",
          },
          {
            title: "Desconto de aniversário destacado com card próprio",
            oQue: "Quando a cliente é aniversariante do mês, um card rosa claro com ícone específico separa o desconto do restante do valor.",
            porque: "Reforça o benefício em vez de escondê-lo dentro do resumo financeiro.",
          },
        ],
        imagens: [
          {
            src: "/case-clari-cachos/diagrama-chat-wpp.png",
            alt: "Diagrama do fluxo da cliente dentro da conversa de WhatsApp, do primeiro contato até pedido ou agendamento",
            caption: "Fluxo da cliente no chat — do primeiro contato até \"fazer pedido\" ou \"agendar horário\"",
          },
          {
            src: "/case-clari-cachos/diagrama-recepcionista.png",
            alt: "Diagrama do fluxo da recepcionista no sistema, da fila de solicitações até a confirmação",
            caption: "Fluxo da recepção no sistema — da fila de solicitações até a confirmação",
          },
        ],
      },
      riscos: [
        { tipo: "Técnico", texto: "Classificação incorreta no fluxo automatizado: se o bot não separar bem pedido de agendamento na conversa, a fila da recepção recebe dados incompletos ou no lugar errado." },
        { tipo: "Técnico", texto: "Notificação silenciosa: se o indicador de nova solicitação falhar, a recepcionista pode não perceber que algo novo chegou até checar o dashboard manualmente." },
        { tipo: "Adoção", texto: "Resistência a mais uma ferramenta: parte da equipe pode preferir voltar ao WhatsApp puro em momentos de pressão, especialmente nas primeiras semanas de uso." },
      ],
      tradeoffs: [
        "Atendimento automatizado vs. atendimento humano imediato — o bot conduz a cliente no primeiro contato, agilizando a triagem, mas deixando o atendimento humano para depois.",
        "Dashboard central vs. uso direto do WhatsApp — centralizar as solicitações facilita o acompanhamento, mas muda a forma como a recepcionista está acostumada a trabalhar.",
        "Foco na operação da recepção vs. uma solução mais ampla — o projeto priorizou a rotina da recepcionista e a organização dos atendimentos, mantendo o restante da experiência como parte do fluxo do WhatsApp.",
      ],
      metricas: [
        { value: "↓", label: "tempo entre a chegada da solicitação no chat e a primeira ação da recepcionista", hipotetica: true },
        { value: "100%", label: "solicitações classificadas corretamente como pedido ou agendamento pelo fluxo automatizado", hipotetica: true },
        { value: "↓", label: "tamanho médio da fila de \"aguardando ação\" ao longo do dia", hipotetica: true },
        { value: "~0%", label: "mensagens ou solicitações perdidas/esquecidas", hipotetica: true },
      ],
      aprendizados: {
        proximoPasso:
          "Testar o fluxo do chat com clientes reais e o dashboard com a equipe de recepção em paralelo, já que um depende diretamente da qualidade do outro.",
        principal:
          "Quando o atendimento começa no WhatsApp, o trabalho de design não termina no sistema. O fluxo da cliente precisa ser bem estruturado para que as informações cheguem organizadas à recepcionista e ela consiga agir rapidamente.",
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
  // adicionar novo case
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
