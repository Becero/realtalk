import type { ChoiceQuestion } from '../core/models';
export const EXAMS: Record<string,ChoiceQuestion[]> = {
  "a1-intro": [
    {
      "question": "At a new class, someone says: “Hello! I’m Olivia.” What is a natural reply?",
      "options": [
        "Nice to meet you, Olivia.",
        "I’m a coffee.",
        "Where is the train?"
      ],
      "correct": 0,
      "why": "Nice to meet you é a resposta natural a uma apresentação."
    },
    {
      "question": "Complete: My brother works ___ a nurse.",
      "options": [
        "for",
        "as",
        "on"
      ],
      "correct": 1,
      "why": "Work as + profissão."
    }
  ],
  "a1-cafe": [
    {
      "question": "The server asks “For here or to go?” You want to eat at the café.",
      "options": [
        "To go.",
        "For here, please.",
        "Good night."
      ],
      "correct": 1,
      "why": "For here significa consumir no local."
    },
    {
      "question": "Choose the polite request.",
      "options": [
        "I want water now.",
        "I have water?",
        "I’d like some water, please."
      ],
      "correct": 2,
      "why": "I’d like é uma forma educada de pedir."
    }
  ],
  "a1-gym": [
    {
      "question": "A coach says the class starts at nine. What information did you get?",
      "options": [
        "The time of the class.",
        "The price of the class.",
        "The coach’s name."
      ],
      "correct": 0,
      "why": "Starts at nine indica o horário."
    },
    {
      "question": "Complete: What time ___ the training start?",
      "options": [
        "is",
        "do",
        "does"
      ],
      "correct": 2,
      "why": "Does + verbo base para sujeito singular."
    }
  ],
  "a2-hotel": [
    {
      "question": "You booked a room under your surname. At reception, what should you say?",
      "options": [
        "I have a reservation under my name.",
        "I live under the hotel.",
        "I booked a breakfast yesterday."
      ],
      "correct": 0,
      "why": "Under my name informa em nome de quem foi reservada."
    },
    {
      "question": "Choose the polite request for an extra towel.",
      "options": [
        "You give me a towel.",
        "Could I have an extra towel, please?",
        "I am a towel."
      ],
      "correct": 1,
      "why": "Could I have é um pedido cortês."
    }
  ],
  "a2-routine": [
    {
      "question": "“I sometimes study before work.” What does sometimes mean?",
      "options": [
        "Always.",
        "Never.",
        "On some occasions."
      ],
      "correct": 2,
      "why": "Sometimes = às vezes."
    },
    {
      "question": "Choose the correct sentence about a plan for tomorrow.",
      "options": [
        "I going to visit my friend.",
        "I’m going to visit my friend.",
        "I went to visit tomorrow."
      ],
      "correct": 1,
      "why": "Be going to + verbo base."
    }
  ],
  "a2-support": [
    {
      "question": "“The login page stopped working yesterday.” What information is most useful to ask next?",
      "options": [
        "Did you try signing in again?",
        "What is your favorite movie?",
        "Are you at a hotel?"
      ],
      "correct": 0,
      "why": "Pergunte sobre tentativas de resolver o problema."
    },
    {
      "question": "Complete: I tried ___ the password, but it didn’t help.",
      "options": [
        "reset",
        "resetting",
        "resetted"
      ],
      "correct": 1,
      "why": "Try + gerúndio para uma tentativa de solução."
    }
  ],
  "b1-interview": [
    {
      "question": "The interviewer asks “What was the outcome of your work?” Which answer best explains impact?",
      "options": [
        "I used three tools.",
        "I attended meetings.",
        "The change reduced the time needed to verify records."
      ],
      "correct": 2,
      "why": "Outcome é o resultado obtido."
    },
    {
      "question": "Complete: I’ve worked in this field ___ three years.",
      "options": [
        "since",
        "for",
        "until"
      ],
      "correct": 1,
      "why": "For indica duração."
    }
  ],
  "b1-meeting": [
    {
      "question": "A teammate says “I’m blocked until the API is available.” What does that mean?",
      "options": [
        "Their work is waiting on an external dependency.",
        "They have finished their task.",
        "They are planning a vacation."
      ],
      "correct": 0,
      "why": "Blocked indica um impedimento."
    },
    {
      "question": "Complete: Yesterday, I ___ the tests and opened a pull request.",
      "options": [
        "run",
        "ran",
        "running"
      ],
      "correct": 1,
      "why": "Ran é passado simples de run."
    }
  ],
  "b1-travel": [
    {
      "question": "Your train is cancelled and a staff member offers a bus instead. What could you ask?",
      "options": [
        "Can you confirm the bus arrival time?",
        "Why do you have a passport?",
        "I want the bus to cancel."
      ],
      "correct": 0,
      "why": "Confirmar a alternativa e seu horário ajuda a resolver o imprevisto."
    },
    {
      "question": "Complete: I ___ miss my connection if the delay continues.",
      "options": [
        "did",
        "might",
        "have"
      ],
      "correct": 1,
      "why": "Might expressa possibilidade."
    }
  ],
  "b2-bug": [
    {
      "question": "The logs show that some requests timed out, but no cause has been confirmed. Which update is appropriate?",
      "options": [
        "The provider definitely caused everything.",
        "The timeouts may be related to the issue; we are investigating.",
        "There is no need to investigate."
      ],
      "correct": 1,
      "why": "May be related comunica uma hipótese sem afirmar a causa."
    },
    {
      "question": "Complete: We ___ have missed an update, but we need more evidence.",
      "options": [
        "may",
        "mustn’t",
        "can’t to"
      ],
      "correct": 0,
      "why": "May have + particípio expressa hipótese no passado."
    }
  ],
  "b2-negotiation": [
    {
      "question": "A customer asks for two additional features by tomorrow. What is a productive response?",
      "options": [
        "I’d recommend prioritizing the critical feature and scheduling the rest.",
        "We can promise everything.",
        "You should stop asking."
      ],
      "correct": 0,
      "why": "Oferecer prioridade e alternativa alinha expectativas."
    },
    {
      "question": "Complete: If we limit the changes, we ___ meet the deadline.",
      "options": [
        "had",
        "can",
        "would have"
      ],
      "correct": 1,
      "why": "If + presente + can indica possibilidade realista."
    }
  ],
  "b2-opinion": [
    {
      "question": "A colleague says automation solves every problem. What response acknowledges the claim but adds nuance?",
      "options": [
        "I see your point, but some tasks still require human judgment.",
        "You have no idea.",
        "Automation always fails."
      ],
      "correct": 0,
      "why": "A resposta reconhece e contrapõe de forma construtiva."
    },
    {
      "question": "Complete: ___ automation can save time, it may introduce verification costs.",
      "options": [
        "Because",
        "Although",
        "Therefore"
      ],
      "correct": 1,
      "why": "Although introduz concessão."
    }
  ],
  "c1-stakeholder": [
    {
      "question": "A cheaper design will require substantial future maintenance. What is the clearest recommendation?",
      "options": [
        "Choose the cheapest option without conditions.",
        "Present the initial savings alongside future maintenance costs.",
        "Discuss only technical details."
      ],
      "correct": 1,
      "why": "Trade-offs devem incluir benefícios e custos."
    },
    {
      "question": "Complete: We can adopt the approach, ___ that we agree on measurable limits.",
      "options": [
        "provided",
        "due",
        "whereas"
      ],
      "correct": 0,
      "why": "Provided that estabelece condição."
    }
  ],
  "c1-conflict": [
    {
      "question": "A colleague feels their feedback was ignored. Which reply best preserves collaboration?",
      "options": [
        "Your feedback is not relevant.",
        "That is a fair concern; let’s review the options against our criteria.",
        "We are finished discussing."
      ],
      "correct": 1,
      "why": "Reconhecer a preocupação e revisar critérios é diplomático."
    },
    {
      "question": "Complete: My intention was to simplify the workflow, ___ than add another layer.",
      "options": [
        "instead",
        "rather",
        "other"
      ],
      "correct": 1,
      "why": "Rather than introduz contraste de intenção."
    }
  ],
  "c1-story": [
    {
      "question": "“Looking back, I realized that the setback had taught me to ask for help.” What does the sentence emphasize?",
      "options": [
        "The event was never difficult.",
        "An earlier experience led to a later reflection.",
        "The speaker refuses to reflect."
      ],
      "correct": 1,
      "why": "Looking back introduz perspectiva retrospectiva."
    },
    {
      "question": "Complete: I ___ been preparing for months before the opportunity arrived.",
      "options": [
        "had",
        "have",
        "will have"
      ],
      "correct": 0,
      "why": "Had been + gerúndio expressa atividade anterior a outro momento passado."
    }
  ],
  "c2-nuance": [
    {
      "question": "A director treats risk and speed as mutually exclusive. Which answer reframes the issue?",
      "options": [
        "Speed and risk never interact.",
        "Rather than choosing one over the other, we should separate reversible decisions from irreversible ones.",
        "We must disregard risk."
      ],
      "correct": 1,
      "why": "Reformular permite identificar um compromisso."
    },
    {
      "question": "Complete: Rushing an irreversible decision may prove ___.",
      "options": [
        "counterproductive",
        "counterproductively",
        "counterproductiveness"
      ],
      "correct": 0,
      "why": "May prove + adjetivo."
    }
  ],
  "c2-register": [
    {
      "question": "A senior executive asks about a data mismatch. Which response best matches the audience?",
      "options": [
        "The serializer encountered an exception in a nested object.",
        "Some records need manual validation, delaying operations.",
        "The stack trace begins at line 36."
      ],
      "correct": 1,
      "why": "Registro executivo prioriza impacto e consequências."
    },
    {
      "question": "Complete: We have yet ___ whether the message was processed.",
      "options": [
        "determined",
        "determining",
        "to determine"
      ],
      "correct": 2,
      "why": "Have yet to + verbo indica decisão pendente."
    }
  ],
  "c2-debate": [
    {
      "question": "“The apparent gains may be offset by indirect costs.” What is the implied qualification?",
      "options": [
        "The net gain could be smaller than it appears.",
        "Every cost is irrelevant.",
        "Productivity must have doubled."
      ],
      "correct": 0,
      "why": "Offset indica compensar, reduzindo ganhos líquidos."
    },
    {
      "question": "Complete: The argument is valid only insofar ___ its assumptions are justified.",
      "options": [
        "as",
        "that",
        "to"
      ],
      "correct": 0,
      "why": "Insofar as delimita a validade de uma afirmação."
    }
  ]
};
