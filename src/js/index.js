/*
  AUTOR: Victor Martins
  DESCRIÇÃO: Script principal para funcionalidades do site.
*/

let exchangeRates = {};

const DEFAULT_FROM_CURRENCY = "BRL";
const DEFAULT_TO_CURRENCY = "USD";
const MAX_INTEGER_DIGITS = 24;
const MAX_DECIMAL_DIGITS = 8;

// Indica qual campo o usuário editou por último (conversão bidirecional sem conflito de estado).
let activeField = "from";

// Mantém a última seleção válida para rollback quando o usuário tenta repetir a mesma moeda.
let previousFromCurrency = "BRL";
let previousToCurrency = "USD";

// Fallback para navegadores sem Intl.DisplayNames: exibimos o código ISO da moeda.
const currencyNameFormatter =
  typeof Intl.DisplayNames === "function"
    ? new Intl.DisplayNames(["pt-BR"], { type: "currency", fallback: "code" })
    : null;

const form = document.querySelector("form");
const amountFrom = document.getElementById("amount-from");
const amountTo = document.getElementById("amount-to");
const currencyFrom = document.getElementById("currency-from");
const currencyTo = document.getElementById("currency-to");
const clearValuesButton = document.getElementById("clear-values");
const footer = document.querySelector("main footer");
const description = document.getElementById("description");
const result = document.getElementById("result");
const resultFrom = document.getElementById("result-from");
const resultTo = document.getElementById("result-to");
const currencyModal = document.getElementById("currency-modal");
const currencyModalClose = document.getElementById("currency-modal-close");

async function loadExchangeRates() {
  try {
    const response = await fetch("https://api.exchangerate-api.com/v4/latest/BRL");
    const data = await response.json();

    // A API responde com base em BRL; armazenamos o valor de 1 unidade da moeda em BRL.
    // Isso simplifica a conversão entre quaisquer pares usando BRL como ponte.
    exchangeRates = { BRL: 1 };

    for (const [currencyCode, rate] of Object.entries(data.rates ?? {})) {
      if (typeof rate !== "number" || !Number.isFinite(rate) || rate <= 0) {
        continue;
      }

      exchangeRates[currencyCode] = 1 / rate;
    }
  } catch (error) {
    console.error("Erro ao buscar taxas de câmbio:", error);
    // Fallback mantém a aplicação operacional mesmo sem conectividade/API.
    exchangeRates = {
      BRL: 1,
      USD: 4.87,
      EUR: 5.32,
      GBP: 6.08,
    };
  }
}

loadExchangeRates().then(() => {
  populateCurrencySelects();
  setDefaultCurrencies();
  amountFrom.value = "1";
  syncConversion("from");
});

// Usamos "input" para atualizar em tempo real durante a digitação.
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

currencyFrom.addEventListener("change", () => {
  if (currencyFrom.value === currencyTo.value) {
    // Restaura o valor anterior para evitar estado inválido (moedas iguais em ambos os lados).
    currencyFrom.value = previousFromCurrency;
    showCurrencyModal();
    return;
  }

  previousFromCurrency = currencyFrom.value;
  syncConversion("from");
});

currencyTo.addEventListener("change", () => {
  if (currencyTo.value === currencyFrom.value) {
    // Restaura o valor anterior para evitar estado inválido (moedas iguais em ambos os lados).
    currencyTo.value = previousToCurrency;
    showCurrencyModal();
    return;
  }

  previousToCurrency = currencyTo.value;
  syncConversion("to");
});

clearValuesButton.addEventListener("click", () => {
  amountFrom.value = "";
  amountTo.value = "";
  hideCurrencyModal();
  hideResult();
});

currencyModalClose.addEventListener("click", hideCurrencyModal);

currencyModal.addEventListener("click", (event) => {
  if (event.target === currencyModal) {
    hideCurrencyModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    hideCurrencyModal();
  }
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
});

// Centraliza a sincronização entre origem e destino, respeitando o lado que disparou a edição.
function syncConversion(sourceField) {
  try {
    const sourceAmountInput = sourceField === "from" ? amountFrom : amountTo;
    const targetAmountInput = sourceField === "from" ? amountTo : amountFrom;
    const sourceCurrencySelect = sourceField === "from" ? currencyFrom : currencyTo;
    const targetCurrencySelect = sourceField === "from" ? currencyTo : currencyFrom;

    const sourceValue = parseAmount(sourceAmountInput.value);

    if (sourceAmountInput.value.trim() === "") {
      // Mantém a UI limpa quando o usuário apaga o campo de origem.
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

    if (fromCurrency === toCurrency) {
      showCurrencyModal();
      return;
    }

    // Atualiza o histórico de seleção com base no lado ativo para rollback consistente.
    if (sourceField === "from") {
      previousFromCurrency = fromCurrency;
      previousToCurrency = toCurrency;
    } else {
      previousToCurrency = fromCurrency;
      previousFromCurrency = toCurrency;
    }

    const convertedValue = convertAmount(sourceValue, fromCurrency, toCurrency);

    targetAmountInput.value = formatInputValue(convertedValue);

    const exchangeRate = convertAmount(1, fromCurrency, toCurrency);
    description.textContent = `1 ${getCurrencyName(fromCurrency)} = ${formatCurrency(exchangeRate, toCurrency)}`;
    resultFrom.textContent = formatCurrency(sourceValue, fromCurrency);
    resultTo.textContent = formatCurrency(convertedValue, toCurrency);

    footer.classList.add("show-result");
  } catch (error) {
    console.log(error.message);
    alert("Não foi possível converter. Tente novamente mais tarde.");
  }
}

function showCurrencyModal() {
  currencyModal.classList.add("show-modal");
  currencyModal.setAttribute("aria-hidden", "false");
}

function hideCurrencyModal() {
  currencyModal.classList.remove("show-modal");
  currencyModal.setAttribute("aria-hidden", "true");
}

// Ordena por nome localizado para facilitar busca visual no select.
function populateCurrencySelects() {
  const availableCurrencies = Object.keys(exchangeRates).sort((first, second) =>
    getCurrencyName(first).localeCompare(getCurrencyName(second), "pt-BR", { sensitivity: "base" }),
  );

  currencyFrom.innerHTML = "";
  currencyTo.innerHTML = "";

  for (const currencyCode of availableCurrencies) {
    const optionFrom = document.createElement("option");
    optionFrom.value = currencyCode;
    optionFrom.textContent = `${getCurrencyName(currencyCode)} (${currencyCode})`;

    const optionTo = optionFrom.cloneNode(true);

    currencyFrom.append(optionFrom);
    currencyTo.append(optionTo);
  }
}

// Garante defaults e evita inicialização com moedas iguais.
function setDefaultCurrencies() {
  const availableCurrencies = Object.keys(exchangeRates);

  currencyFrom.value = availableCurrencies.includes(DEFAULT_FROM_CURRENCY)
    ? DEFAULT_FROM_CURRENCY
    : availableCurrencies[0];

  if (availableCurrencies.includes(DEFAULT_TO_CURRENCY) && DEFAULT_TO_CURRENCY !== currencyFrom.value) {
    currencyTo.value = DEFAULT_TO_CURRENCY;
  } else {
    currencyTo.value =
      availableCurrencies.find((currencyCode) => currencyCode !== currencyFrom.value) ?? currencyFrom.value;
  }

  previousFromCurrency = currencyFrom.value;
  previousToCurrency = currencyTo.value;
}

function getCurrencyName(currencyCode) {
  return currencyNameFormatter?.of(currencyCode) ?? currencyCode;
}

// Conversão cruzada via BRL evita requisições extras para cada par de moedas.
function convertAmount(value, fromCurrency, toCurrency) {
  const amountInBRL = value * exchangeRates[fromCurrency];
  return amountInBRL / exchangeRates[toCurrency];
}

// Regex permite apenas dígitos e separadores decimais (ponto/vírgula).
function normalizeAmount(value) {
  let normalizedValue = String(value).replace(/[^\d.,]/g, "");
  normalizedValue = normalizedValue.replaceAll(",", ".");

  const decimalIndex = normalizedValue.indexOf(".");

  if (decimalIndex !== -1) {
    const integerPart = normalizedValue.slice(0, decimalIndex);
    const decimalPart = normalizedValue.slice(decimalIndex + 1).replace(/\./g, "");
    const limitedIntegerPart = integerPart.slice(0, MAX_INTEGER_DIGITS);
    const limitedDecimalPart = decimalPart.slice(0, MAX_DECIMAL_DIGITS);

    // Mantém somente o primeiro separador decimal e limita precisão/tamanho para evitar overflow de input.
    normalizedValue = `${limitedIntegerPart}.${limitedDecimalPart}`;
  } else {
    normalizedValue = normalizedValue.slice(0, MAX_INTEGER_DIGITS);
  }

  return normalizedValue;
}

function parseAmount(value) {
  const normalizedValue = normalizeAmount(value);
  const numericValue = Number(normalizedValue);

  if (normalizedValue === "" || Number.isNaN(numericValue)) {
    return null;
  }

  return numericValue;
}

// toFixed padroniza a conta; Number remove zeros finais desnecessários no input.
function formatInputValue(value) {
  if (!Number.isFinite(value)) {
    return "";
  }

  return Number(value.toFixed(2)).toString();
}

function formatCurrency(value, currency) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency,
  }).format(value);
}

function hideResult() {
  footer.classList.remove("show-result");
  resultFrom.textContent = "";
  resultTo.textContent = "";
}
