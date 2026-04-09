import {
  convertAmount,
  formatCurrency,
  formatInputValue,
  getCurrencyName,
  normalizeAmount,
  parseAmount,
} from "../core/conversion.js";
import { loadExchangeRates } from "../services/exchange-rate-api.js";
import {
  getDomElements,
  hideCurrencyModal,
  hideResult,
  populateCurrencySelects,
  renderConversion,
  showCurrencyModal,
} from "../ui/dom-handlers.js";

const DEFAULT_FROM_CURRENCY = "BRL";
const DEFAULT_TO_CURRENCY = "USD";

export async function bootstrapApp() {
  const elements = getDomElements();
  const {
    form,
    amountFrom,
    amountTo,
    currencyFrom,
    currencyTo,
    clearValuesButton,
    footer,
    description,
    resultFrom,
    resultTo,
    currencyModal,
    currencyModalClose,
  } = elements;

  let exchangeRates = {};

  // Indica qual campo o usuário editou por último (conversão bidirecional sem conflito de estado).
  let activeField = "from";

  // Mantém a última seleção válida para rollback quando o usuário tenta repetir a mesma moeda.
  let previousFromCurrency = DEFAULT_FROM_CURRENCY;
  let previousToCurrency = DEFAULT_TO_CURRENCY;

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
        hideResult(footer, resultFrom, resultTo);
        return;
      }

      if (sourceValue === null) {
        hideResult(footer, resultFrom, resultTo);
        return;
      }

      const fromCurrency = sourceCurrencySelect.value;
      const toCurrency = targetCurrencySelect.value;

      if (fromCurrency === toCurrency) {
        showCurrencyModal(currencyModal);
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

      const convertedValue = convertAmount(sourceValue, fromCurrency, toCurrency, exchangeRates);
      targetAmountInput.value = formatInputValue(convertedValue);

      const exchangeRate = convertAmount(1, fromCurrency, toCurrency, exchangeRates);

      renderConversion(footer, description, resultFrom, resultTo, {
        description: `1 ${getCurrencyName(fromCurrency)} = ${formatCurrency(exchangeRate, toCurrency)}`,
        resultFrom: formatCurrency(sourceValue, fromCurrency),
        resultTo: formatCurrency(convertedValue, toCurrency),
      });
    } catch (error) {
      console.log(error.message);
      alert("Não foi possível converter. Tente novamente mais tarde.");
    }
  }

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
      showCurrencyModal(currencyModal);
      return;
    }

    previousFromCurrency = currencyFrom.value;
    syncConversion("from");
  });

  currencyTo.addEventListener("change", () => {
    if (currencyTo.value === currencyFrom.value) {
      // Restaura o valor anterior para evitar estado inválido (moedas iguais em ambos os lados).
      currencyTo.value = previousToCurrency;
      showCurrencyModal(currencyModal);
      return;
    }

    previousToCurrency = currencyTo.value;
    syncConversion("to");
  });

  clearValuesButton.addEventListener("click", () => {
    amountFrom.value = "";
    amountTo.value = "";
    hideCurrencyModal(currencyModal);
    hideResult(footer, resultFrom, resultTo);
  });

  currencyModalClose.addEventListener("click", () => {
    hideCurrencyModal(currencyModal);
  });

  currencyModal.addEventListener("click", (event) => {
    if (event.target === currencyModal) {
      hideCurrencyModal(currencyModal);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      hideCurrencyModal(currencyModal);
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
  });

  exchangeRates = await loadExchangeRates();
  populateCurrencySelects(currencyFrom, currencyTo, exchangeRates, getCurrencyName);
  setDefaultCurrencies();

  amountFrom.value = "1";
  syncConversion(activeField);
}
