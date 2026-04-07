/*
  AUTOR: Victor Martins
  DESCRIÇÃO: Script principal para funcionalidades do site.
*/

// Variável para armazenar as taxas de câmbio atualizadas da API.
let exchangeRates = {};

// Guarda a última caixa usada para permitir conversão em ambos os sentidos.
let activeField = "from";

const currencyNames = {
  BRL: "Real brasileiro",
  USD: "Dólar americano",
  EUR: "Euro",
  GBP: "Libra esterlina",
};

// Obtendo os elementos do formulário.
const form = document.querySelector("form");
const amountFrom = document.getElementById("amount-from");
const amountTo = document.getElementById("amount-to");
const currencyFrom = document.getElementById("currency-from");
const currencyTo = document.getElementById("currency-to");
const footer = document.querySelector("main footer");
const description = document.getElementById("description");
const result = document.getElementById("result");

// Função para buscar as taxas de câmbio atualizadas da API.
async function loadExchangeRates() {
  try {
    const response = await fetch("https://api.exchangerate-api.com/v4/latest/BRL");
    const data = await response.json();

    // Calcula o valor em reais de cada moeda para permitir conversão entre qualquer par.
    exchangeRates = {
      BRL: 1,
      USD: 1 / data.rates.USD,
      EUR: 1 / data.rates.EUR,
      GBP: 1 / data.rates.GBP,
    };
  } catch (error) {
    console.error("Erro ao buscar taxas de câmbio:", error);
    // Fallback para valores padrão caso a API falhe.
    exchangeRates = {
      BRL: 1,
      USD: 4.87,
      EUR: 5.32,
      GBP: 6.08,
    };
  }
}

// Carrega as taxas de câmbio ao inicializar.
loadExchangeRates().then(() => {
  syncConversion("from");
});

// Manipulando os inputs para receber números inteiros, decimais e vírgula como separador.
amountFrom.addEventListener("input", () => {
  activeField = "from";
  amountFrom.value = normalizeAmount(amountFrom.value);
  syncConversion("from");
});

amountTo.addEventListener("input", () => {
  activeField = "to";
  amountTo.value = normalizeAmount(amountTo.value);
  syncConversion("to");
});

currencyFrom.addEventListener("change", () => syncConversion(activeField));
currencyTo.addEventListener("change", () => syncConversion(activeField));

// Evita o envio tradicional do formulário, porque a conversão acontece em tempo real.
form.addEventListener("submit", (event) => {
  event.preventDefault();
});

// Função para converter e sincronizar os dois lados da interface.
function syncConversion(sourceField) {
  try {
    const sourceAmountInput = sourceField === "from" ? amountFrom : amountTo;
    const targetAmountInput = sourceField === "from" ? amountTo : amountFrom;
    const sourceCurrencySelect = sourceField === "from" ? currencyFrom : currencyTo;
    const targetCurrencySelect = sourceField === "from" ? currencyTo : currencyFrom;

    const sourceValue = parseAmount(sourceAmountInput.value);

    if (sourceAmountInput.value.trim() === "") {
      targetAmountInput.value = "";
      hideResult();
      return;
    }

    if (sourceValue === null) {
      hideResult();
      return;
    }

    const fromCurrency = sourceCurrencySelect.value;
    const toCurrency = targetCurrencySelect.value;
    const convertedValue = convertAmount(sourceValue, fromCurrency, toCurrency);

    targetAmountInput.value = formatInputValue(convertedValue);

    const exchangeRate = convertAmount(1, fromCurrency, toCurrency);
    description.textContent = `1 ${currencyNames[fromCurrency]} = ${formatCurrency(exchangeRate, toCurrency)}`;
    result.textContent = `${formatCurrency(sourceValue, fromCurrency)} = ${formatCurrency(convertedValue, toCurrency)}`;

    footer.classList.add("show-result");
  } catch (error) {
    console.log(error.message);
    alert("Não foi possível converter. Tente novamente mais tarde.");
  }
}

// Converte um valor de uma moeda para outra usando o real como base intermediária.
function convertAmount(value, fromCurrency, toCurrency) {
  const amountInBRL = value * exchangeRates[fromCurrency];
  return amountInBRL / exchangeRates[toCurrency];
}

// Normaliza o valor digitado para aceitar ponto e vírgula como separador decimal.
function normalizeAmount(value) {
  let normalizedValue = String(value).replace(/[^\d.,]/g, "");
  normalizedValue = normalizedValue.replace(",", ".");

  const decimalIndex = normalizedValue.indexOf(".");

  if (decimalIndex !== -1) {
    const integerPart = normalizedValue.slice(0, decimalIndex);
    const decimalPart = normalizedValue.slice(decimalIndex + 1).replace(/\./g, "");
    normalizedValue = `${integerPart}.${decimalPart}`;
  }

  return normalizedValue;
}

// Converte a string do input em número.
function parseAmount(value) {
  const normalizedValue = normalizeAmount(value);
  const numericValue = Number(normalizedValue);

  if (normalizedValue === "" || Number.isNaN(numericValue)) {
    return null;
  }

  return numericValue;
}

// Formata o valor exibido dentro do input, sem símbolos de moeda.
function formatInputValue(value) {
  if (!Number.isFinite(value)) {
    return "";
  }

  return Number(value.toFixed(2)).toString();
}

// Formata um valor em moeda com símbolo local.
function formatCurrency(value, currency) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency,
  }).format(value);
}

// Remove o resultado quando não há um valor válido para exibir.
function hideResult() {
  footer.classList.remove("show-result");
}
