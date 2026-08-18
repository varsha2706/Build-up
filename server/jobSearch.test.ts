import { afterEach, describe, expect, it, vi } from "vitest";
import { searchJobs } from "./jobSearch";

describe("searchJobs", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("returns a normalized India-eligible job listing from the public source", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ([
        { legal: "API notice" },
        {
          id: 42,
          position: "Data Analyst",
          company: "Example Co",
          location: "India or Worldwide",
          description: "<p>Use <strong>SQL</strong> to support decisions.</p>",
          url: "https://example.com/job/42",
          date: "2026-08-17T10:00:00Z",
        },
      ]),
    }));

    const jobs = await searchJobs({ title: "Data Analyst", location: "", region: "india" });

    expect(jobs).toHaveLength(1);
    expect(jobs[0]).toMatchObject({ title: "Data Analyst", company: "Example Co", source: "Remote OK" });
    expect(jobs[0]?.description).toBe("Use SQL to support decisions.");
  });
});
