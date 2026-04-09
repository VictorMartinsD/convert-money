const MAX_INTEGER_DIGITS = 24;
const MAX_DECIMAL_DIGITS = 8;

// Fallback para navegadores sem Intl.DisplayNames: exibimos o código ISO da moeda.
const currencyNameFormatter =
  typeof Intl.DisplayNames === "function"
    ? new Intl.DisplayNames(["pt-BR"], { type: "currency", fallback: "code" })
    : null;

export function getCurrencyName(currencyCode) {
  return currencyNameFormatter?.of(currencyCode) ?? currencyCode;
}

// Conversão cruzada via BRL evita requisições extras para cada par de moedas.
export function convertAmount(value, fromCurrency, toCurrency, exchangeRates) {
  const amountInBRL = value * exchangeRates[fromCurrency];
  return amountInBRL / exchangeRates[toCurrency];
}

// Regex permite apenas dígitos e separadores decimais (ponto/vírgula).
export function normalizeAmount(value) {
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

export function parseAmount(value) {
  const normalizedValue = normalizeAmount(value);
  const numericValue = Number(normalizedValue);

  if (normalizedValue === "" || Number.isNaN(numericValue)) {
    return null;
  }

  return numericValue;
}

// toFixed padroniza a conta; Number remove zeros finais desnecessários no input.
export function formatInputValue(value) {
  if (!Number.isFinite(value)) {
    return "";
  }

  return Number(value.toFixed(2)).toString();
}

export function formatCurrency(value, currency) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency,
  }).format(value);
}
