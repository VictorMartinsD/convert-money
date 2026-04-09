const EXCHANGE_API_URL = "https://api.exchangerate-api.com/v4/latest/BRL";

const FALLBACK_EXCHANGE_RATES = {
  BRL: 1,
  USD: 4.87,
  EUR: 5.32,
  GBP: 6.08,
};

export async function loadExchangeRates() {
  try {
    const response = await fetch(EXCHANGE_API_URL);
    const data = await response.json();

    // A API responde com base em BRL; armazenamos o valor de 1 unidade da moeda em BRL.
    // Isso simplifica a conversão entre quaisquer pares usando BRL como ponte.
    const exchangeRates = { BRL: 1 };

    for (const [currencyCode, rate] of Object.entries(data.rates ?? {})) {
      if (typeof rate !== "number" || !Number.isFinite(rate) || rate <= 0) {
        continue;
      }

      exchangeRates[currencyCode] = 1 / rate;
    }

    return exchangeRates;
  } catch (error) {
    console.error("Erro ao buscar taxas de câmbio:", error);
    // Fallback mantém a aplicação operacional mesmo sem conectividade/API.
    return { ...FALLBACK_EXCHANGE_RATES };
  }
}
