export function getDomElements() {
  return {
    form: document.querySelector("form"),
    amountFrom: document.getElementById("amount-from"),
    amountTo: document.getElementById("amount-to"),
    currencyFrom: document.getElementById("currency-from"),
    currencyTo: document.getElementById("currency-to"),
    clearValuesButton: document.getElementById("clear-values"),
    footer: document.querySelector("main footer"),
    description: document.getElementById("description"),
    resultFrom: document.getElementById("result-from"),
    resultTo: document.getElementById("result-to"),
    currencyModal: document.getElementById("currency-modal"),
    currencyModalClose: document.getElementById("currency-modal-close"),
  };
}

export function showCurrencyModal(currencyModal) {
  currencyModal.classList.add("show-modal");
  currencyModal.setAttribute("aria-hidden", "false");
}

export function hideCurrencyModal(currencyModal) {
  currencyModal.classList.remove("show-modal");
  currencyModal.setAttribute("aria-hidden", "true");
}

export function hideResult(footer, resultFrom, resultTo) {
  footer.classList.remove("show-result");
  resultFrom.textContent = "";
  resultTo.textContent = "";
}

// Ordena por nome localizado para facilitar busca visual no select.
export function populateCurrencySelects(currencyFrom, currencyTo, exchangeRates, getCurrencyName) {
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

export function renderConversion(footer, description, resultFrom, resultTo, viewModel) {
  description.textContent = viewModel.description;
  resultFrom.textContent = viewModel.resultFrom;
  resultTo.textContent = viewModel.resultTo;

  footer.classList.add("show-result");
}
