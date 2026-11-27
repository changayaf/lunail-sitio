import { describe, expect, test } from "bun:test";
import { buildDualWhatsAppOrder, getDualTotals, buildWhatsAppOrder, getCurrencyTotals, getPublishedPrice } from "./pricing";

describe("product currencies", () => {
  test("existing prices remain MN", () => {
    expect(getPublishedPrice({ price: 650 })).toEqual({ price: 650, currency: "MN" });
  });
  test("publishing USD selects the independent USD price", () => {
    expect(getPublishedPrice({ price: 650, price_usd: 5.25, published_currency: "USD" }))
      .toEqual({ price: 5.25, currency: "USD" });
  });
  test("switching back to MN retains the original price", () => {
    expect(getPublishedPrice({ price: 650, price_usd: 5.25, published_currency: "MN" }))
      .toEqual({ price: 650, currency: "MN" });
  });
  test("USD cannot be published without its price", () => {
    expect(() => getPublishedPrice({ price: 650, price_usd: null, published_currency: "USD" })).toThrow();
  });
  test("mixed currencies have separate quantity-adjusted totals", () => {
    expect(getCurrencyTotals([
      { price: 650, currency: "MN", quantity: 2 },
      { price: 5.25, currency: "USD", quantity: 3 },
    ])).toEqual({ MN: 1300, USD: 15.75 });
  });
  test("WhatsApp preserves product descriptions and separate monetary amounts", () => {
    const message = buildWhatsAppOrder([
      { name: "Base Rubber", description: "Base flexible", price: 650, currency: "MN", quantity: 2 },
      { name: "Gel", description: "Gel constructor", price: 5.25, currency: "USD", quantity: 3 },
    ]);
    expect(message).toContain("*Base Rubber*\n  Base flexible\n  x2 - $1300.00 MN");
    expect(message).toContain("Total MN: $1300.00 MN");
    expect(message).toContain("Total USD: $15.75 USD");
    expect(message).not.toContain("1315.75");
  });
  test("cart totals both currencies for every item", () => {
    expect(getDualTotals([
      { price: 650, priceUsd: 5, quantity: 2 },
      { price: 100, priceUsd: 1.25, quantity: 1 },
    ])).toEqual({ MN: 1400, USD: 11.25 });
  });
  test("USD total is unavailable when an item has no USD price", () => {
    expect(getDualTotals([
      { price: 650, priceUsd: 5, quantity: 1 },
      { price: 100, priceUsd: null, quantity: 1 },
    ])).toEqual({ MN: 750, USD: null });
  });
  test("WhatsApp order lists both totals so the client can choose", () => {
    const message = buildDualWhatsAppOrder([
      { name: "Base Rubber", description: "Base flexible", price: 650, priceUsd: 5, quantity: 2 },
    ]);
    expect(message).toContain("x2 - $1300.00 MN / $10.00 USD");
    expect(message).toContain("Total MN: $1300.00 MN");
    expect(message).toContain("Total USD: $10.00 USD");
  });
});
