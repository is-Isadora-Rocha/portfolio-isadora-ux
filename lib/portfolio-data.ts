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
    title: "Clari Cachos — sistema para salão de cabelos cacheados",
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
    title: "Agente de IA para recepção — Salão Cachos",
    bullets: [
      "Agente conversacional para triagem, agendamento e remarcação via WhatsApp",
      "Desenhado a partir de journey maps e service blueprint da operação real",
      "Handoff humano definido para casos fora do escopo do agente",
    ],
    image: "/case-research.png",
    imageAlt: "Fluxo de conversa do agente de IA para agendamento no Salão Cachos",
    accent: "var(--espresso)",
    cardBg: "var(--card-pearl)",
    detail: {
      heroKicker: "UX Agêntica · Automação de atendimento via IA",
      heroHeadline: "Tirando a recepção do gargalo operacional",
      heroWidget: "chat",
      resumoProjeto: [
        "Mapeamento de duas jornadas de cliente (WhatsApp e presencial)",
        "Service blueprint da operação de venda presencial",
        "Desenho de agente conversacional com 5 intents mapeados",
        "Definição de regras de handoff humano",
      ],
      destaques: [
        { icon: "clock", value: "8 etapas manuais mapeadas na operação atual" },
        { icon: "message-circle", value: "5 intents cobrindo agendamento, dúvidas e remarcação" },
        { icon: "users", value: "3 gatilhos de handoff definidos para intervenção humana" },
        { icon: "flag", value: "Projeto em fase de conceito — métricas de impacto projetadas, não medidas" },
      ],
      contexto: [
        "O **Salão Cachos** recebe clientes por três canais — WhatsApp, Instagram e presencial — e concentra grande parte do atendimento na recepção.",
        "Para investigar como essa operação funciona na prática, mapeei duas jornadas de cliente (agendamento via WhatsApp e atendimento presencial de compra de produto) e um **service blueprint** da operação de venda presencial, revelando o que acontece nos bastidores enquanto a recepcionista atende.",
      ],
      conflito: {
        sintomas: [
          "Recepcionista precisa ler, interpretar, consultar disponibilidade e registrar tudo manualmente — 8 etapas por atendimento",
          "Busca de preço item a item no ERP, sem catálogo unificado",
          "Cadastro de cliente sem autocomplete, gerando recadastro duplicado",
          "Confirmação de pagamento desconectada do registro no sistema, com risco de histórico incompleto",
        ],
        central:
          "A operação depende inteiramente da capacidade de atenção da recepcionista — e cada mensagem simultânea no WhatsApp aumenta o risco de erro, esquecimento ou demora que frustra a cliente.",
      },
      objetivo:
        "Reduzir o tempo e o esforço manual da recepcionista na tradução entre intenção da cliente e sistemas internos, sem remover o toque humano nos momentos em que ele importa (recomendação de produto, acolhimento).",
      opcoes: [
        {
          title: "Agente com handoff seletivo",
          status: "escolhida",
          description: "IA assume os intents mapeados (agendar, exibir serviços, remarcar) e escala para a recepcionista apenas em exceções definidas.",
          note: "Escolhida por equilibrar automação real com segurança para casos sensíveis, como dúvidas capilares que exigem avaliação presencial.",
        },
        {
          title: "Automação total sem handoff",
          status: "descartada",
          description: "O agente resolveria 100% das interações, sem rota de escalonamento para humano.",
          note: "Descartada: reclamações, negociações e casos capilares mais sérios exigem julgamento que a IA não deve assumir sozinha.",
        },
        {
          title: "Bot de FAQ simples (menu fixo)",
          status: "descartada",
          description: "Um menu de opções fixas sem interpretação de intenção, similar a um chatbot de árvore de decisão tradicional.",
          note: "Descartada: não resolve a fricção real identificada no journey map, que é a interpretação de intenção e não apenas a exibição de informação.",
        },
      ],
      solucao: {
        intro:
          "Um agente conversacional que assume as tarefas operacionais da recepção — triagem, consulta de disponibilidade e confirmação — desenhado a partir das fricções reais identificadas no blueprint, com regras claras de quando escalar para um humano.",
        nucleos: [
          "5 intents mapeados: marcar horário, exibir serviços, consultar valor (disparado automaticamente após escolha do serviço), remarcar, e dúvida sobre problemas capilares",
          "Fluxo de estados: mensagem inicial → menu → identificação de intent → checagem de disponibilidade → proposta de horário → confirmação → registro",
          "Handoff humano em 3 gatilhos: pedido fora dos intents mapeados, dúvida capilar que exige avaliação presencial, ou falha de confirmação de horário",
        ],
      },
      processo: {
        metodologia:
          "Mapeamento de 2 jornadas de cliente (WhatsApp e presencial) e 1 service blueprint da operação de venda, usados como base de evidência para desenhar os intents e o fluxo de estados do agente.",
        decisoes: [
          {
            title: "Consulta de valor automática, não perguntada",
            oQue: "Ao escolher um serviço, o agente já exibe o valor sem que a cliente precise perguntar.",
            porque: "O journey map mostrou indecisão da cliente sobre serviços e valores como uma fricção central na jornada via WhatsApp.",
          },
          {
            title: "Handoff para casos capilares sérios",
            oQue: "Dúvidas capilares que indicam necessidade de avaliação presencial são escaladas, não respondidas apenas pela IA.",
            porque: "Avaliação capilar tem componente de julgamento profissional que a automação não deve substituir.",
          },
        ],
        imagens: [
          {
            src: "/case-agente-ia/journey-whatsapp.png",
            alt: "Journey map do agendamento via WhatsApp",
            caption: "Jornada 1 — Agendamento via WhatsApp",
          },
          {
            src: "/case-agente-ia/journey-presencial.png",
            alt: "Journey map do atendimento presencial de compra de produto",
            caption: "Jornada 2 — Atendimento presencial: compra de produto",
          },
          {
            src: "/case-agente-ia/blueprint.png",
            alt: "Service blueprint da operação de venda presencial do salão",
            caption: "Service Blueprint — Operação de venda presencial",
          },
        ],
      },
      riscos: [
        { tipo: "Técnico", texto: "Erros de interpretação de intenção podem gerar agendamentos incorretos sem supervisão." },
        { tipo: "Adoção", texto: "Clientes mais velhas ou menos habituadas a chatbots podem resistir ao atendimento automatizado." },
        { tipo: "Negócio", texto: "Automatizar demais pode reduzir o toque pessoal que é parte da experiência do salão." },
      ],
      tradeoffs: [
        "Escolhi handoff seletivo em vez de automação total, abrindo mão de cobertura completa em troca de segurança em casos sensíveis.",
      "Priorizei os 5 intents mais frequentes da operação real em vez de cobrir todo cenário possível, focando esforço onde o blueprint mostrou mais fricção.",
      ],
      metricas: [
        { value: "8 → 3", label: "etapas manuais restantes na recepção (projetado)" },
        { value: "5", label: "intents cobrindo os principais fluxos de atendimento" },
        { value: "3", label: "gatilhos de handoff definidos" },
      ],
      aprendizados: {
        proximoPasso:
          "Prototipar o fluxo conversacional no Figma e validar os intents com a recepcionista real, testando se a cobertura de 5 intents é suficiente antes de qualquer implementação técnica.",
        principal:
          "Desenhar um agente de IA não começa pela tecnologia — começa pelo mapeamento da operação real. O blueprint revelou onde a automação gera valor de verdade, e onde o julgamento humano ainda é insubstituível.",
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
