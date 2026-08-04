# PlanejAI

PlanejAI é uma aplicação web feita como projeto de estudo durante um bootcamp da DIO. A ideia do projeto é ajudar uma pessoa a planejar uma meta financeira, calcular quanto precisa guardar por mês e receber uma análise personalizada com apoio de inteligência artificial.

Este repositório faz parte da minha jornada de aprendizado em desenvolvimento front-end. O foco foi praticar React, TypeScript, componentização, rotas, estilos, armazenamento local e consumo de uma API externa.

## O que o projeto faz

O usuário preenche um formulário em etapas com informações sobre renda mensal, gastos fixos, dívidas, objetivo financeiro, valor da meta e prazo desejado.

Com esses dados, a aplicação mostra um resumo da simulação e calcula o valor aproximado que precisa ser economizado por mês para alcançar a meta dentro do prazo informado.

O projeto também usa a API do Gemini para gerar uma análise com sugestões, diagnóstico financeiro, ideias de renda extra, possibilidades de investimento e uma mensagem de motivação.

## Funcionalidades

- Formulário em etapas para montar a simulação.
- Cálculo da economia mensal necessária.
- Tela de resultado com resumo financeiro.
- Geração de análise personalizada com inteligência artificial.
- Salvamento das simulações no navegador.
- Componentes reutilizáveis.
- Suporte a tema claro e escuro.
- Interface responsiva.

## Tecnologias utilizadas

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Lucide React
- Gemini API
- ESLint
- Prettier

## Como rodar o projeto

Baixe o repositório:

```bash
git clone https://github.com/seu-usuario/planejai.git
```

Entre na pasta do projeto:

```bash
cd planejai
```

Instale as dependências:

```bash
npm install
```

Crie um arquivo chamado `.env` na raiz do projeto usando o `.env.example` como base:

```env
VITE_GEMINI_API_KEY=sua_chave_da_api_gemini
```

Depois, inicie o servidor de desenvolvimento:

```bash
npm run dev
```

## Comandos úteis

Iniciar o projeto em modo de desenvolvimento:

```bash
npm run dev
```

Gerar a versão final do projeto:

```bash
npm run build
```

Verificar problemas de padronização no código:

```bash
npm run lint
```

Formatar os arquivos do projeto:

```bash
npm run format
```

## Observação

Este projeto foi desenvolvido com fins educacionais durante um bootcamp da DIO. Ele não tem o objetivo de substituir uma consultoria financeira profissional, mas sim demonstrar aprendizado e prática com tecnologias modernas de desenvolvimento web.
