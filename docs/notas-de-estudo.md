# Notas de Estudo Técnico

## Visão Geral do Projeto

Este projeto implementa um conversor de moedas no navegador, com conversão bidirecional em tempo real entre duas moedas selecionadas pelo usuário.

Problema resolvido:

- Permitir conversão dinâmica entre pares de moedas, com atualização imediata da interface.

Foco técnico principal:

- JavaScript para fluxo de dados, validação de entrada, sincronização de campos e integração com API de câmbio.

Principal aprendizado técnico:

- Estruturar uma lógica de conversão entre qualquer par de moedas usando BRL como base intermediária e manter consistência de UI em eventos concorrentes (input, change, limpar, validações).

Guia rápido de arquitetura (resumo para code review):

- Mapa de pastas: [README - Estrutura do Projeto](../README.md#project-structure-pt)
- Fluxo de dados: [README - Fluxo de Dados da Conversão](../README.md#conversion-flow-pt)

## Guia de Implementação - Passo a Passo Técnico

1. Inicialização da base front-end

- Estrutura em HTML, CSS e JavaScript vanilla, com bootstrap de entrada em `src/js/index.js`.
- Orquestração principal em `src/js/app/bootstrap.js`, regras puras em `src/js/core/conversion.js`, integração externa em `src/js/services/exchange-rate-api.js` e camada de UI em `src/js/ui/dom-handlers.js`.
- Uso de Vite para ambiente de desenvolvimento e build.

2. Estrutura da interface de conversão

- Formulário com dois blocos de entrada (valor + moeda), permitindo editar qualquer lado.
- Footer para exibir taxa de referência e resultado da conversão.

3. Integração com API de câmbio

- Requisição para `https://api.exchangerate-api.com/v4/latest/BRL`.
- Transformação das taxas para um mapa interno `exchangeRates`, em que cada moeda representa valor equivalente em BRL.
- Fallback local para BRL/USD/EUR/GBP em caso de falha de rede.

4. Conversão bidirecional em tempo real

- Listeners de `input` em ambos os campos de valor.
- Controle de origem de edição com `activeField` para recalcular o campo oposto sem submit.
- Funções puras de `src/js/core/conversion.js` convertendo origem -> BRL -> destino e formatando saída.

5. Validação e normalização de entrada numérica

- Aceite de dígitos com ponto e vírgula decimal.
- Normalização de vírgula para ponto.
- Limite de tamanho da parte inteira e decimal (`MAX_INTEGER_DIGITS`, `MAX_DECIMAL_DIGITS`) para evitar entradas excessivas.

6. Proteção de regras de negócio na seleção de moedas

- Bloqueio de seleção duplicada de moeda entre os dois selects.
- Restauração de seleção anterior válida com `previousFromCurrency` e `previousToCurrency`.
- Exibição de modal customizado de aviso para regra violada.

7. Geração dinâmica das opções de moeda

- Populate dos selects com todas as moedas retornadas pela API.
- Ordenação alfabética por nome em pt-BR usando `Intl.DisplayNames` + `localeCompare`.
- Definição de padrão inicial BRL (origem) e USD (destino), com fallback seguro para disponibilidade.

8. Ajustes de UX e layout responsivo

- Botão de limpar valores centralizado abaixo da segunda linha de conversão.
- Ação de limpeza zera visualmente os campos (valores vazios), mantendo moedas selecionadas.
- Footer configurado para exibir resultado em 3 linhas: origem, "=", destino.
- Ajustes para evitar quebra de layout em telas menores e remover barra de rolagem desnecessária no footer.

9. Qualidade de código e automação

- Lint com ESLint (flat config) integrado aos scripts de projeto.
- Testes unitários com Vitest para normalização, parse e conversão (`src/js/core/conversion.test.js`).
- CI com GitHub Actions executando `npm ci`, `lint`, `test` e `build` em push/PR.

## Conceitos e Tecnologias Aplicadas

- JavaScript modular (ES Modules).
- Manipulação de DOM com eventos de input e change.
- Programação orientada a funções para regras de negócio (`syncConversion`, `convertAmount`, `normalizeAmount`).
- Integração com API REST usando `fetch` e `async/await`.
- Tratamento de erro com fallback de dados.
- Internacionalização com `Intl.NumberFormat` e `Intl.DisplayNames`.
- CSS responsivo com media query e grid.
- ESLint (flat config) para qualidade estática.
- Vitest para cobertura de funções puras de domínio.
- GitHub Actions para validação automática de qualidade.

## Decisões Técnicas Importantes

- Conversão via BRL como base intermediária:
  Resolveu a conversão entre qualquer par de moedas sem depender de matriz completa de pares.

- Populate dinâmico dos selects a partir da API:
  Removeu manutenção manual de lista de moedas e manteve opções alinhadas aos dados reais.

- Bloqueio de moedas iguais com restauração de estado anterior:
  Evitou conversões sem sentido e preservou consistência da experiência do usuário.

- Normalização de entrada com suporte a vírgula decimal:
  Adaptou a interface para padrão de digitação brasileiro sem quebrar o processamento numérico.

- Limite alto de dígitos:
  Reduziu risco de entradas irreais ou acidentais, mantendo margem ampla para cenários futuros.

## Problemas Resolvidos

1. Conversão com cotações fixas no código

- Contexto: taxas hardcoded exigiam manutenção manual.
- Causa: ausência de fonte dinâmica de câmbio.
- Solução: integração com API e fallback para indisponibilidade.
- Aprendizado: separar fonte de dados externa da lógica de UI aumenta manutenção e confiabilidade.

2. Entrada limitada e ambígua para decimais

- Contexto: fluxo inicial não cobria bem casos com vírgula decimal e entradas extensas.
- Causa: sanitização insuficiente para padrão local e limites.
- Solução: normalização de separador, consolidação de decimal único e limite de dígitos.
- Aprendizado: validação deve refletir comportamento real do usuário e restrições técnicas.

3. Seleção da mesma moeda nos dois lados

- Contexto: conversão ficava sem utilidade quando origem e destino coincidiam.
- Causa: falta de regra explícita na troca dos selects.
- Solução: bloqueio com restauração de estado anterior e modal explicativo.
- Aprendizado: regras de negócio precisam aparecer também na UX, não só no cálculo.

4. Quebra visual no mobile e rolagem indesejada no footer

- Contexto: em telas pequenas, campos extrapolavam e havia rolagem desnecessária no resultado.
- Causa: restrições de largura e overflow inadequados.
- Solução: ajustes de largura/min-width, media query e overflow do footer.
- Aprendizado: responsividade exige testar comportamento de componentes compostos, não apenas largura do container.

## Boas Práticas Aplicadas

- Separação entre lógica de conversão, normalização e formatação.
- Separação explícita por camadas (`core`, `services`, `ui`, `app`).
- Nomes de funções e variáveis semânticos para facilitar leitura.
- Fluxo defensivo com `try/catch` e fallback de dados.
- Atualização de UI sincronizada com estado de entrada válido.
- Regras de negócio refletidas na interface (modal, restauração de valor anterior).
- Testes unitários para reduzir regressão no núcleo de cálculo.
- Pipeline de CI para validar entrega automaticamente.

## Aprendizados Técnicos

- Consolidação de fluxo bidirecional de formulário sem framework.
- Maior domínio de `Intl` para formatação de moedas e nomes localizados.
- Melhor entendimento de trade-offs entre robustez de validação e usabilidade.
- Evolução em organização de código JavaScript para manter previsibilidade em múltiplos eventos.

## Próximos Passos (Opcional)

- Padronizar fallback de moedas para mais códigos além de USD/EUR/GBP.
- Adicionar cache de taxas com controle de expiração para reduzir chamadas repetidas.
- Melhorar acessibilidade do modal (foco inicial e trap de foco durante abertura).

---

Documento técnico elaborado por Victor Martins.

---

## ENGLISH VERSION

## Project Overview

This project implements a browser-based currency converter with real-time bidirectional conversion between two user-selected currencies.

Problem solved:

- Enable dynamic conversion between currency pairs with immediate UI updates.

Main technical focus:

- JavaScript for data flow, input validation, field synchronization, and exchange-rate API integration.

Main technical learning:

- Designing pair-agnostic conversion logic using BRL as an intermediate base while keeping UI state consistent across concurrent events (input, change, clear, validations).

Quick architecture guide (review-friendly):

- Folder map: [README - Project Structure](../README.md#project-structure-en)
- Data flow: [README - Conversion Data Flow](../README.md#conversion-flow-en)

## Implementation Guide - Technical Step by Step

1. Front-end foundation setup

- HTML, CSS, and vanilla JavaScript structure, with bootstrap entrypoint in `src/js/index.js`.
- Main orchestration in `src/js/app/bootstrap.js`, pure rules in `src/js/core/conversion.js`, external integration in `src/js/services/exchange-rate-api.js`, and UI layer in `src/js/ui/dom-handlers.js`.
- Vite used for dev server and build pipeline.

2. Conversion UI structure

- Form with two editable conversion blocks (amount + currency), allowing edits on either side.
- Footer used to display reference rate and conversion output.

3. Exchange API integration

- Request to `https://api.exchangerate-api.com/v4/latest/BRL`.
- Rate transformation into internal `exchangeRates` map where each currency stores its BRL-equivalent value.
- Local fallback for BRL/USD/EUR/GBP when network/API fails.

4. Real-time bidirectional conversion

- `input` listeners on both amount fields.
- Source-edit tracking via `activeField` to recalculate the opposite field without submit.
- Pure functions in `src/js/core/conversion.js` convert source currency -> BRL -> target currency and format output.

5. Numeric input validation and normalization

- Support for digits, dot, and comma decimal separators.
- Comma normalization to dot.
- High limits for integer and decimal parts (`MAX_INTEGER_DIGITS`, `MAX_DECIMAL_DIGITS`) to prevent excessive input size.

6. Business rule protection for currency selection

- Prevent selecting the same currency on both sides.
- Restore last valid selection using `previousFromCurrency` and `previousToCurrency`.
- Display custom warning modal on rule violation.

7. Dynamic currency option generation

- Populate both selects from API-returned currencies.
- Alphabetical sorting by localized pt-BR currency name using `Intl.DisplayNames` + `localeCompare`.
- Default setup to BRL (source) and USD (target), with safe fallback.

8. UX and responsive layout adjustments

- Centered clear-values button under the second conversion row.
- Clear action empties both amount fields while preserving selected currencies.
- Footer result displayed in three lines: source, "=", target.
- Mobile adjustments to avoid layout breakage and remove unnecessary footer scrollbar.

9. Code quality and automation

- ESLint (flat config) integrated into project scripts.
- Vitest unit tests for normalization, parsing, and conversion (`src/js/core/conversion.test.js`).
- GitHub Actions CI running `npm ci`, `lint`, `test`, and `build` on push/PR.

## Applied Concepts and Technologies

- Modular JavaScript (ES Modules).
- DOM event handling (`input`, `change`, click, keyboard).
- Functional decomposition for business rules (`syncConversion`, `convertAmount`, `normalizeAmount`).
- REST API integration with `fetch` and `async/await`.
- Error handling with runtime fallback data.
- Internationalization through `Intl.NumberFormat` and `Intl.DisplayNames`.
- Responsive CSS with media queries and grid layout.
- ESLint (flat config) for static quality checks.
- Vitest for pure-domain unit test coverage.
- GitHub Actions for automated quality validation.

## Important Technical Decisions

- BRL as intermediate conversion base:
  Solved pair-to-pair conversion without requiring a full currency-pair matrix.

- Dynamic select population from API data:
  Removed manual currency-list maintenance and kept options aligned with live data.

- Duplicate-currency blocking with previous-state restoration:
  Prevented meaningless conversions while preserving UX consistency.

- Input normalization with comma-decimal support:
  Adapted to Brazilian typing patterns without breaking numeric processing.

- High digit limits:
  Reduced risks of accidental/extreme input while preserving a future-proof numeric range.

## Resolved Problems

1. Static exchange rates in code

- Context: hardcoded rates required manual maintenance.
- Cause: no dynamic exchange source.
- Solution: API integration with fallback strategy.
- Learning: separating external data source from UI logic improves maintainability and resilience.

2. Limited and ambiguous decimal input handling

- Context: earlier flow did not fully support comma decimals and long input cases.
- Cause: insufficient sanitization for locale-aware input.
- Solution: decimal normalization, single-decimal consolidation, and digit limits.
- Learning: validation must reflect real user input patterns and technical constraints.

3. Same currency selected on both sides

- Context: conversion became meaningless when source and target matched.
- Cause: missing explicit selection rule.
- Solution: blocking logic with previous-state restoration and explanatory modal.
- Learning: business rules should be visible in UX, not only in calculation logic.

4. Mobile layout overflow and unnecessary footer scrolling

- Context: on small screens fields could overflow and footer could show unnecessary scroll.
- Cause: width/overflow constraints were not tuned for narrow layouts.
- Solution: width/min-width updates, media-query refinements, and footer overflow adjustments.
- Learning: responsive behavior must be validated at component interaction level, not only container width.

## Applied Good Practices

- Clear separation between conversion logic, normalization, and formatting.
- Explicit layering by concern (`core`, `services`, `ui`, `app`).
- Semantic naming for better readability and maintenance.
- Defensive flow with `try/catch` and fallback data.
- UI updates tied to validated state.
- Business-rule enforcement directly reflected in interaction design (modal + restore).
- Unit tests to reduce regression risk in conversion rules.
- CI pipeline to keep delivery quality consistent.

## Technical Learnings

- Stronger understanding of bidirectional form flows without a framework.
- Better command of `Intl` APIs for localized labels and currency formatting.
- Improved reasoning around validation robustness versus UX fluidity.
- Better JavaScript organization to keep event-heavy code predictable.

## Next Steps (Optional)

- Expand fallback coverage beyond USD/EUR/GBP.
- Add rate caching with expiration to reduce repeated API calls.
- Improve modal accessibility (initial focus and focus trap while open).

---

Technical document prepared by Victor Martins.
