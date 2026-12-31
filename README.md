# RealTalk English

Aplicação Angular para estudar inglês em situações reais, do A1 ao C2, com avaliação inicial adaptativa, diálogos, compreensão, escuta, escrita, revisão e progressão por domínio.

## Desenvolvimento local

Requisitos: Node.js 22.12+ ou 24 e npm.

```bash
npm ci
npm start
```

Acesse http://localhost:4200. Para validar e compilar:

```bash
npm test
npm run build
```

O build estático é gerado em `dist/client/`. O roteamento utiliza hash, permitindo hospedagem estática.

## Estrutura

- `src/app/core/`: modelos, serviços, regras de domínio, progresso, avaliação, estudo e recursos do navegador.
- `src/app/data/`: 18 lições, banco de nivelamento de 54 itens e provas por nível.
- `src/app/features/`: telas da aplicação.
- `src/app/shared/`: componentes reutilizáveis.
- `tests/`: testes automatizados de regras de aprendizagem.

## Dados e IA

O perfil é local, não há autenticação remota nem banco de dados nesta versão. O progresso é salvo no navegador em `localStorage`, com a chave `realtalk-course-v2` (compatível com a versão anterior no mesmo domínio). É possível exportar o progresso em JSON nas configurações. Navegadores/dispositivos/domínios diferentes não compartilham o progresso automaticamente.

O tutor usa a API experimental de IA local do navegador, quando disponível. A disponibilidade depende do navegador e do dispositivo; sem suporte, são oferecidos recursos de estudo locais. Não há chave de API no código. O áudio usa síntese de voz do navegador; suporte e vozes variam segundo o dispositivo.

A avaliação de nível é estimativa pedagógica, não certificação CEFR. A escrita objetiva aceita respostas previstas e variantes; a conversação livre permite consultar o modelo e o tutor, sem pontuação automática de pronúncia.

## Progressão

- A avaliação inicial não revela o nível das perguntas.
- Cada lição requer duas rodadas aprovadas (80% de acerto inicial e correção dos erros).
- A prova do nível requer 80% de acerto geral e pelo menos dois acertos em cada grupo de três questões de escuta e escrita.
- Revisões espaçadas reforçam os erros anteriores.
