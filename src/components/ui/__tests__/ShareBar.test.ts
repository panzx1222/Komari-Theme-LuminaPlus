import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ShareBar } from "../ShareBar";

const render = (value: number, total: number) =>
  renderToStaticMarkup(createElement(ShareBar, { label: "今日流量占比", value, total }));

describe("ShareBar", () => {
  it("distinguishes zero from a small non-zero share", () => {
    expect(render(0, 50)).toContain("0.0%");
    expect(render(1, 5000)).toContain("&lt;0.1%");
    expect(render(1, 4)).toContain("今日流量占比 25.0%");
  });

  it("skips missing or invalid totals", () => {
    expect(render(0, 0)).toBe("");
    expect(render(1, Infinity)).toBe("");
    expect(render(NaN, 100)).toBe("");
  });
});
