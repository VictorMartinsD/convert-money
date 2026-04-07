/*
  AUTOR: Victor Martins
  DESCRIÇÃO: Script principal para funcionalidades do site.
*/

import { clamp, escapeHTML, formatDate, generateId } from "./utils.js";

// Variável para armazenar as taxas de câmbio atualizadas da API.
let exchangeRates = {};

// Obtendo os elementos do formulário.
const form = document.querySelector("form");
const amount = document.getElementById("amount");
const currency = document.getElementById("currency");
const footer = document.querySelector("main footer");
const description = document.getElementById("description");
const result = document.getElementById("result");

// Função para buscar as taxas de câmbio atualizadas da API.
async function loadExchangeRates() {
  try {
    const response = await fetch("https://api.exchangerate-api.com/v4/latest/BRL");
    const data = await response.json();

    // Calcula o inverso das taxas para converter moedas para BRL.
    exchangeRates = {
      USD: 1 / data.rates.USD,
      EUR: 1 / data.rates.EUR,
      GBP: 1 / data.rates.GBP,
    };
  } catch (error) {
    console.error("Erro ao buscar taxas de câmbio:", error);
    // Fallback para valores padrão caso a API falhe.
    exchangeRates = {
      USD: 4.87,
      EUR: 5.32,
      GBP: 6.08,
    };
  }
}

// Carrega as taxas de câmbio ao inicializar.
loadExchangeRates();

// Manipulando o input amount para receber números inteiros e decimais.
amount.addEventListener("input", () => {
  // Remove caracteres que não são dígitos, ponto ou vírgula.
  let value = amount.value.replace(/[^\d.,]/g, "");

  // Converte vírgula em ponto para padronizar o separador decimal.
  value = value.replace(",", ".");

  // Garante que há apenas um ponto decimal.
  const parts = value.split(".");
  if (parts.length > 2) {
    value = parts[0] + "." + parts.slice(1).join("");
  }

  amount.value = value;
});

// Capturando o evento de submit (enviar) do formulário.
form.onsubmit = (event) => {
  event.preventDefault();

  switch (currency.value) {
    case "USD":
      convertCurrency(amount.value, exchangeRates.USD, "US$");
      break;
    case "EUR":
      convertCurrency(amount.value, exchangeRates.EUR, "€");
      break;
    case "GBP":
      convertCurrency(amount.value, exchangeRates.GBP, "£");
      break;
  }
};

// Função para converter a moeda.
function convertCurrency(amount, price, symbol) {
  try {
    // Exibindo a cotação da moeda selecionada.
    description.textContent = `${symbol} 1 = ${formatCurrencyBRL(price)}`;

    // Calcula o total.
    let total = amount * price;
    console.log(isNaN(total));

    // Verifica se o resultado não é um número.
    if (isNaN(total)) {
      return alert("Por favor, digite o valor corretamente para converter.");
    }

    // Formatar o valor total.
    total = formatCurrencyBRL(total).replace("R$", "");

    // Exibe o resultado total.
    result.textContent = `${total} Reais`;

    // Aplica a classe que exibe o footer para mostrar o resultado.
    footer.classList.add("show-result");
  } catch (error) {
    // Remove a classe do footer removendo ele da tela.
    footer.classList.remove("show-result");

    console.log(error.message);
    alert("Não foi possível converter. Tente novamente mais tarde.");
  }
}

// Formata a moeda em Real Brasileiro.
function formatCurrencyBRL(value) {
  // Converte para número para utilizar o toLocaleString para formatar no padrão BRL (R$ 00,00).
  return Number(value).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}
