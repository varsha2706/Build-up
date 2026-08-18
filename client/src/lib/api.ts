const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

export type JobListing = {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  url: string;
  posted_at?: string;
  salary?: string;
  source: string;
};

export type ResumeReply = {
  answer: string;
  resume_id?: string;
  sources?: string[];
};

export type InterviewReply = {
  reply: string;
  next_question?: string;
  sources?: string[];
};

export type StoryReply = {
  story: string;
  title: string;
  takeaway: string;
  sources?: string[];
};

async function request<T>(path: string, options: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, options);
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(body.detail || "The request could not be completed. Please try again.");
  }
  return body as T;
}

export async function sendResumeMessage(form: FormData) {
  return request<ResumeReply>("/api/resume/chat", { method: "POST", body: form });
}

export async function searchJobs(title: string, location: string, region: "india" | "international") {
  const params = new URLSearchParams({ title, location, region });
  return request<{ jobs: JobListing[] }>(`/api/jobs/search?${params.toString()}`, { method: "GET" });
}

export async function sendInterviewMessage(payload: { resume_id?: string; job_description: string; message: string }) {
  return request<InterviewReply>("/api/interview/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}

export async function generateStory(payload: { role: string; concern: string }) {
  return request<StoryReply>("/api/motivation/story", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
}
