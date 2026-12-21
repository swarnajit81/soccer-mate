import { describe, expect, it } from "vitest";
import { isValidEmail, normaliseEmail } from "./email";

describe("email", () => {
  it("trims and lowercases", () => {
    expect(normaliseEmail("  Swarna@Example.COM ")).toBe("swarna@example.com");
  });

  it("accepts a normal address", () => {
    expect(isValidEmail("player@club.in")).toBe(true);
  });

  it.each(["", "player", "player@", "player@club", "a b@club.in"])("rejects %j", (value) => {
    expect(isValidEmail(value)).toBe(false);
  });

  it("rejects addresses over the length limit", () => {
    expect(isValidEmail(`${"a".repeat(250)}@x.com`)).toBe(false);
  });
});
