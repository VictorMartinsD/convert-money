/*
  AUTOR: Victor Martins
  DESCRIÇÃO: Script principal para funcionalidades do site.
*/

import { clamp, escapeHTML, formatCurrencyBRL, formatDate, generateId } from "./utils.js";

// Obtendo os elementos do formulário.
const amount = document.getElementById("amount");

// Manipulando o input amount para receber somente números.
amount.addEventListener("input", () => {
  const hasCharactersRegex = /\D+/g;
  amount.value = amount.value.replace(hasCharactersRegex, "");
});
