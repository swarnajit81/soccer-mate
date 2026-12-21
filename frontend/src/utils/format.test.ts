import { describe, expect, it } from "vitest";
import { formatPrice } from "./format";

describe("formatPrice", () => {
  it("formats rupees without decimals", () => {
    expect(formatPrice(6999)).toBe("₹6,999");
  });

  it("formats other currencies", () => {
    expect(formatPrice(120, "EUR", "en-IE")).toBe("€120");
  });
});
