import type { Level, Task } from '../core/models';
export const DIAGNOSTIC_BASE: Record<Level,Task[]> = {
  "A1": [
    {
      "type": "choice",
      "skill": "Compreensão",
      "text": "Hi, I’m Ben. I live in London, but I work in Oxford. I take the train every morning.",
      "question": "Onde Ben trabalha?",
      "options": [
        "Em Oxford",
        "Em Londres",
        "Em casa"
      ],
      "correct": 0,
      "why": "I work in Oxford indica o local de trabalho."
    },
    {
      "type": "listen",
      "skill": "Escuta",
      "audio": "The class starts at seven o’clock in the evening.",
      "question": "A que horas começa a aula?",
      "options": [
        "7h da manhã",
        "7h da noite",
        "8h da noite"
      ],
      "correct": 1,
      "why": "Seven o’clock in the evening = sete da noite."
    },
    {
      "type": "write",
      "skill": "Produção escrita",
      "question": "Escreva em inglês: “Eu sou do Brasil.”",
      "answer": "I am from Brazil.",
      "variants": [
        "I'm from Brazil"
      ],
      "why": "Use I am + from para indicar origem."
    }
  ],
  "A2": [
    {
      "type": "choice",
      "skill": "Compreensão",
      "text": "I usually walk to work, but yesterday it was raining, so I took the bus.",
      "question": "Por que a pessoa foi de ônibus ontem?",
      "options": [
        "Porque estava chovendo",
        "Porque se atrasou",
        "Porque mudou de emprego"
      ],
      "correct": 0,
      "why": "It was raining apresenta o motivo."
    },
    {
      "type": "listen",
      "skill": "Escuta",
      "audio": "Your room is ready, and breakfast is included. Check-out is at eleven.",
      "question": "Qual informação foi dada?",
      "options": [
        "O quarto ainda não está pronto",
        "O café da manhã está incluído",
        "A saída é às dez"
      ],
      "correct": 1,
      "why": "Breakfast is included."
    },
    {
      "type": "write",
      "skill": "Produção escrita",
      "question": "Escreva em inglês: “Eu fui à academia ontem.”",
      "answer": "I went to the gym yesterday.",
      "variants": [
        "Yesterday I went to the gym",
        "I went to a gym yesterday"
      ],
      "why": "Went é o passado irregular de go."
    }
  ],
  "B1": [
    {
      "type": "choice",
      "skill": "Compreensão",
      "text": "I applied for the position because I wanted to work on international projects. Although the interview was challenging, the recruiter offered me a second interview.",
      "question": "O que aconteceu após a entrevista?",
      "options": [
        "O candidato desistiu",
        "O recrutador ofereceu uma segunda entrevista",
        "O candidato foi contratado imediatamente"
      ],
      "correct": 1,
      "why": "Offered me a second interview = ofereceu uma segunda entrevista."
    },
    {
      "type": "listen",
      "skill": "Escuta",
      "audio": "I’ve been working on the integration since Monday, but I’m still waiting for feedback from the testing team.",
      "question": "Qual é o impedimento?",
      "options": [
        "A integração não começou",
        "A equipe espera aprovação do candidato",
        "Ainda falta o retorno da equipe de testes"
      ],
      "correct": 2,
      "why": "Still waiting for feedback indica dependência pendente."
    },
    {
      "type": "write",
      "skill": "Produção escrita",
      "question": "Traduza usando present perfect: “Eu trabalho aqui desde 2024.”",
      "answer": "I have worked here since 2024.",
      "variants": [
        "I have been working here since 2024",
        "I’ve worked here since 2024",
        "I’ve been working here since 2024"
      ],
      "why": "Since liga o ponto inicial à situação atual."
    }
  ],
  "B2": [
    {
      "type": "choice",
      "skill": "Compreensão",
      "text": "The new feature was initially expected to reduce processing time. However, the team discovered that manual verification was still necessary, which limited the overall improvement.",
      "question": "Qual foi a limitação?",
      "options": [
        "A melhoria foi limitada pela verificação manual",
        "A equipe decidiu não desenvolver a funcionalidade",
        "A funcionalidade eliminou verificações"
      ],
      "correct": 0,
      "why": "Manual verification was still necessary."
    },
    {
      "type": "listen",
      "skill": "Escuta",
      "audio": "We could meet the deadline if we prioritize the basic feature and postpone the additional reports until the next sprint.",
      "question": "Qual proposta foi feita?",
      "options": [
        "Cancelar os relatórios definitivamente",
        "Priorizar o básico e adiar os relatórios extras",
        "Entregar tudo imediatamente"
      ],
      "correct": 1,
      "why": "Postpone ... until the next sprint = adiar até a próxima sprint."
    },
    {
      "type": "write",
      "skill": "Produção escrita",
      "question": "Forme a frase em inglês usando second conditional: “Se eu tivesse mais tempo, estudaria inglês todos os dias.”",
      "answer": "If I had more time, I would study English every day.",
      "variants": [
        "If I had more time, I'd study English every day",
        "I would study English every day if I had more time",
        "I'd study English every day if I had more time"
      ],
      "why": "If + passado simples, would + verbo base."
    }
  ],
  "C1": [
    {
      "type": "choice",
      "skill": "Compreensão",
      "text": "Although the evidence is compelling, it is premature to conclude that the policy alone caused the improvement. Other factors may have contributed, and further research is warranted.",
      "question": "Qual é a posição do autor?",
      "options": [
        "A política certamente causou a melhora",
        "A evidência é irrelevante",
        "A relação causal ainda não está comprovada"
      ],
      "correct": 2,
      "why": "Premature to conclude expressa cautela quanto à causalidade."
    },
    {
      "type": "listen",
      "skill": "Escuta",
      "audio": "Had we anticipated the downstream impact, we would have adopted a different approach from the outset.",
      "question": "O que o falante implica?",
      "options": [
        "O impacto foi previsto e a abordagem mudou",
        "O impacto não foi previsto; outra abordagem teria sido adotada",
        "A abordagem será alterada amanhã"
      ],
      "correct": 1,
      "why": "Had we anticipated = if we had anticipated; situação contrafactual passada."
    },
    {
      "type": "write",
      "skill": "Produção escrita",
      "question": "Reescreva com inversão condicional, começando por “Had”: If we had known the risks, we would have acted sooner.",
      "answer": "Had we known the risks, we would have acted sooner.",
      "variants": [
        "Had we known the risks, we'd have acted sooner"
      ],
      "why": "No third conditional formal, Had + sujeito + particípio substitui If + sujeito + had."
    }
  ],
  "C2": [
    {
      "type": "choice",
      "skill": "Compreensão",
      "text": "The apparent efficiency gains should not be dismissed, yet they may be offset by indirect costs that the original evaluation failed to capture. The conclusion is therefore contingent on a broader definition of productivity.",
      "question": "Em que condição a conclusão se sustenta?",
      "options": [
        "Somente se os custos indiretos forem ignorados",
        "Depende de uma definição mais ampla de produtividade",
        "Depende de rejeitar os ganhos de eficiência"
      ],
      "correct": 1,
      "why": "Contingent on = dependente de uma condição."
    },
    {
      "type": "listen",
      "skill": "Escuta",
      "audio": "His endorsement was qualified rather than unequivocal; he supported the proposal in principle, but reserved judgment on its implementation.",
      "question": "Qual nuance está presente?",
      "options": [
        "Apoio com ressalvas sobre a execução",
        "Apoio incondicional",
        "Rejeição completa"
      ],
      "correct": 0,
      "why": "Qualified endorsement indica apoio limitado ou condicionado."
    },
    {
      "type": "write",
      "skill": "Produção escrita",
      "question": "Reformule com “were it not for”, mantendo o sentido: Without the support of the team, the project would fail.",
      "answer": "Were it not for the support of the team, the project would fail.",
      "variants": [
        "Were it not for the team's support, the project would fail",
        "Were it not for the support of the team the project would fail",
        "The project would fail were it not for the support of the team"
      ],
      "why": "Were it not for é uma forma condicional formal equivalente a If it were not for."
    }
  ]
};
export const DIAGNOSTIC_EXTRA: Record<Level,Task[]> = {
  "A1": [
    {
      "type": "choice",
      "skill": "Compreensão",
      "text": "My name is Leo. I live in a small apartment with my sister. We have a dog named Max.",
      "question": "Quem mora com Leo?",
      "options": [
        "Seu irmão",
        "Sua irmã",
        "Seu amigo"
      ],
      "correct": 1,
      "why": "My sister significa minha irmã."
    },
    {
      "type": "choice",
      "skill": "Compreensão",
      "text": "Anna works at a restaurant. She starts work at ten in the morning and goes home at four.",
      "question": "Onde Anna trabalha?",
      "options": [
        "Em um hotel",
        "Em uma escola",
        "Em um restaurante"
      ],
      "correct": 2,
      "why": "At a restaurant indica o local de trabalho."
    },
    {
      "type": "listen",
      "skill": "Escuta",
      "audio": "The coffee is three dollars and the sandwich is five dollars.",
      "question": "Quanto custa o sanduíche?",
      "options": [
        "Três dólares",
        "Cinco dólares",
        "Oito dólares"
      ],
      "correct": 1,
      "why": "The sandwich is five dollars."
    },
    {
      "type": "listen",
      "skill": "Escuta",
      "audio": "I have two brothers and one sister.",
      "question": "Quantos irmãos homens tem a pessoa?",
      "options": [
        "Dois",
        "Um",
        "Três"
      ],
      "correct": 0,
      "why": "Two brothers significa dois irmãos homens."
    },
    {
      "type": "write",
      "skill": "Produção escrita",
      "question": "Escreva em inglês: “Meu nome é Lucas.”",
      "answer": "My name is Lucas.",
      "variants": [
        "I'm Lucas",
        "I am Lucas"
      ],
      "why": "My name is + nome."
    },
    {
      "type": "write",
      "skill": "Produção escrita",
      "question": "Escreva em inglês: “Ela é minha amiga.”",
      "answer": "She is my friend.",
      "variants": [
        "She's my friend"
      ],
      "why": "She is indica o verbo ser no feminino."
    }
  ],
  "A2": [
    {
      "type": "choice",
      "skill": "Compreensão",
      "text": "Last Saturday I visited my parents. We cooked lunch together and watched a film in the afternoon. I came home before dinner.",
      "question": "O que a pessoa fez à tarde?",
      "options": [
        "Assistiu a um filme",
        "Preparou o jantar",
        "Foi ao trabalho"
      ],
      "correct": 0,
      "why": "Watched a film significa assistiu a um filme."
    },
    {
      "type": "choice",
      "skill": "Compreensão",
      "text": "My phone battery was almost empty, but I found a charger at the airport. I was able to call my family before I boarded the plane.",
      "question": "Como a pessoa resolveu o problema?",
      "options": [
        "Comprou outro telefone",
        "Encontrou um carregador",
        "Pediu um telefone emprestado"
      ],
      "correct": 1,
      "why": "Found a charger = encontrou um carregador."
    },
    {
      "type": "listen",
      "skill": "Escuta",
      "audio": "The bus leaves in twenty minutes. You can buy your ticket at the machine next to the door.",
      "question": "Onde pode comprar a passagem?",
      "options": [
        "Dentro do ônibus",
        "Em uma máquina perto da porta",
        "No aeroporto"
      ],
      "correct": 1,
      "why": "At the machine next to the door."
    },
    {
      "type": "listen",
      "skill": "Escuta",
      "audio": "I usually work from home on Fridays, but this week I need to go to the office.",
      "question": "O que muda nesta semana?",
      "options": [
        "A pessoa não trabalha na sexta",
        "Ela trabalhará de casa",
        "Ela precisa ir ao escritório"
      ],
      "correct": 2,
      "why": "Need to go to the office indica que precisa ir ao escritório."
    },
    {
      "type": "write",
      "skill": "Produção escrita",
      "question": "Escreva em inglês: “Nós assistimos a um filme ontem.”",
      "answer": "We watched a movie yesterday.",
      "variants": [
        "We watched a film yesterday",
        "Yesterday we watched a movie",
        "Yesterday we watched a film"
      ],
      "why": "Watched é o passado de watch."
    },
    {
      "type": "write",
      "skill": "Produção escrita",
      "question": "Traduza: “Vou estudar inglês amanhã”, usando “going to”.",
      "answer": "I am going to study English tomorrow.",
      "variants": [
        "I'm going to study English tomorrow",
        "Tomorrow I am going to study English",
        "Tomorrow I'm going to study English"
      ],
      "why": "Be going to + verbo para um plano futuro."
    }
  ],
  "B1": [
    {
      "type": "choice",
      "skill": "Compreensão",
      "text": "I used to commute for an hour every day. Since my company introduced remote work, I have been able to spend more time with my family and study after work.",
      "question": "Qual mudança melhorou a rotina da pessoa?",
      "options": [
        "A empresa adotou trabalho remoto",
        "A jornada ficou mais longa",
        "A pessoa mudou de cidade"
      ],
      "correct": 0,
      "why": "Introduced remote work indica a mudança implementada."
    },
    {
      "type": "choice",
      "skill": "Compreensão",
      "text": "The team missed the original deadline because a key requirement changed. Instead of rushing, they agreed to release the most important features first and complete the rest later.",
      "question": "Como a equipe lidou com o atraso?",
      "options": [
        "Cancelou todas as funcionalidades",
        "Priorizou as mais importantes",
        "Continuou sem mudar o plano"
      ],
      "correct": 1,
      "why": "Release the most important features first indica priorização."
    },
    {
      "type": "listen",
      "skill": "Escuta",
      "audio": "I had already submitted my application when I realized that I had attached the wrong document.",
      "question": "Que problema ocorreu?",
      "options": [
        "A inscrição não foi enviada",
        "O prazo foi prorrogado",
        "Foi anexado o documento errado"
      ],
      "correct": 2,
      "why": "Attached the wrong document = anexou o documento errado."
    },
    {
      "type": "listen",
      "skill": "Escuta",
      "audio": "The tickets sold out before we arrived, so we decided to explore the city instead.",
      "question": "O que fizeram em vez do plano original?",
      "options": [
        "Exploraram a cidade",
        "Compraram os ingressos",
        "Voltaram antes de chegar"
      ],
      "correct": 0,
      "why": "Explore the city instead indica a alternativa escolhida."
    },
    {
      "type": "write",
      "skill": "Produção escrita",
      "question": "Traduza usando present perfect: “Eu conheço Ana há cinco anos.”",
      "answer": "I have known Ana for five years.",
      "variants": [
        "I've known Ana for five years"
      ],
      "why": "Have known + for indica uma situação que continua até o presente."
    },
    {
      "type": "write",
      "skill": "Produção escrita",
      "question": "Traduza: “Eu estava trabalhando quando você ligou.”",
      "answer": "I was working when you called.",
      "variants": [
        "When you called I was working",
        "I was working when you phoned"
      ],
      "why": "Past continuous para uma ação em andamento interrompida."
    }
  ],
  "B2": [
    {
      "type": "choice",
      "skill": "Compreensão",
      "text": "Although the initial results were encouraging, the researchers decided to repeat the experiment under different conditions. They wanted to ensure that the improvement was not limited to a single group.",
      "question": "Por que repetiram o experimento?",
      "options": [
        "Para verificar se a melhora ocorria em outras condições",
        "Porque os resultados iniciais foram inúteis",
        "Para reduzir o tamanho do grupo"
      ],
      "correct": 0,
      "why": "Ensure the improvement was not limited to a single group: verificar a abrangência do resultado."
    },
    {
      "type": "choice",
      "skill": "Compreensão",
      "text": "The company introduced flexible hours in response to employee feedback. However, some departments struggled to coordinate meetings, so managers agreed to establish shared availability windows.",
      "question": "Qual solução foi adotada?",
      "options": [
        "Eliminar o horário flexível",
        "Definir períodos comuns de disponibilidade",
        "Cancelar as reuniões de todas as equipes"
      ],
      "correct": 1,
      "why": "Shared availability windows são períodos de disponibilidade em comum."
    },
    {
      "type": "listen",
      "skill": "Escuta",
      "audio": "We might have avoided the problem if the instructions had been clearer, but we still need to check exactly what happened.",
      "question": "Qual é a posição de quem fala?",
      "options": [
        "A causa já foi confirmada",
        "A pessoa levanta uma hipótese, mas ainda precisa investigar",
        "O problema não aconteceu"
      ],
      "correct": 1,
      "why": "Might have indica uma hipótese sobre o passado."
    },
    {
      "type": "listen",
      "skill": "Escuta",
      "audio": "The workshop is worthwhile, provided that you can attend all three sessions and complete the follow-up assignment.",
      "question": "Qual é a condição para o workshop valer a pena?",
      "options": [
        "Comparecer a uma aula",
        "Pagar uma taxa extra",
        "Participar das três sessões e completar a atividade posterior"
      ],
      "correct": 2,
      "why": "Provided that estabelece uma condição."
    },
    {
      "type": "write",
      "skill": "Produção escrita",
      "question": "Traduza usando second conditional: “Se eu morasse perto, iria a pé para o trabalho.”",
      "answer": "If I lived nearby, I would walk to work.",
      "variants": [
        "If I lived nearby, I'd walk to work",
        "I would walk to work if I lived nearby",
        "I'd walk to work if I lived nearby",
        "If I lived close by, I would walk to work"
      ],
      "why": "If + passado simples, would + verbo base."
    },
    {
      "type": "write",
      "skill": "Produção escrita",
      "question": "Traduza usando “although”: “Embora estivesse chovendo, nós saímos.”",
      "answer": "Although it was raining, we went out.",
      "variants": [
        "We went out although it was raining",
        "Although it was raining we went outside",
        "Although it was raining we left"
      ],
      "why": "Although introduz uma concessão."
    }
  ],
  "C1": [
    {
      "type": "choice",
      "skill": "Compreensão",
      "text": "The proposed redesign would simplify the user experience, yet it could also introduce dependencies that are difficult to maintain. A phased rollout would allow the team to evaluate those trade-offs before committing to the entire implementation.",
      "question": "Por que o autor recomenda uma implementação em fases?",
      "options": [
        "Para avaliar os impactos e compromissos antes da implementação completa",
        "Porque a proposta foi rejeitada",
        "Porque a manutenção não precisa ser considerada"
      ],
      "correct": 0,
      "why": "A phased rollout permits evaluation before committing."
    },
    {
      "type": "choice",
      "skill": "Compreensão",
      "text": "While the survey provides useful insights, the sample was drawn primarily from existing customers. Consequently, the findings cannot readily be generalized to prospective users without further investigation.",
      "question": "Qual limitação é levantada?",
      "options": [
        "O questionário não foi respondido",
        "A amostra não representa necessariamente potenciais clientes",
        "Clientes existentes foram excluídos"
      ],
      "correct": 1,
      "why": "Sample primarily from existing customers limita a generalização."
    },
    {
      "type": "listen",
      "skill": "Escuta",
      "audio": "No sooner had the new procedure been introduced than several previously overlooked issues came to light.",
      "question": "O que aconteceu logo após introduzir o procedimento?",
      "options": [
        "Problemas não percebidos antes apareceram",
        "O procedimento foi imediatamente removido",
        "Nenhum problema foi encontrado"
      ],
      "correct": 0,
      "why": "Came to light = tornou-se conhecido."
    },
    {
      "type": "listen",
      "skill": "Escuta",
      "audio": "The evidence warrants a cautious response, rather than an outright rejection of the proposal.",
      "question": "Que postura o falante recomenda?",
      "options": [
        "Rejeitar definitivamente",
        "Aprovar sem ressalvas",
        "Responder com cautela, sem rejeitar de imediato"
      ],
      "correct": 2,
      "why": "Rather than an outright rejection contrapõe uma rejeição total."
    },
    {
      "type": "write",
      "skill": "Produção escrita",
      "question": "Reescreva começando por “Not only”: She identified the problem and proposed a solution.",
      "answer": "Not only did she identify the problem, but she also proposed a solution.",
      "variants": [
        "Not only did she identify the problem but she also proposed a solution",
        "Not only did she identify the problem, but also proposed a solution"
      ],
      "why": "Not only no início provoca inversão com did."
    },
    {
      "type": "write",
      "skill": "Produção escrita",
      "question": "Reescreva começando por “Had”: If I had received the message, I would have replied.",
      "answer": "Had I received the message, I would have replied.",
      "variants": [
        "Had I received the message I'd have replied",
        "Had I received the message I would have responded"
      ],
      "why": "Had + sujeito + particípio é a inversão formal da condição passada."
    }
  ],
  "C2": [
    {
      "type": "choice",
      "skill": "Compreensão",
      "text": "The apparent consensus was somewhat misleading: while participants endorsed the general objective, their understanding of the practical implications differed markedly. The agreement was therefore more fragile than it initially appeared.",
      "question": "Qual nuance o autor destaca?",
      "options": [
        "A concordância superficial ocultava diferenças importantes",
        "Todos tinham exatamente a mesma interpretação",
        "O objetivo comum foi rejeitado"
      ],
      "correct": 0,
      "why": "Somewhat misleading e differed markedly indicam aparente consenso com divergências."
    },
    {
      "type": "choice",
      "skill": "Compreensão",
      "text": "The claim that the reform was universally beneficial is untenable without distinguishing between aggregate outcomes and their distribution. An overall improvement can coexist with considerable losses for particular groups.",
      "question": "Qual é o argumento central?",
      "options": [
        "Uma melhora geral garante benefício individual",
        "Os resultados agregados podem ocultar prejuízos específicos",
        "A reforma necessariamente prejudicou todos"
      ],
      "correct": 1,
      "why": "Aggregate outcomes podem coexistir com perdas para determinados grupos."
    },
    {
      "type": "listen",
      "skill": "Escuta",
      "audio": "The recommendation is tenable insofar as the assumptions regarding long-term demand prove accurate.",
      "question": "Qual ressalva foi feita?",
      "options": [
        "A recomendação depende da precisão das hipóteses sobre demanda futura",
        "As hipóteses não têm importância",
        "A recomendação é incondicional"
      ],
      "correct": 0,
      "why": "Insofar as limita a validade à condição apresentada."
    },
    {
      "type": "listen",
      "skill": "Escuta",
      "audio": "Her remarks were deliberately understated, yet the implications were far from trivial.",
      "question": "Qual é o sentido mais preciso?",
      "options": [
        "Os comentários foram exagerados e irrelevantes",
        "A fala foi discreta, mas tinha consequências importantes",
        "As consequências foram completamente insignificantes"
      ],
      "correct": 1,
      "why": "Understated = comedida; far from trivial = nada insignificante."
    },
    {
      "type": "write",
      "skill": "Produção escrita",
      "question": "Reformule com “Were it not for”: Without the additional funding, the research would be impossible.",
      "answer": "Were it not for the additional funding, the research would be impossible.",
      "variants": [
        "The research would be impossible were it not for the additional funding"
      ],
      "why": "Were it not for expressa uma condição hipotética formal."
    },
    {
      "type": "write",
      "skill": "Produção escrita",
      "question": "Reescreva iniciando por “Under no circumstances”: You should not disclose the confidential information under any circumstances.",
      "answer": "Under no circumstances should you disclose the confidential information.",
      "variants": [
        "Under no circumstances should you disclose confidential information"
      ],
      "why": "A expressão negativa inicial exige inversão de should com o sujeito; comunica proibição absoluta."
    }
  ]
};
export const LEGACY_TEST: Task[] = [
  {
    "question": "“Hi, how are you?”",
    "options": [
      "I’m fine, thanks.",
      "I’m from here.",
      "I go tomorrow.",
      "I have 36."
    ],
    "correct": 0,
    "why": "Cumprimentos básicos.",
    "level": "A1",
    "skill": "Compreensão",
    "type": "choice"
  },
  {
    "question": "Complete: She ___ a developer.",
    "options": [
      "am",
      "are",
      "is",
      "be"
    ],
    "correct": 2,
    "why": "She is.",
    "level": "A1",
    "skill": "Estrutura",
    "type": "choice"
  },
  {
    "question": "Você quer perguntar onde fica a estação.",
    "options": [
      "What is station?",
      "Where is the station?",
      "Who is the station?",
      "When station?"
    ],
    "correct": 1,
    "why": "Where pergunta localização.",
    "level": "A1",
    "skill": "Estrutura",
    "type": "choice"
  },
  {
    "level": "A1",
    "skill": "Escuta",
    "type": "listen",
    "audio": "I live near the station.",
    "question": "Onde a pessoa mora?",
    "options": [
      "Perto da estação",
      "No aeroporto",
      "Em um hotel"
    ],
    "correct": 0,
    "why": "Near significa perto de."
  },
  {
    "level": "A1",
    "skill": "Estrutura",
    "type": "choice",
    "question": "I live ___ Brazil.",
    "options": [
      "in",
      "at",
      "from"
    ],
    "correct": 0,
    "why": "In é utilizado para países."
  },
  {
    "question": "“What did you do yesterday?”",
    "options": [
      "I’m at home now.",
      "I will work.",
      "I have a job.",
      "I went to the gym."
    ],
    "correct": 3,
    "why": "Past simple para ontem.",
    "level": "A2",
    "skill": "Compreensão",
    "type": "choice"
  },
  {
    "question": "Complete: There ___ two files on the desk.",
    "options": [
      "are",
      "is",
      "be",
      "has"
    ],
    "correct": 0,
    "why": "There are para plural.",
    "level": "A2",
    "skill": "Estrutura",
    "type": "choice"
  },
  {
    "question": "Você quer pedir ajuda educadamente.",
    "options": [
      "Help now.",
      "I want you help.",
      "Could you help me, please?",
      "You help me?"
    ],
    "correct": 2,
    "why": "Could you…?",
    "level": "A2",
    "skill": "Estrutura",
    "type": "choice"
  },
  {
    "level": "A2",
    "skill": "Escuta",
    "type": "listen",
    "audio": "I asked for a receipt after paying.",
    "question": "O que a pessoa pediu?",
    "options": [
      "Uma reserva",
      "Um recibo",
      "Uma conta bancária"
    ],
    "correct": 1,
    "why": "Receipt é recibo."
  },
  {
    "level": "A2",
    "skill": "Estrutura",
    "type": "choice",
    "question": "She usually ___ to work by bus.",
    "options": [
      "go",
      "going",
      "goes"
    ],
    "correct": 2,
    "why": "He/she/it recebe -s ou -es no presente."
  },
  {
    "question": "I’ve worked here ___ 2024.",
    "options": [
      "for",
      "during",
      "since",
      "from"
    ],
    "correct": 2,
    "why": "Since marca um ponto inicial.",
    "level": "B1",
    "skill": "Compreensão",
    "type": "choice"
  },
  {
    "question": "“I missed the bus because I overslept.” O que aconteceu?",
    "options": [
      "A pessoa chegou cedo.",
      "A pessoa perdeu o ônibus porque acordou tarde.",
      "O ônibus atrasou.",
      "A pessoa não dormiu."
    ],
    "correct": 1,
    "why": "Overslept = dormiu além da hora.",
    "level": "B1",
    "skill": "Estrutura",
    "type": "choice"
  },
  {
    "question": "Qual frase explica um plano futuro?",
    "options": [
      "I am going to review the changes tomorrow.",
      "I reviewed tomorrow.",
      "I’m review the changes.",
      "I going review tomorrow."
    ],
    "correct": 0,
    "why": "Going to + verbo.",
    "level": "B1",
    "skill": "Estrutura",
    "type": "choice"
  },
  {
    "level": "B1",
    "skill": "Escuta",
    "type": "listen",
    "audio": "I have been waiting for almost an hour.",
    "question": "Quanto tempo a pessoa espera?",
    "options": [
      "Cinco minutos",
      "Duas horas",
      "Quase uma hora"
    ],
    "correct": 2,
    "why": "Almost an hour = quase uma hora."
  },
  {
    "level": "B1",
    "skill": "Estrutura",
    "type": "choice",
    "question": "The application stopped working while I ___ a report.",
    "options": [
      "was generating",
      "generate",
      "will generate"
    ],
    "correct": 0,
    "why": "Past continuous descreve uma ação em andamento no passado."
  },
  {
    "question": "If I ___ more time, I would learn another language.",
    "options": [
      "have",
      "will have",
      "had",
      "having"
    ],
    "correct": 2,
    "why": "Second conditional usa passado na condição.",
    "level": "B2",
    "skill": "Compreensão",
    "type": "choice"
  },
  {
    "question": "“The issue might have been caused by a timeout.” Qual é o grau de certeza?",
    "options": [
      "É causa comprovada.",
      "É uma hipótese.",
      "Não aconteceu.",
      "É uma ordem."
    ],
    "correct": 1,
    "why": "Might have indica hipótese passada.",
    "level": "B2",
    "skill": "Estrutura",
    "type": "choice"
  },
  {
    "question": "Choose the natural sentence.",
    "options": [
      "Despite of the delay, we delivered.",
      "Although the delay, we delivered.",
      "Despite we were delayed, we delivered.",
      "Despite the delay, we delivered."
    ],
    "correct": 3,
    "why": "Despite + substantivo.",
    "level": "B2",
    "skill": "Estrutura",
    "type": "choice"
  },
  {
    "level": "B2",
    "skill": "Escuta",
    "type": "listen",
    "audio": "The meeting was postponed because the client was unavailable.",
    "question": "O que aconteceu?",
    "options": [
      "A reunião foi cancelada definitivamente",
      "A reunião foi adiada",
      "O cliente chegou cedo"
    ],
    "correct": 1,
    "why": "Postponed = adiada."
  },
  {
    "level": "B2",
    "skill": "Estrutura",
    "type": "choice",
    "question": "If the issue persists, we ___ need to investigate further.",
    "options": [
      "might",
      "would have",
      "had"
    ],
    "correct": 0,
    "why": "Might expressa possibilidade."
  },
  {
    "question": "“Had we known about the risk, we would have acted sooner.” Meaning?",
    "options": [
      "We knew and acted sooner.",
      "We didn’t know, so we didn’t act sooner.",
      "We will act tomorrow.",
      "We know now and refuse to act."
    ],
    "correct": 1,
    "why": "Inversão no third conditional.",
    "level": "C1",
    "skill": "Compreensão",
    "type": "choice"
  },
  {
    "question": "Choose the most appropriate formal phrasing.",
    "options": [
      "The evidence suggests that further investigation is warranted.",
      "The stuff shows we gotta check it.",
      "Evidence says check now.",
      "The proof means it is done."
    ],
    "correct": 0,
    "why": "Registro formal e inferência cuidadosa.",
    "level": "C1",
    "skill": "Estrutura",
    "type": "choice"
  },
  {
    "question": "“The solution is viable, provided that funding is secured.” What is implied?",
    "options": [
      "Funding is irrelevant.",
      "Funding has been guaranteed.",
      "Viability depends on funding.",
      "The solution has failed."
    ],
    "correct": 2,
    "why": "Provided that estabelece condição.",
    "level": "C1",
    "skill": "Estrutura",
    "type": "choice"
  },
  {
    "level": "C1",
    "skill": "Escuta",
    "type": "listen",
    "audio": "The proposal is feasible, albeit more costly than expected.",
    "question": "O que o falante indica?",
    "options": [
      "A proposta é impossível",
      "É viável, embora seja mais cara",
      "É mais barata que o esperado"
    ],
    "correct": 1,
    "why": "Albeit introduz concessão."
  },
  {
    "level": "C1",
    "skill": "Estrutura",
    "type": "choice",
    "question": "No sooner had we deployed the update ___ the error appeared.",
    "options": [
      "when",
      "then",
      "than"
    ],
    "correct": 2,
    "why": "No sooner… than é uma inversão formal."
  },
  {
    "question": "“The benefits were largely offset by unforeseen costs.” Which interpretation is closest?",
    "options": [
      "Costs were completely predictable.",
      "The benefits increased because of costs.",
      "Costs outweighed every possible benefit.",
      "Unexpected costs substantially reduced the net benefits."
    ],
    "correct": 3,
    "why": "Offset = contrabalançar; largely não significa completamente.",
    "level": "C2",
    "skill": "Compreensão",
    "type": "choice"
  },
  {
    "question": "“His endorsement was qualified.” What does qualified mean in this context?",
    "options": [
      "He was professionally certified.",
      "His support came with reservations or conditions.",
      "His support was enthusiastic and unconditional.",
      "He withdrew his support entirely."
    ],
    "correct": 1,
    "why": "Qualified pode significar limitado, com ressalvas.",
    "level": "C2",
    "skill": "Estrutura",
    "type": "choice"
  },
  {
    "question": "Which statement best challenges an assumption without dismissing it?",
    "options": [
      "The claim is clearly nonsense.",
      "We should accept the claim as given.",
      "The argument is compelling, insofar as its underlying assumptions hold.",
      "The claim is neither a claim nor an argument."
    ],
    "correct": 2,
    "why": "Insofar as delimita o alcance de uma afirmação.",
    "level": "C2",
    "skill": "Estrutura",
    "type": "choice"
  },
  {
    "level": "C2",
    "skill": "Escuta",
    "type": "listen",
    "audio": "The advantages are not inconsiderable, but neither are the associated risks.",
    "question": "Qual interpretação é mais precisa?",
    "options": [
      "Tanto vantagens quanto riscos são significativos",
      "As vantagens são insignificantes",
      "Não há riscos"
    ],
    "correct": 0,
    "why": "Not inconsiderable é uma atenuação que indica algo significativo."
  },
  {
    "level": "C2",
    "skill": "Estrutura",
    "type": "choice",
    "question": "The agreement is binding, ___ the fact that one party expressed reservations.",
    "options": [
      "on account of",
      "notwithstanding",
      "with a view to"
    ],
    "correct": 1,
    "why": "Notwithstanding the fact that introduz concessão, apesar de algo."
  }
];
