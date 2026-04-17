# Convert Money - Product Specification

<div align="center">

## Sumário | Summary

| Português                                         | English                                     |
| ------------------------------------------------- | ------------------------------------------- |
| [Visão Geral do Produto](#visao-geral-do-produto) | [Product Overview](#product-overview)       |
| [Problema](#problema)                             | [Problem](#problem)                         |
| [Objetivo do Produto](#objetivo-do-produto)       | [Product Objective](#product-objective)     |
| [Usuário-Alvo](#usuario-alvo)                     | [Target User](#target-user)                 |
| [Funcionalidades](#funcionalidades)               | [Features](#features)                       |
| [Regras de Negócio](#regras-de-negocio)           | [Business Rules](#business-rules)           |
| [Fluxo do Usuário](#fluxo-do-usuario)             | [User Flow](#user-flow)                     |
| [MVP](#mvp)                                       | [MVP](#mvp-1)                               |
| [Decisões de Produto](#decisoes-de-produto)       | [Product Decisions](#product-decisions)     |
| [Limitações Atuais](#limitacoes-atuais)           | [Current Limitations](#current-limitations) |
| [Próximos Passos](#proximos-passos-roadmap)       | [Next Steps](#next-steps-roadmap)           |
| [Métricas de Sucesso](#metricas-de-sucesso)       | [Success Metrics](#success-metrics)         |

</div>

<a id="visao-geral-do-produto"></a>

## Visão Geral do Produto

Convert Money resolve a necessidade de conversão monetária rápida e confiável no navegador. O produto permite que o usuário informe um valor em uma moeda e obtenha imediatamente o valor correspondente em outra moeda, com atualização em tempo real.

O objetivo é reduzir esforço manual de cálculo e diminuir erros em decisões que dependem de câmbio. O valor entregue está na agilidade de uso, clareza do resultado e continuidade de operação mesmo em cenário de falha da fonte principal de cotação.

<a id="problema"></a>

## Problema

Antes do produto, o usuário precisava buscar cotações em um local, calcular em outro e validar manualmente o resultado. Esse fluxo aumentava tempo de execução e risco de erro.

Também havia dependência excessiva de disponibilidade de fonte externa. Quando a fonte falhava, a tarefa de conversão ficava interrompida.

<a id="objetivo-do-produto"></a>

## Objetivo do Produto

O sistema foi criado para que o usuário consiga converter valores entre moedas de forma direta e consistente, com baixa fricção de uso.

Após usar o produto, o usuário consegue:

- converter valores entre pares de moedas sem cálculo manual;
- obter resposta imediata durante a digitação;
- entender a taxa aplicada na conversão;
- concluir a tarefa principal em poucos passos.

<a id="usuario-alvo"></a>

## Usuário-Alvo

O produto atende perfis com necessidade prática de conversão monetária no dia a dia:

- estudantes e iniciantes que precisam de uma interface simples;
- usuários finais que fazem compras internacionais;
- profissionais que validam valores em moedas diferentes;
- pessoas com nível técnico básico, usando desktop ou mobile.

Necessidade principal: converter valores com rapidez, clareza e confiança no resultado.

<a id="funcionalidades"></a>

## Funcionalidades

1. Conversão bidirecional em tempo real:

- Usuário edita um dos campos de valor.
- Sistema interpreta a entrada e calcula o campo oposto.
- Resultado é apresentado instantaneamente.

2. Seleção de moedas para origem e destino:

- Usuário escolhe as moedas nos seletores.
- Sistema atualiza a conversão com base no novo par.
- Resultado é recalculado sem fluxo adicional.

3. Validação da entrada numérica:

- Usuário informa valor com ponto ou vírgula.
- Sistema normaliza a entrada e valida o conteúdo.
- Conversão ocorre apenas com valor válido.

4. Limpeza de valores:

- Usuário aciona limpeza.
- Sistema remove os valores preenchidos.
- Moedas selecionadas são preservadas para nova operação.

5. Exibição de taxa de referência:

- Usuário recebe, além do valor convertido, a taxa aplicada.
- Sistema melhora transparência da conversão.
- Resultado fica mais fácil de interpretar.

<a id="regras-de-negocio"></a>

## Regras de Negócio

- O sistema aceita apenas entrada numérica válida.
- O sistema considera somente valores positivos para conversão.
- O sistema impede seleção da mesma moeda em origem e destino.
- O sistema recalcula automaticamente após alteração de valor ou moeda.
- O sistema mantém as moedas selecionadas após limpar os campos.
- O sistema apresenta o resultado com formatação monetária.
- O sistema mantém operação mínima mesmo com indisponibilidade da fonte principal de cotação.

<a id="fluxo-do-usuario"></a>

## Fluxo do Usuário

1. Usuário acessa o sistema.
2. Usuário seleciona moeda de origem e moeda de destino.
3. Usuário informa um valor em um dos campos.
4. Sistema valida a entrada.
5. Sistema processa a conversão.
6. Sistema exibe valor convertido e taxa de referência.
7. Usuário pode ajustar moedas ou valor e repetir o fluxo.

<a id="mvp"></a>

## MVP

O núcleo do produto é a conversão monetária instantânea entre duas moedas com resposta imediata na interface.

Sem essa funcionalidade, o produto perde seu propósito principal. Recursos adicionais são complementares.

<a id="decisoes-de-produto"></a>

## Decisões de Produto

1. Conversão automática sem etapa de envio:

- decisão reduz esforço operacional;
- usuário recebe retorno imediato;
- experiência fica mais fluida.

2. Conversão bidirecional:

- decisão permite iniciar a conta por qualquer lado;
- atende contextos diferentes de uso;
- reduz retrabalho ao revisar valores.

3. Bloqueio de moeda duplicada:

- decisão evita operação sem valor prático;
- previne interpretação incorreta do resultado;
- aumenta clareza da regra para o usuário.

4. Validação e normalização de entrada:

- decisão reduz erros de digitação;
- melhora compatibilidade com padrão de escrita local;
- aumenta taxa de conclusão correta.

5. Continuidade com fallback:

- decisão preserva utilidade do produto em falha externa;
- reduz interrupções da tarefa principal;
- sustenta confiabilidade percebida.

<a id="limitacoes-atuais"></a>

## Limitações Atuais

- Não possui histórico persistente de conversões.
- Não possui autenticação de usuário.
- Não oferece alertas de variação cambial.
- Não permite configuração de preferências por perfil.
- Não inclui integração com fluxo de pagamento.
- Não trabalha com metas pessoais de câmbio.

<a id="proximos-passos-roadmap"></a>

## Próximos Passos (Roadmap)

- Adicionar histórico de uso com persistência local.
- Permitir pares favoritos para acesso rápido.
- Incluir filtros e atalhos para moedas mais utilizadas.
- Apresentar variação cambial em janelas de tempo.
- Evoluir experiência mobile com foco em velocidade de preenchimento.
- Adicionar opções de personalização de exibição.

<a id="metricas-de-sucesso"></a>

## Métricas de Sucesso

- Usuário conclui a conversão principal sem erro.
- Tempo médio para concluir a tarefa principal é reduzido.
- Número de interações necessárias para converter diminui.
- Taxa de conclusão da tarefa aumenta em sessões recorrentes.
- Redução de tentativas inválidas após feedback de validação.

---

Documento de produto elaborado por Victor Martins.
Este documento descreve a visão funcional e estratégica do sistema.

---

## Product Overview

Convert Money solves the need for fast and reliable currency conversion in the browser. The product allows users to enter a value in one currency and instantly get the equivalent value in another currency.

Its objective is to reduce manual calculation effort and minimize decision errors in exchange-related tasks. The delivered value is speed, clarity of results, and service continuity even when the primary rate source is unavailable.

## Problem

Before the product, users had to search exchange rates in one place, calculate in another, and validate results manually. This flow increased execution time and error risk.

There was also strong dependence on external availability. When the source failed, the conversion task was interrupted.

## Product Objective

The system is designed so users can convert values between currencies in a direct and consistent way, with low interaction friction.

After using the product, users can:

- convert values between currency pairs without manual calculations;
- receive immediate response while typing;
- understand the applied conversion rate;
- complete the primary task in a few steps.

## Target User

The product serves profiles with practical daily currency conversion needs:

- students and beginners who need a simple interface;
- end users making international purchases;
- professionals validating values across currencies;
- people with basic technical proficiency on desktop or mobile.

Main need: convert values quickly, clearly, and confidently.

## Features

1. Real-time bidirectional conversion:

- User edits one value field.
- System interprets the input and calculates the opposite field.
- Result is shown instantly.

2. Currency selection for source and target:

- User chooses source and target currencies in selectors.
- System updates conversion based on the selected pair.
- Result is recalculated without extra steps.

3. Numeric input validation:

- User enters value with dot or comma.
- System normalizes input and validates content.
- Conversion runs only with valid value.

4. Value clearing:

- User triggers clear action.
- System removes filled values.
- Selected currencies are preserved for the next operation.

5. Reference rate display:

- User receives both converted value and applied rate.
- System improves conversion transparency.
- Result becomes easier to interpret.

## Business Rules

- The system accepts only valid numeric input.
- The system considers only positive values for conversion.
- The system prevents selecting the same currency as both source and target.
- The system recalculates automatically after value or currency changes.
- The system keeps selected currencies after clearing values.
- The system presents results with currency formatting.
- The system preserves minimal operation when the primary rate source is unavailable.

## User Flow

1. User accesses the system.
2. User selects source and target currencies.
3. User enters a value in one field.
4. System validates the input.
5. System processes conversion.
6. System displays converted value and reference rate.
7. User can adjust currencies or value and repeat the flow.

## MVP

The core of the product is instant currency conversion between two currencies with immediate interface feedback.

Without this capability, the product loses its primary purpose. Additional resources are complementary.

## Product Decisions

1. Automatic conversion without submit step:

- decision reduces operational effort;
- user gets immediate response;
- experience becomes smoother.

2. Bidirectional conversion:

- decision allows users to start from either side;
- supports different usage contexts;
- reduces rework during value review.

3. Duplicate currency blocking:

- decision avoids operations without practical value;
- prevents incorrect interpretation of results;
- improves rule clarity for users.

4. Input validation and normalization:

- decision reduces typing errors;
- improves compatibility with local writing habits;
- increases correct completion rate.

5. Continuity with fallback:

- decision preserves product usefulness during external failures;
- reduces interruption of the main task;
- sustains perceived reliability.

## Current Limitations

- No persistent conversion history.
- No user authentication.
- No exchange variation alerts.
- No profile-based preference settings.
- No payment flow integration.
- No personal exchange target tracking.

## Next Steps (Roadmap)

- Add usage history with local persistence.
- Allow favorite pairs for quick access.
- Include filters and shortcuts for most-used currencies.
- Present exchange variation over time windows.
- Improve mobile experience focused on input speed.
- Add display personalization options.

## Success Metrics

- User completes the main conversion task without error.
- Average time to complete the main task is reduced.
- Number of interactions needed for conversion decreases.
- Task completion rate increases in recurring sessions.
- Invalid attempt rate decreases after validation feedback.

---

Product document prepared by Victor Martins.
This document describes the functional and strategic vision of the system.
