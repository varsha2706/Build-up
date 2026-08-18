import { nanoid } from "nanoid";
import { invokeLLM } from "./_core/llm";
import { getResumeChunks, saveResumeWithChunks } from "./db";
import { storageGetSignedUrl, storagePut } from "./storage";

type ResumeUpload = { name: string; type: string; data: string };

type StorySource = { title: string; source: string; content: string };

const careerStories: StorySource[] = [
  {
    title: "Katherine Johnson: preparation as quiet leverage",
    source: "NASA — Katherine Johnson biography",
    content:
      "Katherine Johnson was a NASA mathematician whose calculations supported early U.S. crewed spaceflights. Her example shows that rigorous preparation and clear evidence can make complex work trustworthy, even when the contribution is not the loudest in the room.",
  },
  {
    title: "Indra Nooyi: growing through unfamiliar scope",
    source: "PepsiCo — Indra Nooyi leadership biography",
    content:
      "Indra Nooyi built a career across strategy, operations, and leadership before becoming PepsiCo's chief executive. Her path suggests that broad prior experience becomes valuable when it is connected clearly to the problem a new role needs solved.",
  },
  {
    title: "James Dyson: iteration is part of the work",
    source: "James Dyson Foundation — biography",
    content:
      "James Dyson developed thousands of prototypes while refining the bagless vacuum concept. The story is useful during job preparation because a first answer, first resume draft, or first interview is not a final verdict; feedback is information for the next iteration.",
  },
];

function responseText(content: string | Array<unknown>): string {
  if (typeof content === "string") return content.trim();
  return content
    .map(part => (typeof part === "object" && part && "text" in part ? String((part as { text: string }).text) : ""))
    .join("\n")
    .trim();
}

export function chunkText(text: string, chunkSize = 900, overlap = 140): string[] {
  const normalized = text.replace(/\s+/g, " ").trim();
  if (normalized.length <= chunkSize) return normalized ? [normalized] : [];

  const chunks: string[] = [];
  let start = 0;
  while (start < normalized.length) {
    let end = Math.min(start + chunkSize, normalized.length);
    if (end < normalized.length) {
      const sentenceEnd = normalized.lastIndexOf(". ", end);
      if (sentenceEnd > start + Math.floor(chunkSize / 2)) end = sentenceEnd + 1;
    }
    chunks.push(normalized.slice(start, end).trim());
    if (end >= normalized.length) break;
    start = Math.max(end - overlap, start + 1);
  }
  return chunks.filter(Boolean);
}

function terms(value: string): string[] {
  const ignored = new Set(["about", "after", "again", "their", "there", "which", "would", "could", "should", "with", "from", "this", "that", "have", "your", "what", "when", "where", "into", "than", "then"]);
  return Array.from(new Set(value.toLowerCase().match(/[a-z0-9+#.-]{3,}/g)?.filter(term => !ignored.has(term)) ?? []));
}

export function rankContext(query: string, chunks: string[], limit = 4): string[] {
  const queryTerms = terms(query);
  return chunks
    .map(chunk => {
      const lower = chunk.toLowerCase();
      const score = queryTerms.reduce((total, term) => total + (lower.match(new RegExp(term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g"))?.length ?? 0), 0);
      return { chunk, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(item => item.chunk);
}

function relevantStories(query: string): StorySource[] {
  return careerStories
    .map(story => ({ story, score: rankContext(query, [story.content], 1).length ? terms(query).filter(term => story.content.toLowerCase().includes(term)).length : 0 }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 2)
    .map(item => item.story);
}

export async function createResumeFromUpload(upload: ResumeUpload) {
  if (upload.type !== "application/pdf") throw new Error("Only PDF resume files are accepted.");
  if (upload.data.length > 8_000_000) throw new Error("Please upload a PDF smaller than 6 MB.");

  const bytes = Buffer.from(upload.data, "base64");
  if (!bytes.length) throw new Error("The uploaded resume file was empty.");

  const resumeId = `resume_${nanoid(18)}`;
  const fileName = upload.name.replace(/[^a-zA-Z0-9._-]/g, "_") || "resume.pdf";
  const stored = await storagePut(`resumes/${resumeId}/${fileName}`, bytes, "application/pdf");
  const signedUrl = await storageGetSignedUrl(stored.key);
  const extraction = await invokeLLM({
    maxTokens: 2400,
    messages: [
      {
        role: "system",
        content:
          "Extract the readable candidate resume text from the supplied PDF. Preserve factual details, headings, achievements, roles, education, skills, dates, and numbers. Do not add commentary or infer missing information.",
      },
      {
        role: "user",
        content: [
          { type: "text", text: "Read and transcribe this resume for retrieval." },
          { type: "file_url", file_url: { url: signedUrl, mime_type: "application/pdf" } },
        ],
      },
    ],
  });
  const extractedText = responseText(extraction.choices[0]?.message.content ?? "");
  const chunks = chunkText(extractedText);
  if (!chunks.length) throw new Error("The PDF could not be converted into usable resume text. Please upload a text-based PDF.");

  await saveResumeWithChunks({ resumeId, fileName, fileKey: stored.key, extractedText, chunks });
  return { resumeId, chunks };
}

export async function retrieveResumeContext(resumeId: string, query: string): Promise<string[]> {
  const chunks = await getResumeChunks(resumeId);
  if (!chunks.length) throw new Error("That resume is not available. Upload the PDF again to continue.");
  return rankContext(query, chunks.map(chunk => chunk.content));
}

export async function answerResumeQuestion(input: {
  question: string;
  targetRole: string;
  skills: string;
  context: string[];
}) {
  const completion = await invokeLLM({
    maxTokens: 1000,
    messages: [
      {
        role: "system",
        content:
          "You are a precise resume coach. Use only the resume excerpts supplied for factual candidate claims. Give concise, actionable suggestions. Clearly distinguish proposed wording from verified experience; never invent experience, metrics, employers, or qualifications.",
      },
      {
        role: "user",
        content: `Target role: ${input.targetRole || "Not specified"}\nCandidate skills: ${input.skills || "Not specified"}\n\nResume excerpts:\n${input.context.join("\n\n")}\n\nQuestion: ${input.question}`,
      },
    ],
  });
  return responseText(completion.choices[0]?.message.content ?? "");
}

export async function conductInterview(input: { jobDescription: string; message: string; context: string[] }) {
  const completion = await invokeLLM({
    maxTokens: 1100,
    messages: [
      {
        role: "system",
        content:
          "You are a professional mock interviewer. Use the job description and supplied resume excerpts. Do not invent candidate experience. If the candidate asks to begin, ask exactly one focused interview question. If the candidate submits an answer, assess relevance, specificity, and evidence briefly, then ask one next question.",
      },
      {
        role: "user",
        content: `Target job description:\n${input.jobDescription}\n\nResume excerpts:\n${input.context.join("\n\n") || "No resume supplied."}\n\nCandidate message:\n${input.message}`,
      },
    ],
  });
  return responseText(completion.choices[0]?.message.content ?? "");
}

export async function createMotivationStory(role: string, concern: string) {
  const matches = relevantStories(`${role} ${concern}`);
  const completion = await invokeLLM({
    maxTokens: 850,
    messages: [
      {
        role: "system",
        content:
          "You are a grounded career coach. Use the supplied biography excerpts as factual inspiration, avoid generic reassurance, and give a concise role-relevant story. End with a separate final line beginning TAKEAWAY: followed by one practical next preparation step.",
      },
      {
        role: "user",
        content: `Career direction: ${role || "Not specified"}\nConcern: ${concern}\n\nBiography excerpts:\n${matches.map(match => `${match.title}: ${match.content}`).join("\n\n")}`,
      },
    ],
  });
  const raw = responseText(completion.choices[0]?.message.content ?? "");
  const [story, takeaway] = raw.split(/TAKEAWAY:/i, 2);
  return {
    title: matches[0]?.title ?? "A useful career perspective",
    story: story.trim(),
    takeaway: takeaway?.trim() || "Choose one concrete preparation step and complete it today.",
    sources: matches.map(match => match.source),
  };
}
