import { describe, expect, it } from "vitest";
import { chunkText, rankContext } from "./rag";

describe("resume retrieval helpers", () => {
  it("keeps long resume text in ordered overlapping chunks", () => {
    const text = "Product operations and stakeholder communication. ".repeat(45);
    const chunks = chunkText(text, 180, 30);

    expect(chunks.length).toBeGreaterThan(2);
    expect(chunks[0]).toContain("Product operations");
    expect(chunks.at(-1)).toContain("stakeholder communication");
  });

  it("ranks excerpts containing the candidate question terms first", () => {
    const ranked = rankContext("How should I describe SQL analysis?", [
      "I coordinated product launches and stakeholder workshops.",
      "I used SQL analysis to identify funnel drop-off and created reporting dashboards.",
      "I completed an undergraduate degree in economics.",
    ]);

    expect(ranked[0]).toContain("SQL analysis");
  });
});
