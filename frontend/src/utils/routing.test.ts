import { describe, expect, it } from "vitest";
import { parsePath } from "./routing";

describe("parsePath", () => {
  it("maps the root to the landing page", () => {
    expect(parsePath("/")).toEqual({ module: "landing" });
  });

  it("ignores trailing slashes", () => {
    expect(parsePath("//")).toEqual({ module: "landing" });
  });

  it("sends unknown paths to not found", () => {
    expect(parsePath("/nope")).toEqual({ module: "notFound" });
  });
});
