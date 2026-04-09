import { describe, expect, it } from "vitest";
import { convertAmount, normalizeAmount, parseAmount } from "./conversion.js";

describe("normalizeAmount", () => {
  it("remove caracteres inválidos e normaliza vírgula para ponto", () => {
    expect(normalizeAmount("R$ 1.234,56 abc")).toBe("1.23456");
  });

  it("mantém apenas o primeiro separador decimal", () => {
    expect(normalizeAmount("12.3.4.5")).toBe("12.345");
  });

  it("limita a parte inteira em 24 dígitos", () => {
    const input = "123456789012345678901234567890";
    expect(normalizeAmount(input)).toBe("123456789012345678901234");
  });

  it("limita a parte decimal em 8 dígitos", () => {
    expect(normalizeAmount("10.123456789999")).toBe("10.12345678");
  });

  it("retorna string vazia quando não há dígitos", () => {
    expect(normalizeAmount("abc-[]")).toBe("");
  });
});

describe("parseAmount", () => {
  it("converte valor válido para número", () => {
    expect(parseAmount("150,75")).toBe(150.75);
  });

  it("retorna null para entrada vazia", () => {
    expect(parseAmount("")).toBeNull();
  });

  it("retorna null para entrada inválida sem dígitos", () => {
    expect(parseAmount("foo")).toBeNull();
  });
});

describe("convertAmount", () => {
  const exchangeRates = {
    BRL: 1,
    USD: 5,
    EUR: 6,
  };

  it("converte de BRL para USD", () => {
    expect(convertAmount(10, "BRL", "USD", exchangeRates)).toBe(2);
  });

  it("converte de USD para EUR via BRL", () => {
    expect(convertAmount(3, "USD", "EUR", exchangeRates)).toBe(2.5);
  });

  it("mantém valor ao converter para mesma moeda", () => {
    expect(convertAmount(42, "EUR", "EUR", exchangeRates)).toBe(42);
  });

  it("retorna zero quando a entrada é zero", () => {
    expect(convertAmount(0, "USD", "BRL", exchangeRates)).toBe(0);
  });
});
