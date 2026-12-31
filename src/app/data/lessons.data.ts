import type { Level, Lesson } from '../core/models';
export const LESSONS: Lesson[] = [
  {
    "id": "a1-intro",
    "level": "A1",
    "category": "Vida cotidiana",
    "title": "Primeiro encontro",
    "english": "Meeting someone new",
    "time": 8,
    "scene": "Você chegou a uma aula nova de inglês e um colega se aproxima. Ele quer saber seu nome, de onde você é e o que faz.",
    "goal": "Apresentar-se e manter uma conversa curta.",
    "dialog": [
      [
        "Alex",
        "Hi! I’m Alex. What’s your name?",
        "Oi! Sou Alex. Como você se chama?"
      ],
      [
        "You",
        "Hi, I’m Jamie. Nice to meet you!",
        "Oi, sou Jamie. Prazer em conhecê-lo!"
      ],
      [
        "Alex",
        "Nice to meet you, too. Where are you from?",
        "Prazer também. De onde você é?"
      ],
      [
        "You",
        "I’m from Brazil. I work as a software developer.",
        "Sou do Brasil. Trabalho como desenvolvedor de software."
      ]
    ],
    "phrases": [
      [
        "Nice to meet you.",
        "Prazer em conhecer você."
      ],
      [
        "I’m from Brazil.",
        "Sou do Brasil."
      ],
      [
        "I work as a developer.",
        "Trabalho como desenvolvedor."
      ]
    ],
    "tip": [
      "Use I’m para dizer quem você é. Para profissão, I work as + profissão; para empresa, I work for + empresa.",
      "What do you do? geralmente significa “Qual é sua profissão?”, não “O que você está fazendo agora?”."
    ],
    "questions": [
      {
        "question": "Alex pergunta: “Where are you from?” Como responder?",
        "options": [
          "I’m fine, thanks.",
          "I’m from Brazil.",
          "I’m 28 years old."
        ],
        "correct": 1,
        "why": "Where are you from? pergunta sobre sua origem."
      },
      {
        "question": "Você quer perguntar o nome de alguém.",
        "options": [
          "What’s your name?",
          "How are you old?",
          "Where is your name?"
        ],
        "correct": 0,
        "why": "What’s é a contração de What is."
      },
      {
        "question": "Complete: I work ___ a software developer.",
        "options": [
          "in",
          "for",
          "as"
        ],
        "correct": 2,
        "why": "As indica seu papel profissional."
      }
    ],
    "prompt": "Apresente-se em inglês. Diga seu nome, país e profissão. Termine com uma pergunta.",
    "model": "Hi, I’m Jamie. I’m from Brazil. I work as a software developer. What do you do?",
    "check": [
      "Dizer seu nome",
      "Dizer de onde vem",
      "Dizer sua profissão",
      "Fazer uma pergunta"
    ]
  },
  {
    "id": "a1-cafe",
    "level": "A1",
    "category": "Viagens",
    "title": "Em uma cafeteria",
    "english": "At the coffee shop",
    "time": 9,
    "scene": "Você está em uma cafeteria no exterior. O atendente pergunta o que deseja e se vai consumir no local.",
    "goal": "Pedir bebidas e comidas de maneira educada.",
    "dialog": [
      [
        "Barista",
        "Good morning! What would you like?",
        "Bom dia! O que você gostaria?"
      ],
      [
        "You",
        "I’d like a coffee and a sandwich, please.",
        "Gostaria de um café e um sanduíche, por favor."
      ],
      [
        "Barista",
        "For here or to go?",
        "Para consumir aqui ou levar?"
      ],
      [
        "You",
        "To go, please. How much is it?",
        "Para levar, por favor. Quanto custa?"
      ]
    ],
    "phrases": [
      [
        "I’d like…",
        "Eu gostaria de…"
      ],
      [
        "For here, please.",
        "Para consumir aqui, por favor."
      ],
      [
        "How much is it?",
        "Quanto custa?"
      ]
    ],
    "tip": [
      "I’d like é mais educado que I want.",
      "Please e thank you são úteis para pedidos e agradecimentos."
    ],
    "questions": [
      {
        "question": "Como pedir um café de modo educado?",
        "options": [
          "I’d like a coffee, please.",
          "Give coffee.",
          "I am coffee."
        ],
        "correct": 0,
        "why": "I’d like significa eu gostaria."
      },
      {
        "question": "O atendente diz: “For here or to go?” Você quer levar.",
        "options": [
          "For here.",
          "To go, please.",
          "How much?"
        ],
        "correct": 1,
        "why": "To go significa para levar."
      },
      {
        "question": "Qual frase pergunta o preço?",
        "options": [
          "How old is it?",
          "How many is it?",
          "How much is it?"
        ],
        "correct": 2,
        "why": "How much pergunta preço ou quantidade incontável."
      }
    ],
    "prompt": "Peça uma bebida e algo para comer. Diga que é para viagem e pergunte o preço.",
    "model": "I’d like a tea and a sandwich, please. To go. How much is it?",
    "check": [
      "Fazer um pedido",
      "Usar please",
      "Escolher para viagem",
      "Perguntar o preço"
    ]
  },
  {
    "id": "a1-gym",
    "level": "A1",
    "category": "Vida cotidiana",
    "title": "Na academia",
    "english": "At the gym",
    "time": 8,
    "scene": "Você visita uma academia de jiu-jítsu durante uma viagem. Precisa saber o horário do treino e apresentar seu nível.",
    "goal": "Perguntar sobre rotina, horários e atividades.",
    "dialog": [
      [
        "Coach",
        "Hello! Are you new here?",
        "Olá! Você é novo aqui?"
      ],
      [
        "You",
        "Yes, I’m visiting. I train jiu-jitsu.",
        "Sim, estou visitando. Eu treino jiu-jítsu."
      ],
      [
        "Coach",
        "What belt are you?",
        "Qual é a sua faixa?"
      ],
      [
        "You",
        "I’m a white belt. What time does the class start?",
        "Sou faixa branca. Que horas começa a aula?"
      ]
    ],
    "phrases": [
      [
        "I train three times a week.",
        "Treino três vezes por semana."
      ],
      [
        "What time does it start?",
        "Que horas começa?"
      ],
      [
        "Can I join the class?",
        "Posso participar da aula?"
      ]
    ],
    "tip": [
      "Use do/does para perguntas no presente: What time does the class start?",
      "At seven = às sete; on Monday = na segunda-feira."
    ],
    "questions": [
      {
        "question": "Como dizer que treina três vezes por semana?",
        "options": [
          "I train three times a week.",
          "I training three days.",
          "I train three hours week."
        ],
        "correct": 0,
        "why": "Times a week expressa frequência."
      },
      {
        "question": "Pergunte o horário da aula.",
        "options": [
          "Where time class?",
          "What time does the class start?",
          "What class are time?"
        ],
        "correct": 1,
        "why": "Does + verbo base forma a pergunta."
      },
      {
        "question": "Como pedir para participar?",
        "options": [
          "Can I join the class?",
          "I can class?",
          "Do I am the class?"
        ],
        "correct": 0,
        "why": "Can I…? é uma forma natural de pedir permissão."
      }
    ],
    "prompt": "Apresente-se ao professor, diga que faixa você é e pergunte se pode participar.",
    "model": "Hi! I’m visiting. I’m a white belt. Can I join the class?",
    "check": [
      "Cumprimentar",
      "Dizer sua faixa",
      "Pedir permissão"
    ]
  },
  {
    "id": "a2-hotel",
    "level": "A2",
    "category": "Viagens",
    "title": "Check-in no hotel",
    "english": "Checking into a hotel",
    "time": 10,
    "scene": "Você chegou ao hotel, tem uma reserva e quer confirmar o café da manhã e o horário de saída.",
    "goal": "Confirmar uma reserva e obter informações.",
    "dialog": [
      [
        "Receptionist",
        "Good evening. Do you have a reservation?",
        "Boa noite. Você tem reserva?"
      ],
      [
        "You",
        "Yes, I have a reservation under Taylor.",
        "Sim, tenho uma reserva em nome de Taylor."
      ],
      [
        "Receptionist",
        "Could I see your passport, please?",
        "Posso ver seu passaporte, por favor?"
      ],
      [
        "You",
        "Of course. Is breakfast included? What time is check-out?",
        "Claro. O café da manhã está incluso? Qual é o horário de saída?"
      ]
    ],
    "phrases": [
      [
        "A reservation under Taylor.",
        "Uma reserva em nome de Taylor."
      ],
      [
        "Is breakfast included?",
        "O café está incluso?"
      ],
      [
        "Could I have the Wi-Fi password?",
        "Pode me informar a senha do Wi-Fi?"
      ]
    ],
    "tip": [
      "Could I…? soa mais educado para pedidos.",
      "Included significa incluso; charge significa cobrar ou cobrança, dependendo do contexto."
    ],
    "questions": [
      {
        "question": "Sua reserva está no seu sobrenome.",
        "options": [
          "I have a reserve in surname.",
          "I have a reservation under Taylor.",
          "I am reservation Taylor."
        ],
        "correct": 1,
        "why": "Under é usado para indicar em nome de quem está a reserva."
      },
      {
        "question": "Pergunte sobre café da manhã.",
        "options": [
          "Is breakfast included?",
          "Does breakfast include?",
          "Have breakfast?"
        ],
        "correct": 0,
        "why": "Is + included forma a pergunta passiva."
      },
      {
        "question": "Peça a senha de Wi-Fi.",
        "options": [
          "Give me the Wi-Fi number.",
          "I’m Wi-Fi.",
          "Could I have the Wi-Fi password?"
        ],
        "correct": 2,
        "why": "Could I have…? é uma forma cortês de pedir algo."
      }
    ],
    "prompt": "Faça check-in e confirme duas informações sobre o hotel.",
    "model": "Hello. I have a reservation under Taylor. Is breakfast included? What time is check-out?",
    "check": [
      "Informar a reserva",
      "Perguntar sobre alimentação",
      "Perguntar um horário"
    ]
  },
  {
    "id": "a2-routine",
    "level": "A2",
    "category": "Vida cotidiana",
    "title": "Falando sobre a rotina",
    "english": "Talking about routines",
    "time": 9,
    "scene": "Um amigo pergunta como você organiza trabalho, treinos e estudos de inglês durante a semana.",
    "goal": "Descrever hábitos, frequência e planos.",
    "dialog": [
      [
        "Friend",
        "What do you usually do after work?",
        "O que você costuma fazer depois do trabalho?"
      ],
      [
        "You",
        "I usually go to the gym or train jiu-jitsu.",
        "Normalmente vou à academia ou treino jiu-jítsu."
      ],
      [
        "Friend",
        "How often do you study English?",
        "Com que frequência estuda inglês?"
      ],
      [
        "You",
        "I try to study every day, but sometimes I’m busy.",
        "Tento estudar todos os dias, mas às vezes estou ocupado."
      ]
    ],
    "phrases": [
      [
        "I usually…",
        "Eu normalmente…"
      ],
      [
        "How often do you…?",
        "Com que frequência você…?"
      ],
      [
        "I’m going to study tonight.",
        "Vou estudar hoje à noite."
      ]
    ],
    "tip": [
      "Usually, often e sometimes vêm geralmente antes do verbo principal, mas depois de to be.",
      "Going to indica um plano ou intenção já formada."
    ],
    "questions": [
      {
        "question": "Qual frase descreve um hábito?",
        "options": [
          "I usually train after work.",
          "I am train usually.",
          "I usually training."
        ],
        "correct": 0,
        "why": "Usually + verbo no presente descreve hábito."
      },
      {
        "question": "Como perguntar frequência?",
        "options": [
          "How long you study?",
          "How often do you study?",
          "When often study?"
        ],
        "correct": 1,
        "why": "How often pergunta com que frequência."
      },
      {
        "question": "Você planeja praticar amanhã.",
        "options": [
          "I went to practice tomorrow.",
          "I am practice tomorrow.",
          "I’m going to practice tomorrow."
        ],
        "correct": 2,
        "why": "Going to + verbo expressa intenção futura."
      }
    ],
    "prompt": "Descreva uma semana típica e seu plano de estudo para amanhã.",
    "model": "I work during the week. I train three times a week and usually study English at night. Tomorrow, I’m going to practice speaking.",
    "check": [
      "Usar um advérbio de frequência",
      "Mencionar trabalho ou treino",
      "Expressar um plano"
    ]
  },
  {
    "id": "a2-support",
    "level": "A2",
    "category": "Tecnologia",
    "title": "Chamado de suporte",
    "english": "Reporting a technical issue",
    "time": 10,
    "scene": "Uma ferramenta de trabalho não abre. Você precisa descrever o problema e pedir ajuda à equipe de suporte.",
    "goal": "Relatar falhas e pedir instruções.",
    "dialog": [
      [
        "Support",
        "How can I help you?",
        "Como posso ajudar?"
      ],
      [
        "You",
        "I can’t open the application. It shows an error message.",
        "Não consigo abrir o aplicativo. Ele mostra uma mensagem de erro."
      ],
      [
        "Support",
        "When did the problem start?",
        "Quando o problema começou?"
      ],
      [
        "You",
        "This morning. I tried restarting my computer, but it didn’t work.",
        "Hoje cedo. Tentei reiniciar meu computador, mas não funcionou."
      ]
    ],
    "phrases": [
      [
        "It doesn’t work.",
        "Não funciona."
      ],
      [
        "I tried restarting it.",
        "Tentei reiniciá-lo."
      ],
      [
        "Could you help me?",
        "Você poderia me ajudar?"
      ]
    ],
    "tip": [
      "Can’t + verbo fala sobre algo que não consegue fazer.",
      "I tried restarting descreve uma tentativa; didn’t + verbo base descreve uma ação negativa no passado."
    ],
    "questions": [
      {
        "question": "Como dizer “não consigo acessar o sistema”?",
        "options": [
          "I can’t access the system.",
          "I no access the system.",
          "I not can accesses."
        ],
        "correct": 0,
        "why": "Can’t vem seguido do verbo base."
      },
      {
        "question": "O suporte pergunta: “When did it start?”",
        "options": [
          "It started this morning.",
          "It is a system.",
          "I work here."
        ],
        "correct": 0,
        "why": "When pergunta quando."
      },
      {
        "question": "Qual frase descreve uma tentativa passada?",
        "options": [
          "I try restarting now.",
          "I tried restarting it.",
          "I did tried restarting."
        ],
        "correct": 1,
        "why": "Tried é passado de try."
      }
    ],
    "prompt": "Explique um erro de login e o que já tentou fazer.",
    "model": "I can’t log in. The error started this morning. I tried resetting my password, but it didn’t work. Could you help me?",
    "check": [
      "Descrever o problema",
      "Informar quando começou",
      "Explicar uma tentativa",
      "Pedir ajuda"
    ]
  },
  {
    "id": "b1-interview",
    "level": "B1",
    "category": "Carreira",
    "title": "Entrevista de emprego",
    "english": "Introducing your experience",
    "time": 12,
    "scene": "Você está em uma entrevista em inglês para uma vaga de desenvolvedor. O entrevistador quer entender sua experiência e uma entrega concreta.",
    "goal": "Apresentar experiência, responsabilidades e resultados.",
    "dialog": [
      [
        "Recruiter",
        "Could you tell me a little about your background?",
        "Pode me contar um pouco sobre sua trajetória?"
      ],
      [
        "You",
        "I’ve been working as a software developer for three years, mainly on educational apps.",
        "Trabalho como desenvolvedor há três anos, principalmente em aplicativos educacionais."
      ],
      [
        "Recruiter",
        "Can you give me an example of a project you worked on?",
        "Pode me dar um exemplo de projeto em que trabalhou?"
      ],
      [
        "You",
        "I developed a reporting feature that helps teachers monitor student progress.",
        "Desenvolvi um recurso de relatórios que ajuda professores a acompanhar o progresso dos alunos."
      ]
    ],
    "phrases": [
      [
        "I’ve been working as…",
        "Tenho trabalhado como…"
      ],
      [
        "I was responsible for…",
        "Eu era responsável por…"
      ],
      [
        "This helped the team…",
        "Isso ajudou a equipe a…"
      ]
    ],
    "tip": [
      "Use for para uma duração e since para um ponto inicial: for two years, since 2024.",
      "Ao explicar projetos, use contexto, ação e resultado; não apenas uma lista de tecnologias."
    ],
    "questions": [
      {
        "question": "Qual frase indica experiência que continua até hoje?",
        "options": [
          "I worked two years yesterday.",
          "I’ve been working as a developer for two years.",
          "I am developer since two years."
        ],
        "correct": 1,
        "why": "Present perfect continuous liga o passado ao presente."
      },
      {
        "question": "Como dizer que era responsável por APIs?",
        "options": [
          "I was responsible for API integrations.",
          "I responsible of integration.",
          "I had responsible to APIs."
        ],
        "correct": 0,
        "why": "Responsible for + substantivo/gerúndio."
      },
      {
        "question": "Qual resposta demonstra impacto?",
        "options": [
          "I used C# and SQL.",
          "I wrote code.",
          "The feature helped teachers monitor student progress more easily."
        ],
        "correct": 2,
        "why": "A terceira apresenta valor produzido."
      }
    ],
    "prompt": "Responda: “Tell me about a project you’re proud of.” Explique contexto, ação e resultado.",
    "model": "I worked on a reporting feature for a learning platform. I built a dashboard that summarizes practice results. This helped teachers identify topics that needed more attention.",
    "check": [
      "Apresentar um contexto",
      "Descrever sua ação",
      "Explicar um resultado real"
    ]
  },
  {
    "id": "b1-meeting",
    "level": "B1",
    "category": "Tecnologia",
    "title": "Daily e reunião de equipe",
    "english": "Giving a stand-up update",
    "time": 11,
    "scene": "Na daily, seu líder pergunta o que fez ontem, o que pretende fazer hoje e se há impedimentos.",
    "goal": "Dar atualizações claras e pedir colaboração.",
    "dialog": [
      [
        "Lead",
        "What did you work on yesterday?",
        "Em que trabalhou ontem?"
      ],
      [
        "You",
        "I fixed an issue with the payment integration and added some tests.",
        "Corrigi um problema na integração de pagamento e adicionei testes."
      ],
      [
        "Lead",
        "What are you planning to do today?",
        "O que pretende fazer hoje?"
      ],
      [
        "You",
        "I’ll review the pull request. I’m waiting for feedback from the QA team.",
        "Vou revisar o pull request. Estou aguardando retorno da equipe de QA."
      ]
    ],
    "phrases": [
      [
        "I worked on…",
        "Trabalhei em…"
      ],
      [
        "I’m planning to…",
        "Pretendo…"
      ],
      [
        "I’m blocked by…",
        "Estou impedido por…"
      ]
    ],
    "tip": [
      "Use past simple para ações concluídas e I’m planning to ou I’ll para próximos passos.",
      "Seja específico: diga qual dependência impede o trabalho, sem culpar a outra equipe."
    ],
    "questions": [
      {
        "question": "Qual é uma atualização concluída?",
        "options": [
          "I fixed the bug yesterday.",
          "I fix the bug yesterday.",
          "I have fix yesterday."
        ],
        "correct": 0,
        "why": "Fixed é passado de fix."
      },
      {
        "question": "Como explicar que aguarda feedback?",
        "options": [
          "I wait feedback of QA.",
          "I’m waiting for feedback from QA.",
          "I’m waiting feedback QA."
        ],
        "correct": 1,
        "why": "Wait for algo, feedback from alguém."
      },
      {
        "question": "Como indicar um próximo passo?",
        "options": [
          "I did review it tomorrow.",
          "I reviewing it next.",
          "I’m planning to review the PR."
        ],
        "correct": 2,
        "why": "Planning to + verbo expressa plano."
      }
    ],
    "prompt": "Faça uma daily de 30 segundos: ontem, hoje e impedimento.",
    "model": "Yesterday, I fixed a bug in the proposal workflow. Today, I’m planning to review the changes and run tests. I’m waiting for QA feedback before deployment.",
    "check": [
      "Ontem",
      "Hoje",
      "Impedimento ou ausência dele"
    ]
  },
  {
    "id": "b1-travel",
    "level": "B1",
    "category": "Viagens",
    "title": "Imprevisto no aeroporto",
    "english": "Handling a delayed flight",
    "time": 11,
    "scene": "Seu voo atrasou e você pode perder a conexão. No balcão, precisa entender as opções e decidir o que fazer.",
    "goal": "Explicar um problema e solicitar alternativas.",
    "dialog": [
      [
        "Agent",
        "I’m afraid your flight has been delayed.",
        "Receio que seu voo tenha atrasado."
      ],
      [
        "You",
        "I have a connecting flight in two hours. Will I miss it?",
        "Tenho uma conexão em duas horas. Vou perdê-la?"
      ],
      [
        "Agent",
        "We can rebook you on a later flight.",
        "Podemos remarcar para um voo posterior."
      ],
      [
        "You",
        "That would help. Could you confirm the new arrival time?",
        "Isso ajudaria. Pode confirmar o novo horário de chegada?"
      ]
    ],
    "phrases": [
      [
        "I might miss my connection.",
        "Talvez eu perca a conexão."
      ],
      [
        "Could you rebook my flight?",
        "Pode remarcar meu voo?"
      ],
      [
        "Are there any other options?",
        "Há outras opções?"
      ]
    ],
    "tip": [
      "Might indica possibilidade, sem certeza.",
      "Would suaviza pedidos e reações: That would help."
    ],
    "questions": [
      {
        "question": "Você pode perder a conexão.",
        "options": [
          "I must lose connection.",
          "I might miss my connection.",
          "I have missed tomorrow."
        ],
        "correct": 1,
        "why": "Might expressa possibilidade; miss a flight significa perdê-lo."
      },
      {
        "question": "Como pedir alternativas?",
        "options": [
          "Are there any other options?",
          "Have other possibility?",
          "There is any other?"
        ],
        "correct": 0,
        "why": "Are there + plural é natural."
      },
      {
        "question": "O agente oferece outro voo; como confirmar chegada?",
        "options": [
          "When arrive other?",
          "What is a flight?",
          "Could you confirm the new arrival time?"
        ],
        "correct": 2,
        "why": "Could you confirm…? pede esclarecimento específico."
      }
    ],
    "prompt": "Explique a conexão e peça duas opções ao atendente.",
    "model": "My flight has been delayed, and I might miss my connection. Could you rebook me? Are there any earlier flights available?",
    "check": [
      "Descrever o atraso",
      "Explicar a consequência",
      "Pedir alternativas"
    ]
  },
  {
    "id": "b2-bug",
    "level": "B2",
    "category": "Tecnologia",
    "title": "Explicando um incidente",
    "english": "Explaining a production incident",
    "time": 14,
    "scene": "Durante uma reunião, o cliente relata divergência entre dois sistemas. Você analisou dados e precisa explicar o problema sem afirmar uma causa não confirmada.",
    "goal": "Explicar hipóteses, impacto, mitigação e próximos passos.",
    "dialog": [
      [
        "Client",
        "Why is the proposal status different in the two systems?",
        "Por que o status da proposta é diferente nos dois sistemas?"
      ],
      [
        "You",
        "It appears that the synchronization may have failed after the external status changed.",
        "Parece que a sincronização pode ter falhado após a mudança no status externo."
      ],
      [
        "Client",
        "Can we prevent this from happening again?",
        "Podemos evitar que aconteça novamente?"
      ],
      [
        "You",
        "We’re investigating the root cause. In the meantime, we can verify affected records and propose a recovery process.",
        "Estamos investigando a causa raiz. Enquanto isso, podemos verificar registros afetados e propor um processo de recuperação."
      ]
    ],
    "phrases": [
      [
        "It appears that…",
        "Parece que…"
      ],
      [
        "We haven’t confirmed the root cause yet.",
        "Ainda não confirmamos a causa raiz."
      ],
      [
        "In the meantime…",
        "Enquanto isso…"
      ]
    ],
    "tip": [
      "May have + particípio expressa uma hipótese sobre o passado.",
      "Distinga evidência de hipótese: we observed… / we suspect… / we confirmed…."
    ],
    "questions": [
      {
        "question": "Qual frase evita assumir uma causa ainda não confirmada?",
        "options": [
          "The vendor caused the issue.",
          "The synchronization may have failed.",
          "The root cause is obvious."
        ],
        "correct": 1,
        "why": "May have failed indica hipótese, não certeza."
      },
      {
        "question": "Como dizer “enquanto isso”?",
        "options": [
          "In the meantime",
          "At the past",
          "For the time"
        ],
        "correct": 0,
        "why": "In the meantime conecta ação temporária à investigação."
      },
      {
        "question": "Qual é a melhor resposta ao cliente?",
        "options": [
          "It is not our problem.",
          "We’ll fix everything today.",
          "We’re checking affected records and will share the findings."
        ],
        "correct": 2,
        "why": "A terceira comunica uma ação concreta sem prometer prazo infundado."
      }
    ],
    "prompt": "Explique um incidente: o impacto, sua hipótese, o que está sendo verificado e o próximo passo.",
    "model": "Some proposals show inconsistent statuses across the two systems. The update may not have been processed, but we haven’t confirmed the cause yet. We’re checking the records and will report our findings before proposing a fix.",
    "check": [
      "Impacto observado",
      "Hipótese com cautela",
      "Investigação",
      "Próximo passo"
    ]
  },
  {
    "id": "b2-negotiation",
    "level": "B2",
    "category": "Carreira",
    "title": "Negociando prazo e escopo",
    "english": "Negotiating scope and deadlines",
    "time": 13,
    "scene": "O cliente pede uma nova funcionalidade com prazo curto. Você precisa negociar prioridades e explicar o custo de ampliar o escopo.",
    "goal": "Alinhar expectativas e oferecer uma alternativa.",
    "dialog": [
      [
        "Client",
        "Could we have the reporting feature ready by Friday?",
        "Podemos ter a funcionalidade de relatórios pronta até sexta?"
      ],
      [
        "You",
        "If we keep the initial scope, Friday is realistic. Adding exports would require more time.",
        "Se mantivermos o escopo inicial, sexta é viável. Adicionar exportações exigiria mais tempo."
      ],
      [
        "Client",
        "What do you suggest?",
        "O que sugere?"
      ],
      [
        "You",
        "I’d recommend delivering the basic report first and scheduling exports for the next iteration.",
        "Recomendaria entregar primeiro o relatório básico e programar exportações para a próxima iteração."
      ]
    ],
    "phrases": [
      [
        "If we keep the scope…",
        "Se mantivermos o escopo…"
      ],
      [
        "That would require…",
        "Isso exigiria…"
      ],
      [
        "I’d recommend…",
        "Eu recomendaria…"
      ]
    ],
    "tip": [
      "If + presente, will/can + verbo descreve uma condição realista.",
      "Would ajuda a discutir consequências hipotéticas sem soar inflexível."
    ],
    "questions": [
      {
        "question": "Qual frase oferece uma condição realista?",
        "options": [
          "If we keep the scope, we can meet the deadline.",
          "If we kept scope, we will definitely.",
          "We deliver everything no problem."
        ],
        "correct": 0,
        "why": "If + presente + can descreve possibilidade."
      },
      {
        "question": "Como propor uma recomendação?",
        "options": [
          "I recommend to delivering.",
          "I’d recommend delivering the core feature first.",
          "My recommend is deliver."
        ],
        "correct": 1,
        "why": "Recommend + gerúndio é correto."
      },
      {
        "question": "Como explicar impacto de adicionar exportação?",
        "options": [
          "It is bad.",
          "Export is possible maybe.",
          "Adding exports would require more time."
        ],
        "correct": 2,
        "why": "Would require expressa uma consequência provável."
      }
    ],
    "prompt": "Negocie uma entrega com o cliente: explique a restrição e ofereça um plano em duas etapas.",
    "model": "We can deliver the basic feature on Friday if we keep the scope focused. Adding exports would require more time. I’d recommend releasing the core functionality first and planning the exports for the next iteration.",
    "check": [
      "Condição",
      "Impacto no prazo",
      "Proposta de compromisso"
    ]
  },
  {
    "id": "b2-opinion",
    "level": "B2",
    "category": "Vida cotidiana",
    "title": "Debatendo tecnologia",
    "english": "Discussing AI at work",
    "time": 13,
    "scene": "Em um encontro profissional, alguém afirma que a IA vai substituir todos os programadores. Você quer discordar de forma equilibrada.",
    "goal": "Argumentar com exemplos, concessões e nuances.",
    "dialog": [
      [
        "Colleague",
        "I think AI will replace most developers.",
        "Acho que a IA vai substituir a maioria dos desenvolvedores."
      ],
      [
        "You",
        "I see your point, but I think the role is more likely to evolve.",
        "Entendo seu ponto, mas acho mais provável que a função evolua."
      ],
      [
        "Colleague",
        "What makes you say that?",
        "O que faz você dizer isso?"
      ],
      [
        "You",
        "AI can automate repetitive tasks, whereas understanding requirements still requires judgment and communication.",
        "IA pode automatizar tarefas repetitivas, enquanto entender requisitos ainda exige julgamento e comunicação."
      ]
    ],
    "phrases": [
      [
        "I see your point, but…",
        "Entendo seu ponto, mas…"
      ],
      [
        "To some extent…",
        "Até certo ponto…"
      ],
      [
        "It depends on…",
        "Depende de…"
      ]
    ],
    "tip": [
      "Whereas contrasta ideias; although introduz concessão.",
      "Evite generalizações absolutas. Use likely, may e in many cases para modular afirmações."
    ],
    "questions": [
      {
        "question": "Como discordar de forma respeitosa?",
        "options": [
          "You’re completely wrong.",
          "I see your point, but I have a different view.",
          "I disagree you."
        ],
        "correct": 1,
        "why": "Reconhecer o ponto do outro torna a discordância mais construtiva."
      },
      {
        "question": "Escolha o conector de contraste: “AI automates tasks, ___ people interpret requirements.”",
        "options": [
          "because",
          "so",
          "whereas"
        ],
        "correct": 2,
        "why": "Whereas contrasta duas funções."
      },
      {
        "question": "Qual expressão indica uma previsão mais cautelosa?",
        "options": [
          "It is likely to change.",
          "It will certainly disappear.",
          "Everyone will lose their job."
        ],
        "correct": 0,
        "why": "Likely indica probabilidade."
      }
    ],
    "prompt": "Apresente sua opinião sobre IA no seu trabalho e dê um exemplo, reconhecendo um contraponto.",
    "model": "AI can make development more efficient, especially for repetitive tasks. However, it is less reliable when requirements are ambiguous. Although some roles may change, I believe developers who understand business needs will remain valuable.",
    "check": [
      "Opinião clara",
      "Exemplo",
      "Contraponto",
      "Conclusão"
    ]
  },
  {
    "id": "c1-stakeholder",
    "level": "C1",
    "category": "Carreira",
    "title": "Decisão com stakeholders",
    "english": "Presenting a technical recommendation",
    "time": 15,
    "scene": "Você apresenta uma decisão de arquitetura para pessoas técnicas e não técnicas. A solução mais simples reduz custo hoje, mas cria limitações futuras.",
    "goal": "Comunicar trade-offs e propor uma estratégia com precisão.",
    "dialog": [
      [
        "Director",
        "Why not choose the least expensive implementation?",
        "Por que não escolher a implementação mais barata?"
      ],
      [
        "You",
        "While it would reduce the initial cost, it could increase maintenance overhead as usage grows.",
        "Embora reduza o custo inicial, pode aumentar o esforço de manutenção conforme o uso cresce."
      ],
      [
        "Director",
        "How would you address that risk?",
        "Como lidaria com esse risco?"
      ],
      [
        "You",
        "I’d suggest a phased approach, provided we establish measurable criteria for scaling.",
        "Sugiro uma abordagem em fases, desde que estabeleçamos critérios mensuráveis para escalar."
      ]
    ],
    "phrases": [
      [
        "Maintenance overhead",
        "Sobrecarga de manutenção"
      ],
      [
        "Provided that…",
        "Desde que…"
      ],
      [
        "The trade-off is…",
        "A contrapartida é…"
      ]
    ],
    "tip": [
      "While/although podem conceder uma vantagem antes de apontar uma limitação.",
      "Provided that estabelece uma condição essencial à proposta."
    ],
    "questions": [
      {
        "question": "Qual frase expressa uma condição essencial?",
        "options": [
          "We can proceed, provided that the risks are monitored.",
          "We proceed because risks maybe.",
          "We can proceed even if nothing works."
        ],
        "correct": 0,
        "why": "Provided that corresponde a desde que."
      },
      {
        "question": "Qual expressão descreve um custo indireto de esforço?",
        "options": [
          "Core application",
          "Maintenance overhead",
          "Release notes"
        ],
        "correct": 1,
        "why": "Overhead se refere ao esforço/custo adicional."
      },
      {
        "question": "Você quer reconhecer a vantagem antes de explicar o risco.",
        "options": [
          "Because this is cheap, there is no risk.",
          "It is cheap, however it is cheap.",
          "Although it reduces upfront cost, it may increase complexity later."
        ],
        "correct": 2,
        "why": "Although introduz concessão."
      }
    ],
    "prompt": "Apresente uma recomendação de arquitetura e sustente-a com benefício, risco e condição de revisão.",
    "model": "Although a lightweight solution would reduce upfront costs, it may create maintenance overhead as the product grows. I’d recommend starting with a modular design, provided that we agree on measurable thresholds for revisiting the architecture.",
    "check": [
      "Benefício",
      "Trade-off",
      "Recomendação",
      "Critério de revisão"
    ]
  },
  {
    "id": "c1-conflict",
    "level": "C1",
    "category": "Carreira",
    "title": "Feedback e discordância",
    "english": "Handling a difficult discussion",
    "time": 14,
    "scene": "Um colega discorda da sua revisão de código e acha as mudanças desnecessárias. Você precisa manter a relação e discutir os critérios, evitando ataques pessoais.",
    "goal": "Dar feedback diplomático, discutir fundamentos e conciliar posições.",
    "dialog": [
      [
        "Colleague",
        "I feel that these changes are making the code unnecessarily complicated.",
        "Sinto que essas alterações complicam o código sem necessidade."
      ],
      [
        "You",
        "That’s a fair concern. My intention was to reduce coupling, rather than introduce abstraction for its own sake.",
        "É uma preocupação válida. Minha intenção era reduzir acoplamento, não introduzir abstração por si só."
      ],
      [
        "Colleague",
        "Could we find a simpler alternative?",
        "Podemos encontrar uma alternativa mais simples?"
      ],
      [
        "You",
        "Absolutely. Let’s evaluate both options against the same maintainability and testing criteria.",
        "Com certeza. Vamos avaliar ambas as opções pelos mesmos critérios de manutenção e testes."
      ]
    ],
    "phrases": [
      [
        "That’s a fair concern.",
        "É uma preocupação válida."
      ],
      [
        "Rather than…",
        "Em vez de…"
      ],
      [
        "Let’s evaluate both options.",
        "Vamos avaliar ambas as opções."
      ]
    ],
    "tip": [
      "Rather than introduz uma alternativa descartada ou um contraste de intenção.",
      "Valide a preocupação, explique o racional e convide a colaboração em critérios objetivos."
    ],
    "questions": [
      {
        "question": "Como reconhecer o ponto de vista do colega?",
        "options": [
          "That’s a fair concern.",
          "That is your problem.",
          "You are wrong about everything."
        ],
        "correct": 0,
        "why": "A expressão valida a preocupação sem necessariamente concordar com a conclusão."
      },
      {
        "question": "Complete: “I wanted to reduce coupling, ___ increase abstraction.”",
        "options": [
          "even though",
          "rather than",
          "as soon as"
        ],
        "correct": 1,
        "why": "Rather than contrapõe objetivos."
      },
      {
        "question": "Qual frase promove alinhamento?",
        "options": [
          "My solution is superior.",
          "We should stop discussing.",
          "Let’s compare the options against agreed criteria."
        ],
        "correct": 2,
        "why": "Critérios acordados deslocam o debate para evidências."
      }
    ],
    "prompt": "Responda a uma crítica sobre sua solução com empatia, racional e proposta de avaliação conjunta.",
    "model": "That’s a fair concern. I introduced the separation to make testing easier, rather than to add complexity. I’m open to simplifying it. Let’s compare both approaches against our testing and maintenance requirements.",
    "check": [
      "Reconhecer a preocupação",
      "Explicar intenção",
      "Mostrar abertura",
      "Propor avaliação"
    ]
  },
  {
    "id": "c1-story",
    "level": "C1",
    "category": "Vida cotidiana",
    "title": "Narrando uma experiência",
    "english": "Telling a compelling story",
    "time": 14,
    "scene": "Em uma conversa, você conta sobre uma decisão difícil que mudou sua forma de aprender ou trabalhar.",
    "goal": "Construir uma narrativa com perspectiva e reflexão.",
    "dialog": [
      [
        "Friend",
        "What was a turning point in your career?",
        "Qual foi um ponto de virada na sua carreira?"
      ],
      [
        "You",
        "I had been taking evening classes before I started my first design job.",
        "Eu fazia aulas noturnas antes de começar meu primeiro trabalho de design."
      ],
      [
        "Friend",
        "What did you learn from that experience?",
        "O que aprendeu?"
      ],
      [
        "You",
        "Looking back, I realize that persistence mattered just as much as technical knowledge.",
        "Olhando para trás, percebo que persistência importou tanto quanto conhecimento técnico."
      ]
    ],
    "phrases": [
      [
        "A turning point",
        "Um ponto de virada"
      ],
      [
        "Looking back…",
        "Olhando para trás…"
      ],
      [
        "It taught me that…",
        "Isso me ensinou que…"
      ]
    ],
    "tip": [
      "Past perfect continuous (had been + -ing) situa uma atividade anterior a outro evento passado.",
      "Use conectores temporais e uma reflexão para construir uma história coerente."
    ],
    "questions": [
      {
        "question": "Qual estrutura descreve uma ação que ocorria antes de outra no passado?",
        "options": [
          "I had been studying before I got the job.",
          "I study before I get the job.",
          "I have studied tomorrow."
        ],
        "correct": 0,
        "why": "Had been studying situa a duração anterior."
      },
      {
        "question": "Qual expressão introduz reflexão retrospectiva?",
        "options": [
          "In advance",
          "Looking back",
          "At random"
        ],
        "correct": 1,
        "why": "Looking back significa refletir sobre o passado."
      },
      {
        "question": "Qual fechamento traz reflexão?",
        "options": [
          "That is the story.",
          "I went to work.",
          "It taught me that consistent practice matters."
        ],
        "correct": 2,
        "why": "It taught me that sintetiza o aprendizado."
      }
    ],
    "prompt": "Conte um desafio pessoal ou profissional com começo, virada e aprendizado.",
    "model": "I had been studying technology for years before I got my first development role. At first, it was difficult to connect theory with real projects. Once I started solving business problems, my perspective changed. Looking back, I realize that persistence and curiosity were essential.",
    "check": [
      "Contexto anterior",
      "Desafio",
      "Mudança",
      "Reflexão"
    ]
  },
  {
    "id": "c2-nuance",
    "level": "C2",
    "category": "Carreira",
    "title": "Negociação de alta complexidade",
    "english": "Navigating competing priorities",
    "time": 16,
    "scene": "Em uma reunião estratégica, duas áreas defendem prioridades incompatíveis. Você precisa reformular as posições para identificar um acordo possível.",
    "goal": "Reformular, negociar nuances e construir consenso.",
    "dialog": [
      [
        "Executive",
        "We cannot afford another delay.",
        "Não podemos nos dar ao luxo de outro atraso."
      ],
      [
        "You",
        "I appreciate the urgency. Nevertheless, accelerating delivery without addressing the underlying risk may prove counterproductive.",
        "Reconheço a urgência. No entanto, acelerar a entrega sem tratar o risco subjacente pode ser contraproducente."
      ],
      [
        "Executive",
        "What would a workable compromise look like?",
        "Como seria um acordo viável?"
      ],
      [
        "You",
        "Rather than framing this as speed versus quality, we could distinguish between reversible and irreversible decisions.",
        "Em vez de enquadrar isso como velocidade versus qualidade, podemos distinguir decisões reversíveis e irreversíveis."
      ]
    ],
    "phrases": [
      [
        "May prove counterproductive",
        "Pode se revelar contraproducente"
      ],
      [
        "A workable compromise",
        "Um acordo viável"
      ],
      [
        "Rather than framing this as…",
        "Em vez de apresentar isso como…"
      ]
    ],
    "tip": [
      "May prove + adjetivo significa que algo pode se revelar daquela forma.",
      "Reformular um conflito permite sair de uma falsa dicotomia e alinhar interesses."
    ],
    "questions": [
      {
        "question": "Qual resposta reformula a tensão de forma construtiva?",
        "options": [
          "Quality is always more important.",
          "Rather than treating speed and quality as opposites, let’s identify which decisions are reversible.",
          "Just release everything."
        ],
        "correct": 1,
        "why": "A reformulação substitui o conflito binário por um critério de decisão."
      },
      {
        "question": "“May prove counterproductive” sugere…",
        "options": [
          "uma consequência possivelmente contrária ao objetivo",
          "uma certeza sobre o resultado",
          "um benefício garantido"
        ],
        "correct": 0,
        "why": "Prove pode significar revelar-se/mostrar-se."
      },
      {
        "question": "Qual conector introduz contraste formal?",
        "options": [
          "Meanwhile",
          "Similarly",
          "Nevertheless"
        ],
        "correct": 2,
        "why": "Nevertheless expressa contraste com a afirmação anterior."
      }
    ],
    "prompt": "Reformule um conflito de prioridades e proponha um acordo que reconheça ambos os lados.",
    "model": "I appreciate the need to deliver quickly. Equally, we should not underestimate the downstream risk of premature release. Rather than framing this as an either-or choice, I propose prioritizing reversible changes while requiring additional checks for high-impact decisions.",
    "check": [
      "Reconhecer interesses",
      "Expressar risco com nuance",
      "Reformular o conflito",
      "Propor compromisso"
    ]
  },
  {
    "id": "c2-register",
    "level": "C2",
    "category": "Tecnologia",
    "title": "Mudança de registro",
    "english": "Adapting your communication",
    "time": 15,
    "scene": "Você precisa explicar o mesmo problema de integração primeiro a um executivo e depois a um engenheiro, ajustando vocabulário, precisão e quantidade de detalhes.",
    "goal": "Adaptar registro e transmitir a mesma informação com clareza.",
    "dialog": [
      [
        "Executive",
        "What is the business impact of the integration failure?",
        "Qual é o impacto no negócio da falha de integração?"
      ],
      [
        "You",
        "Some transactions have not been reconciled, which means the operations team needs to verify them manually.",
        "Algumas transações não foram conciliadas, portanto a equipe operacional precisa verificá-las manualmente."
      ],
      [
        "Engineer",
        "What exactly do we know about the failure?",
        "O que sabemos exatamente sobre a falha?"
      ],
      [
        "You",
        "The downstream status remains unchanged for a subset of records. We have yet to determine whether the update was lost or rejected during processing.",
        "O status no sistema downstream permanece inalterado para parte dos registros. Ainda precisamos determinar se a atualização foi perdida ou rejeitada no processamento."
      ]
    ],
    "phrases": [
      [
        "A subset of records",
        "Um subconjunto de registros"
      ],
      [
        "We have yet to determine…",
        "Ainda precisamos determinar…"
      ],
      [
        "Reconciled transactions",
        "Transações conciliadas"
      ]
    ],
    "tip": [
      "Have yet to + verbo enfatiza que uma ação ou confirmação ainda está pendente.",
      "A comunicação executiva prioriza impacto, decisão e risco; a técnica prioriza evidência, mecanismos e incerteza."
    ],
    "questions": [
      {
        "question": "Qual frase é mais apropriada para um executivo?",
        "options": [
          "The deserializer may reject an invalid payload.",
          "Some records require manual verification, which delays processing.",
          "The stack trace indicates a null pointer."
        ],
        "correct": 1,
        "why": "Relaciona diretamente a falha ao impacto operacional."
      },
      {
        "question": "Qual expressão indica conclusão ainda não alcançada?",
        "options": [
          "We have yet to determine the cause.",
          "We determined everything.",
          "We yet will determined."
        ],
        "correct": 0,
        "why": "Have yet to + verbo base."
      },
      {
        "question": "Qual resposta técnica distingue hipótese e evidência?",
        "options": [
          "The external API definitely broke.",
          "The workflow is broken.",
          "We observed unchanged statuses; we’re investigating whether the update was rejected."
        ],
        "correct": 2,
        "why": "Separa observação de hipótese."
      }
    ],
    "prompt": "Explique o mesmo problema de forma diferente para um executivo e um engenheiro.",
    "model": "Executive: Some transactions require manual verification, which may delay operations. Engineer: We observed unchanged downstream statuses in a subset of records. We have yet to establish whether an update failed validation or was never received.",
    "check": [
      "Impacto para executivo",
      "Evidência para engenheiro",
      "Incerteza explícita",
      "Registro apropriado"
    ]
  },
  {
    "id": "c2-debate",
    "level": "C2",
    "category": "Vida cotidiana",
    "title": "Argumentação sofisticada",
    "english": "Challenging an assumption",
    "time": 16,
    "scene": "Em um debate, alguém diz que novas tecnologias sempre melhoram a produtividade. Você quer questionar a premissa com um argumento estruturado e sem simplificações.",
    "goal": "Questionar premissas, qualificar argumentos e sintetizar perspectivas.",
    "dialog": [
      [
        "Speaker",
        "New technology inevitably makes us more productive.",
        "Novas tecnologias inevitavelmente nos tornam mais produtivos."
      ],
      [
        "You",
        "That claim presupposes that time saved on individual tasks translates into overall productivity gains.",
        "Essa afirmação pressupõe que o tempo economizado em tarefas individuais se converta em ganhos gerais de produtividade."
      ],
      [
        "Speaker",
        "Isn’t that generally the case?",
        "Não é geralmente assim?"
      ],
      [
        "You",
        "Not necessarily. The benefits may be offset by increased coordination, verification or training costs. A more meaningful assessment would account for those factors.",
        "Não necessariamente. Os benefícios podem ser compensados por custos maiores de coordenação, verificação ou treinamento. Uma avaliação mais significativa consideraria esses fatores."
      ]
    ],
    "phrases": [
      [
        "That claim presupposes…",
        "Essa afirmação pressupõe…"
      ],
      [
        "May be offset by…",
        "Pode ser compensado por…"
      ],
      [
        "A more meaningful assessment…",
        "Uma avaliação mais significativa…"
      ]
    ],
    "tip": [
      "Presuppose identifica uma premissa implícita; offset indica compensar um ganho ou perda.",
      "Evite rejeitar uma afirmação inteira quando pode delimitar em que condições ela é válida."
    ],
    "questions": [
      {
        "question": "Como identificar uma premissa implícita?",
        "options": [
          "That claim presupposes that faster tasks lead to overall gains.",
          "That claim is quite new.",
          "That claim is clear."
        ],
        "correct": 0,
        "why": "Presupposes aponta uma suposição anterior."
      },
      {
        "question": "Qual frase indica que ganhos podem ser anulados por custos?",
        "options": [
          "The benefits are added by costs.",
          "The benefits may be offset by verification costs.",
          "The benefits must be ignored."
        ],
        "correct": 1,
        "why": "Offset significa contrabalançar/compensar."
      },
      {
        "question": "Qual fechamento é mais nuançado?",
        "options": [
          "Technology is always bad.",
          "Everyone is right.",
          "The impact depends on how the gains and indirect costs are measured."
        ],
        "correct": 2,
        "why": "Reconhece condições e critérios de avaliação."
      }
    ],
    "prompt": "Questione uma afirmação ampla sobre tecnologia usando uma premissa, contraponto e conclusão qualificada.",
    "model": "The assertion that automation necessarily improves productivity presupposes that the time saved exceeds its indirect costs. In some cases, verification and coordination may offset those gains. A more meaningful assessment would therefore consider the entire workflow rather than individual tasks in isolation.",
    "check": [
      "Identificar premissa",
      "Desenvolver contraponto",
      "Qualificar conclusão"
    ]
  }
];
export const LEVELS: [Level,string,string][] = [
  [
    "A1",
    "Iniciante",
    "Apresente-se, peça informações e use frases essenciais."
  ],
  [
    "A2",
    "Básico",
    "Resolva situações cotidianas com mais independência."
  ],
  [
    "B1",
    "Intermediário",
    "Conte experiências, explique problemas e sustente conversas."
  ],
  [
    "B2",
    "Intermediário avançado",
    "Argumente, negocie e converse com naturalidade."
  ],
  [
    "C1",
    "Avançado",
    "Comunique ideias complexas com precisão e flexibilidade."
  ],
  [
    "C2",
    "Proficiente",
    "Domine nuances, registros e comunicação sofisticada."
  ]
];
export const DESCRIPTIONS: Record<string,string> = {
  "a1-intro": "I am in an English class. A new student says hello. I want to introduce myself and ask his name.",
  "a1-cafe": "I am at a coffee shop. I want a coffee and a sandwich. I ask for the price.",
  "a1-gym": "I am at a jiu-jitsu gym. I am a white belt. I want to join the class and ask what time it starts.",
  "a2-hotel": "I have just arrived at a hotel. I have a reservation under my name. I need to check in, ask about breakfast and find out when I need to check out.",
  "a2-routine": "My friend wants to know about my routine. I work during the week and usually train after work. I try to study English every day.",
  "a2-support": "The application is not working, and I can’t open it. I tried restarting my computer. I need to contact support and explain what happened.",
  "b1-interview": "I’m preparing for an interview for a software development position. The recruiter wants to understand my experience. I should describe a relevant project, explain my responsibilities and give an example of its impact.",
  "b1-meeting": "I’m attending a daily team meeting. My lead is asking about yesterday’s work and today’s plans. I need to summarize my progress and mention any blockers clearly.",
  "b1-travel": "My flight has been delayed and I may miss a connecting flight. I need to speak to an agent, explain my situation and find out whether I can be rebooked.",
  "b2-bug": "During a client meeting, a discrepancy between two systems has been raised. I need to explain the observed impact without jumping to conclusions. I would investigate the synchronization process and communicate the next steps.",
  "b2-negotiation": "The client has requested an additional feature within a tight deadline. The main challenge is balancing scope, quality and time. I would clarify the priorities and propose a phased delivery plan.",
  "b2-opinion": "A colleague argues that AI will replace developers. I would acknowledge the potential for automation while explaining that software development also requires judgment, communication and understanding business needs.",
  "c1-stakeholder": "The stakeholders are considering a low-cost implementation that may lead to higher maintenance costs later. I would present the trade-offs in accessible language, identify the conditions under which the approach makes sense and agree on measurable criteria for revisiting the decision.",
  "c1-conflict": "A disagreement has emerged over the complexity of my proposed code changes. Instead of defending my approach unconditionally, I would acknowledge the concern, explain the rationale behind the design and invite my colleague to compare alternatives against objective criteria.",
  "c1-story": "In an informal conversation, I have been asked to describe a turning point in my career. I would establish the background, explain the challenge that prompted a change in perspective and reflect on what I learned from the experience.",
  "c2-nuance": "The leadership team is facing competing demands for rapid delivery and risk mitigation. Rather than treating the priorities as mutually exclusive, I would identify where an accelerated release is reversible and where additional scrutiny is indispensable, with a view to finding a workable compromise.",
  "c2-register": "A reconciliation issue needs to be communicated to two distinct audiences. I would prioritize the operational consequences and decision-making implications when speaking to executives, while providing engineers with precise observations, unresolved hypotheses and the evidence needed to guide further investigation.",
  "c2-debate": "A participant has made a sweeping assertion about the benefits of technological progress. I would challenge the underlying premise by distinguishing efficiency at the individual-task level from productivity across the entire workflow, recognizing that apparent gains may be offset by additional coordination and verification costs."
};
