<a id="top"></a>
<a id="preview-pt"></a>

# Convert Money

<div align="center">

[![Acessar Deploy](https://img.shields.io/badge/Acessar%20Deploy-Github%20Pages-blue?style=for-the-badge)](https://victormartinsd.github.io/convert-money/)
[![Figma Design](https://img.shields.io/badge/Figma%20Design-811?style=for-the-badge&logo=figma&logoColor=white&color=FC4A1A)](https://www.figma.com/design/Q7USa2Y75oNovZ2YU9z88r/Conversor-de-Moedas--Community-?node-id=3-376&p=f&t=HUeHZJXnsYswyaWH-0)
[![📘 Notas de Estudo](https://img.shields.io/badge/%F0%9F%93%98%20Notas%20de%20Estudo-Documenta%C3%A7%C3%A3o-0ea5e9?style=for-the-badge)](./docs/notas-de-estudo.md)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://github.com/VictorMartinsD/convert-money/blob/main/LICENSE)

</div>

<div align="center">

## Sumário | Summary

| Português                                                                | English                                                                        |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------------ |
| [Sobre o Projeto](#-sobre-o-projeto)                                     | [About the Project](#-about-the-project)                                       |
| [Funcionalidades](#-funcionalidades)                                     | [Features](#-features)                                                         |
| [Arquitetura e Decisões Técnicas](#-arquitetura-e-decisões-técnicas)     | [Architecture and Technical Decisions](#-architecture-and-technical-decisions) |
| [Tecnologias e Ferramentas](#-tecnologias-e-ferramentas-análise-técnica) | [Technologies and Tools](#-technologies-and-tools-technical-analysis)          |
| [Como rodar o projeto localmente](#-como-rodar-o-projeto-localmente)     | [How to run locally](#-how-to-run-locally)                                     |
| [Aprendizados](#-aprendizados)                                           | [Learnings](#-learnings)                                                       |

</div>

## 🖼️ Preview

<div align="center">
  <img width="1200" height="630" alt="preview" src="https://github.com/user-attachments/assets/7655022e-d705-4590-85ec-8a57d8bc3505" />
</div>

## 📌 Sobre o Projeto

O Convert Money é uma aplicação front-end de conversão de moedas com atualização bidirecional em tempo real entre dois campos editáveis.

Problema resolvido:

- Evitar manutenção manual de cotações hardcoded e manter conversão funcional mesmo com falha de API.

Objetivo do projeto:

- Fornecer conversão de moedas com resposta imediata na interface, validação de entrada numérica e experiência consistente em desktop e mobile.

Contexto técnico:

- Projeto em HTML, CSS e JavaScript vanilla, com build e ambiente local via Vite.
- Integração com API externa de câmbio para carregar taxas atualizadas.

Abordagem utilizada:

- Conversão entre qualquer par de moedas usando BRL como base intermediária.
- Fluxo orientado a eventos de input/change, com sincronização de estado entre campo de origem e destino.
- Fallback local de taxas para manter funcionalidade quando a API não responde.

## ✨ Funcionalidades

- Conversão bidirecional em tempo real entre dois campos de valor.
- Suporte a vírgula e ponto como separador decimal.
- Normalização e limitação de dígitos para entradas numéricas.
- Carregamento dinâmico de moedas via API externa.
- Ordenação alfabética das moedas por nome localizado em pt-BR.
- Bloqueio de moedas iguais nos dois seletores com modal de aviso.
- Botão de limpar que remove valores e preserva moedas selecionadas.
- Resultado com taxa de referência e conversão formatada.
- Layout responsivo com ajustes para telas pequenas.

## 🏗️ Arquitetura e Decisões Técnicas

Estrutura real do projeto:

- index.html: markup principal, meta tags de SEO/Open Graph/Twitter e carregamento inicial.
- src/css/reset.css: reset base de estilos globais.
- src/css/global.css: layout, campos, modal, botão de limpar e responsividade.
- src/css/index.css: agregador de estilos via import.
- src/js/index.js: fluxo principal de estado, eventos de UI, conversão e integração API.
- src/js/utils.js: utilitários genéricos exportados (não utilizados no fluxo principal atual).
- assets/img: logo, background, favicon, ícones e preview.
- docs/notas-de-estudo.md: documentação técnica detalhada do projeto.
- .husky/pre-commit: hook de pre-commit com lint-staged.

Responsabilidades e separação:

- Interface e estado de conversão centralizados em src/js/index.js.
- Camada de estilos separada por responsabilidade (reset, global e arquivo de entrada de CSS).
- Integração externa acoplada ao bootstrap da aplicação (carregamento inicial das taxas).

Decisões técnicas relevantes:

- Conversão cruzada via BRL para evitar necessidade de matriz completa de pares de moedas.
- Uso de evento input para feedback imediato durante digitação.
- Armazenamento de moeda anterior válida para rollback em seleção inválida.
- Fallback de cotações para resiliência quando a API falha.
- Uso de Intl.NumberFormat e Intl.DisplayNames para localização nativa.

Práticas de engenharia adotadas:

- Prettier para padronização de formato.
- Husky + lint-staged para validação no pre-commit.
- Convenção de scripts para dev/build/preview/check.

Observações sobre componentes/serviços/hooks/testes:

- Componentes: não há arquitetura por componentes (projeto sem framework).
- Serviços: não há camada de serviço separada em arquivo dedicado.
- Hooks: não se aplica (sem React/Vue/Solid).
- Testes automatizados: não existem arquivos de teste no estado atual.

## 🛠️ Tecnologias e Ferramentas (Análise Técnica)

### Core

- HTML5
  - Função: estrutura semântica da página e metadados sociais/SEO.
  - Benefício: indexação e compartilhamento social consistentes.
  - Impacto na arquitetura: base simples, sem dependências de template engine.

- CSS3
  - Função: layout, responsividade, estados de foco/hover e modal.
  - Benefício: controle total da camada visual sem framework CSS.
  - Impacto na arquitetura: organização por arquivos de reset/global/entrada.

- JavaScript (ES Modules)
  - Função: regras de conversão, validação de entrada, manipulação de DOM e eventos.
  - Benefício: fluxo explícito e fácil de rastrear.
  - Impacto na arquitetura: concentração da regra de negócio em um módulo principal.

### Styling

- CSS custom (reset + global)
  - Função: padronização base e estilo da interface.
  - Benefício: baixo overhead e controle fino de comportamento visual.
  - Impacto na arquitetura: separação de estilos estruturais e estilos de página.

### Animations

- CSS transitions nativas
  - Função: microinterações de botões, modal e estados visuais.
  - Benefício: suavidade de UX sem dependência externa.
  - Impacto na arquitetura: camada de animação leve e de baixo custo.

### Infrastructure / API

- ExchangeRate-API (https://api.exchangerate-api.com/v4/latest/BRL)
  - Função: fornecer taxas de câmbio atualizadas.
  - Benefício: elimina manutenção manual de cotações.
  - Impacto na arquitetura: dependência externa no bootstrap da aplicação.

- Intl API nativa do navegador
  - Função: formatação monetária e nome localizado de moedas.
  - Benefício: internacionalização sem biblioteca adicional.
  - Impacto na arquitetura: padrão local consistente para exibição.

### Tooling

- Vite
  - Função: servidor de desenvolvimento e build de produção.
  - Benefício: inicialização rápida e HMR eficiente.
  - Impacto na arquitetura: pipeline de build simplificado para projeto front-end.

- Prettier
  - Função: formatação automática do código.
  - Benefício: consistência de estilo entre arquivos.
  - Impacto na arquitetura: reduz divergências de escrita em equipe.

- Husky + lint-staged
  - Função: executar verificações antes do commit.
  - Benefício: evita commit de código fora do padrão definido.
  - Impacto na arquitetura: reforça qualidade no fluxo de contribuição.

## 🚀 Como rodar o projeto localmente

Gerenciador detectado automaticamente: npm (package-lock.json presente)

Clone do projeto:

```bash
git clone https://github.com/VictorMartinsD/convert-money.git
```

Entre na pasta:

```bash
cd convert-money
```

Instale as dependências:

```bash
npm install
```

Execute em desenvolvimento:

```bash
npm run dev
```

Build de produção:

```bash
npm run build
```

Preview da build:

```bash
npm run preview
```

## 📚 Aprendizados

- Estruturação de fluxo bidirecional de conversão sem framework.
- Tratamento de casos de borda de entrada numérica para padrão brasileiro.
- Integração com API externa com fallback resiliente.
- Relação entre regra de negócio e feedback de UX (modal, rollback de seleção).
- Evolução em padronização de código com pre-commit e formatação automática.

---

Desenvolvido por [Victor Martins](https://github.com/VictorMartinsD)
Front-End Developer focado em aplicações web modernas e performance.

---

# Convert Money

<div align="center">

[![Acessar Deploy](https://img.shields.io/badge/Acessar%20Deploy-Github%20Pages-blue?style=for-the-badge)](https://victormartinsd.github.io/convert-money/)
[![Figma Design](https://img.shields.io/badge/Figma%20Design-811?style=for-the-badge&logo=figma&logoColor=white&color=FC4A1A)](https://www.figma.com/design/Q7USa2Y75oNovZ2YU9z88r/Conversor-de-Moedas--Community-?node-id=3-376&p=f&t=HUeHZJXnsYswyaWH-0)
[![📘 Notas de Estudo](https://img.shields.io/badge/%F0%9F%93%98%20Notas%20de%20Estudo-Documenta%C3%A7%C3%A3o-0ea5e9?style=for-the-badge)](./docs/notas-de-estudo.md)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://github.com/VictorMartinsD/convert-money/blob/main/LICENSE)

</div>

## 🖼️ Preview

[See images in the section above.](#preview-pt)

## 📌 About the Project

Convert Money is a front-end currency converter with real-time bidirectional updates between two editable amount fields.

Problem solved:

- Remove manual maintenance of hardcoded exchange rates while keeping conversion functional even when the API fails.

Project objective:

- Provide immediate currency conversion feedback with numeric input validation and consistent UX across desktop and mobile.

Technical context:

- Built with HTML, CSS, and vanilla JavaScript.
- Uses Vite for local development and production builds.
- Integrates with an external exchange-rate API.

Approach:

- Pair conversion through BRL as an intermediate base.
- Event-driven flow using input/change listeners with synchronized source/target state.
- Local fallback rates for API unavailability.

## ✨ Features

- Real-time bidirectional conversion between two amount fields.
- Comma and dot decimal separator support.
- Input normalization and digit limits.
- Dynamic currency loading from external API.
- Alphabetical currency sorting by localized pt-BR names.
- Prevention of duplicate source/target currencies with warning modal.
- Clear button that resets values while preserving selected currencies.
- Formatted result output with reference exchange rate.
- Responsive layout for smaller screens.

## 🏗️ Architecture and Technical Decisions

Real project structure:

- index.html: main markup, SEO/OpenGraph/Twitter metadata, bootstrap scripts.
- src/css/reset.css: global base reset.
- src/css/global.css: layout, inputs, modal, clear button, responsive rules.
- src/css/index.css: stylesheet entrypoint via imports.
- src/js/index.js: app state flow, DOM events, conversion logic, API integration.
- src/js/utils.js: generic exported helpers (not used in current runtime flow).
- assets/img: logo, background, icons, favicon, preview.
- docs/notas-de-estudo.md: in-depth technical study notes.
- .husky/pre-commit: pre-commit hook running lint-staged.

Responsibilities and separation:

- UI orchestration and conversion state are centralized in src/js/index.js.
- Style layer is split by concern (reset, global, CSS entrypoint).
- External API integration is coupled to app startup.

Relevant technical decisions:

- BRL bridge conversion to support any currency pair with a simple formula.
- input event usage for immediate feedback while typing.
- Previous valid currency state for rollback on invalid duplicate selection.
- Exchange-rate fallback for offline/API-failure resilience.
- Native Intl APIs for currency formatting and localized currency names.

Engineering practices:

- Prettier for formatting consistency.
- Husky + lint-staged in pre-commit pipeline.
- Standard script conventions for dev/build/preview/check workflows.

Notes on components/services/hooks/tests:

- Components: no component-based framework architecture.
- Services: no dedicated service layer file.
- Hooks: not applicable (no React/Vue/Solid).
- Automated tests: no test files currently present.

## 🛠️ Technologies and Tools (Technical Analysis)

### Core

- HTML5
  - Role: semantic page structure and social/SEO metadata.
  - Benefit: better indexability and sharing previews.
  - Architectural impact: lightweight baseline without templating engines.

- CSS3
  - Role: layout, responsiveness, focus/hover states, modal styling.
  - Benefit: full visual control without CSS framework dependency.
  - Architectural impact: split into reset/global/entrypoint files.

- JavaScript (ES Modules)
  - Role: conversion rules, input validation, DOM/event flow.
  - Benefit: explicit, traceable runtime behavior.
  - Architectural impact: business logic concentrated in one main module.

### Styling

- Custom CSS (reset + global)
  - Role: baseline normalization and application styling.
  - Benefit: low overhead and precise UI behavior control.
  - Architectural impact: clear separation between base and screen styles.

### Animations

- Native CSS transitions
  - Role: micro-interactions for buttons, modal, and visual states.
  - Benefit: smoother UX without external animation library.
  - Architectural impact: minimal, low-cost animation layer.

### Infrastructure / API

- ExchangeRate-API (https://api.exchangerate-api.com/v4/latest/BRL)
  - Role: provide updated exchange-rate data.
  - Benefit: removes manual hardcoded updates.
  - Architectural impact: external dependency during app bootstrap.

- Native browser Intl API
  - Role: currency formatting and localized currency labels.
  - Benefit: i18n support without extra dependencies.
  - Architectural impact: consistent locale-aware output.

### Tooling

- Vite
  - Role: development server and production build tool.
  - Benefit: fast startup and efficient hot reload.
  - Architectural impact: streamlined front-end build pipeline.

- Prettier
  - Role: automated code formatting.
  - Benefit: consistent style across files.
  - Architectural impact: reduces formatting divergence in collaboration.

- Husky + lint-staged
  - Role: run checks before commit.
  - Benefit: blocks commits outside the configured quality baseline.
  - Architectural impact: improves repository hygiene in delivery flow.

## 🚀 How to run locally

Automatically detected package manager: npm (package-lock.json present)

Clone the project:

```bash
git clone https://github.com/VictorMartinsD/convert-money.git
```

Enter folder:

```bash
cd convert-money
```

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## 📚 Learnings

- Modeling bidirectional conversion state without a framework.
- Handling locale-aware numeric edge cases (pt-BR input behavior).
- Integrating external API data with resilient fallback strategy.
- Mapping business rules to UX feedback (modal and selection rollback).
- Improving repository quality through pre-commit and formatting automation.

---

Developed by [Victor Martins](https://github.com/VictorMartinsD)
Front-End Developer focused on modern, high-performance web applications.
