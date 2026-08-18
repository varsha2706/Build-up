export type JobListing = {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  url: string;
  postedAt?: string;
  salary?: string;
  source: string;
};

type RemoteOkJob = {
  id: number | string;
  position?: string;
  company?: string;
  location?: string;
  description?: string;
  url: string;
  date?: string;
  salary_min?: number;
  salary_max?: number;
  tags?: string[];
};

function plainText(value = ""): string {
  return value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

export async function searchJobs(input: { title: string; location: string; region: "india" | "international" }): Promise<JobListing[]> {
  const response = await fetch("https://remoteok.com/api", {
    headers: { Accept: "application/json", "User-Agent": "BuildYouCareerWorkspace/1.0" },
  });
  if (!response.ok) throw new Error("The live job source could not be reached. Please try again shortly.");
  const payload = (await response.json()) as RemoteOkJob[];
  const locationTerm = input.location.trim().toLowerCase();
  const titleTerms = input.title.toLowerCase().split(/\s+/).filter(term => term.length > 2);
  const filtered = payload.filter(job => {
    if (!job.position) return false;
    const searchable = `${job.position} ${(job.tags || []).join(" ")}`.toLowerCase();
    const matchesTitle = titleTerms.some(term => searchable.includes(term));
    const coverage = (job.location || "Worldwide").toLowerCase();
    const allowedByRegion = input.region === "india" ? coverage.includes("india") || coverage.includes("worldwide") || coverage.includes("anywhere") : !coverage.includes("india") || coverage.includes("worldwide");
    const allowedByLocation = !locationTerm || coverage.includes(locationTerm) || coverage.includes("worldwide") || coverage.includes("anywhere");
    return matchesTitle && allowedByRegion && allowedByLocation;
  });
  return filtered.slice(0, 24).map(job => ({
    id: String(job.id),
    title: job.position || "Untitled role",
    company: job.company || "Company not listed",
    location: job.location || "Remote",
    description: plainText(job.description).slice(0, 360),
    url: job.url,
    postedAt: job.date ? new Date(job.date).toLocaleDateString("en-US", { month: "short", day: "numeric" }) : undefined,
    salary: job.salary_min && job.salary_max ? `$${job.salary_min.toLocaleString()} – $${job.salary_max.toLocaleString()}` : undefined,
    source: "Remote OK",
  }));
}
