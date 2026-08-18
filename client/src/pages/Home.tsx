import { ChangeEvent, FormEvent, type ButtonHTMLAttributes, useState } from "react";
import {
  ArrowUpRight,
  BookOpenText,
  BriefcaseBusiness,
  CheckCircle2,
  FileText,
  GraduationCap,
  LoaderCircle,
  MessageCircleMore,
  Search,
  Send,
  Sparkles,
  UploadCloud,
  X,
} from "lucide-react";
import {
} from "lucide-react";
import { trpc } from "@/lib/trpc";

type Module = "resume" | "jobs" | "interview" | "stories";
type ChatItem = { sender: "assistant" | "user"; text: string };
type JobListing = {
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
type StoryReply = { title: string; story: string; takeaway: string; sources?: string[] };

const navigation = [
  { id: "resume" as const, label: "Resume Builder", icon: FileText },
  { id: "jobs" as const, label: "Job Search", icon: BriefcaseBusiness },
  { id: "interview" as const, label: "Interview Prep", icon: MessageCircleMore },
  { id: "stories" as const, label: "Motivation", icon: BookOpenText },
];

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("The PDF could not be read in your browser."));
    reader.onload = () => {
      const result = String(reader.result || "");
      resolve(result.includes(",") ? result.split(",", 2)[1] : result);
    };
    reader.readAsDataURL(file);
  });
}

function LoadingButton({ loading, children, className = "", ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { loading: boolean }) {
  return <button {...props} disabled={loading || props.disabled} className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] px-4 text-sm font-semibold text-white shadow-[0_12px_24px_rgba(29,78,216,0.16)] transition hover:-translate-y-0.5 hover:bg-[#1E40AF] disabled:cursor-not-allowed disabled:opacity-65 ${className}`}>{loading ? <LoaderCircle className="h-4 w-4 animate-spin" /> : children}</button>;
}

function Alert({ message, onClose }: { message: string; onClose?: () => void }) {
  return <div role="alert" className="flex items-start gap-3 rounded-xl border border-[#F4C5C8] bg-[#FFF5F5] px-4 py-3 text-sm text-[#A52731]"><X className="mt-0.5 h-4 w-4 shrink-0" /><p className="leading-5">{message}</p>{onClose && <button onClick={onClose} className="ml-auto text-[#A52731]" aria-label="Dismiss alert"><X className="h-4 w-4" /></button>}</div>;
}

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  const step = Number(eyebrow.slice(0, 2));
  return <header className="max-w-3xl"><p className="eyebrow">{eyebrow}</p><h1 className="mt-3 text-3xl font-bold tracking-[-0.045em] text-[#10203B] sm:text-[42px]">{title}</h1><p className="mt-3 max-w-2xl text-[15px] leading-7 text-[#5D6B82]">{description}</p><PreparationSignal activeStep={step} /></header>;
}

function PreparationSignal({ activeStep }: { activeStep: number }) {
  const steps = ["Profile", "Proof", "Practice", "Opportunity"];
  return <div className="preparation-signal" aria-label={`Preparation signal: step ${activeStep} of 4`}><span className="signal-label">PREPARATION SIGNAL</span><div className="signal-route">{steps.map((label, index) => <span key={label} className={`signal-step ${index + 1 <= activeStep ? "complete" : ""} ${index + 1 === activeStep ? "current" : ""}`}><i>{String(index + 1).padStart(2, "0")}</i><b>{label}</b></span>)}</div></div>;
}

function ResumeBuilder({ onResumeReady }: { onResumeReady: (id: string) => void }) {
  const [name, setName] = useState("");
  const [focus, setFocus] = useState("");
  const [skills, setSkills] = useState("");
  const [question, setQuestion] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [resumeId, setResumeId] = useState("");
  const [error, setError] = useState("");
  const [messages, setMessages] = useState<ChatItem[]>([{ sender: "assistant", text: "Share your resume and tell me the role you are pursuing. I’ll help you make each section clearer, more relevant, and more evidence-led." }]);
  const resumeMutation = trpc.career.resumeChat.useMutation();
  const loading = resumeMutation.isPending;

  async function askResume(event: FormEvent) {
    event.preventDefault();
    if (!question.trim()) return;
    if (!file && !resumeId) { setError("Upload a PDF resume before starting the optimization chat."); return; }
    const prompt = question.trim(); setQuestion(""); setError(""); setMessages((items) => [...items, { sender: "user", text: prompt }]);
    try {
      const response = await resumeMutation.mutateAsync({
        question: prompt,
        targetRole: focus,
        skills,
        resumeId: resumeId || undefined,
        file: file ? { name: file.name, type: "application/pdf", data: await fileToBase64(file) } : undefined,
      });
      if (response.resumeId) { setResumeId(response.resumeId); onResumeReady(response.resumeId); setFile(null); }
      setMessages((items) => [...items, { sender: "assistant", text: response.answer }]);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Unable to reach the resume service."); setMessages((items) => items.slice(0, -1)); setQuestion(prompt);
    }
  }

  function chooseFile(event: ChangeEvent<HTMLInputElement>) {
    const selected = event.target.files?.[0]; if (!selected) return;
    if (selected.type !== "application/pdf") { setError("Please upload a PDF document."); event.target.value = ""; return; }
    setFile(selected); setError("");
  }

  return <div className="space-y-8"><SectionHeading eyebrow="01 · RESUME BUILDER" title="Make your experience easier to believe." description="Add the essential context, upload your resume, and use the focused chat to refine it for a specific role." />
    <div className="grid gap-6 xl:grid-cols-[0.78fr_1.22fr]"><form onSubmit={askResume} className="panel p-5 sm:p-7"><div className="flex items-center justify-between"><div><p className="label">CAREER CONTEXT</p><h2 className="mt-2 text-xl font-bold tracking-[-0.035em]">Your working profile</h2></div><div className="icon-box"><FileText className="h-5 w-5" /></div></div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2"><label className="field"><span>Name</span><input value={name} onChange={(event) => setName(event.target.value)} placeholder="Your name" /></label><label className="field"><span>Target role</span><input value={focus} onChange={(event) => setFocus(event.target.value)} placeholder="e.g. Data Analyst" /></label></div>
      <label className="field mt-4"><span>Key skills</span><input value={skills} onChange={(event) => setSkills(event.target.value)} placeholder="e.g. SQL, research, stakeholder management" /></label>
      <label className="mt-4 block"><span className="mb-2 block text-sm font-semibold text-[#34435A]">Resume PDF</span><span className="file-drop"><UploadCloud className="h-5 w-5 shrink-0 text-[#2563EB]" /><span className="min-w-0"><strong>{file ? file.name : resumeId ? "Resume indexed and ready" : "Upload your resume"}</strong><small>{file ? "PDF selected and ready for review" : resumeId ? "Your stored resume context is active" : "PDF format only · processed by the secure Build You service"}</small></span><input type="file" accept="application/pdf" onChange={chooseFile} /></span></label>
      <div className="mt-6 rounded-2xl bg-[#F4F7FC] p-4"><p className="label">SUGGESTED START</p><p className="mt-2 text-sm leading-6 text-[#56657B]">Ask for a concise headline, stronger achievement language, or a targeted match to a job description.</p></div>
      <label className="field mt-5"><span>What would you like to improve?</span><textarea value={question} onChange={(event) => setQuestion(event.target.value)} placeholder="Help me strengthen my professional summary for a product analyst role." /></label>{error && <div className="mt-4"><Alert message={error} onClose={() => setError("")} /></div>}<LoadingButton type="submit" loading={loading} className="mt-5 w-full"><Sparkles className="h-4 w-4" />{loading ? "Reviewing your resume" : "Create a stronger draft"}</LoadingButton></form>
      <section className="panel flex min-h-[540px] flex-col overflow-hidden"><div className="flex items-center justify-between border-b border-[#E5EAF2] px-5 py-5 sm:px-7"><div><p className="label">OPTIMIZATION CHAT</p><h2 className="mt-2 text-xl font-bold tracking-[-0.035em]">Focused, resume-aware guidance</h2></div><span className={`status-dot ${resumeId ? "active" : ""}`}>{resumeId ? "Resume ready" : "Awaiting resume"}</span></div><div className="flex-1 space-y-4 overflow-y-auto bg-[#FBFCFE] p-5 sm:p-7">{messages.map((item, index) => <div key={`${item.sender}-${index}`} className={`chat-message ${item.sender === "user" ? "user" : "assistant"}`}>{item.text}</div>)}{loading && <div className="chat-message assistant"><LoaderCircle className="h-4 w-4 animate-spin" /></div>}</div><div className="border-t border-[#E5EAF2] p-4 sm:px-5"><p className="text-xs leading-5 text-[#738196]">Your messages are handled by the secure Build You RAG service and its server-side model.</p></div></section></div></div>;
}

function JobCard({ job }: { job: JobListing }) {
  return <article className="panel card-hover flex min-h-64 flex-col p-5"><div className="flex items-start justify-between gap-4"><span className="source-badge">{job.source}</span>{job.postedAt && <span className="text-xs text-[#7B8798]">{job.postedAt}</span>}</div><h2 className="mt-5 text-lg font-bold tracking-[-0.03em] text-[#152541]">{job.title}</h2><p className="mt-1 text-sm font-semibold text-[#52627B]">{job.company}</p><p className="mt-4 text-sm text-[#63718A]">{job.location}</p>{job.salary && <p className="mt-1 text-sm font-semibold text-[#178562]">{job.salary}</p>}<p className="mt-4 line-clamp-3 text-sm leading-6 text-[#64728A]">{job.description}</p><a className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-bold text-[#1D4ED8] hover:text-[#1E40AF]" href={job.url} target="_blank" rel="noreferrer">View listing <ArrowUpRight className="h-4 w-4" /></a></article>;
}

function JobSearch() {
  const [title, setTitle] = useState(""); const [location, setLocation] = useState(""); const [region, setRegion] = useState<"india" | "international">("india");
  const [jobs, setJobs] = useState<JobListing[]>([]); const [searched, setSearched] = useState(false); const [error, setError] = useState("");
  const jobsQuery = trpc.career.jobsSearch.useQuery({ title: title || "search", location, region }, { enabled: false, retry: false });
  const loading = jobsQuery.isFetching;
  async function findJobs(event: FormEvent) { event.preventDefault(); if (!title.trim()) { setError("Enter a job title to search for current opportunities."); return; } setError(""); setSearched(true); try { const response = await jobsQuery.refetch(); if (response.error) throw response.error; setJobs(response.data?.jobs ?? []); } catch (requestError) { setJobs([]); setError(requestError instanceof Error ? requestError.message : "Unable to reach the job search service."); } }
  return <div className="space-y-8"><SectionHeading eyebrow="02 · GLOBAL JOB SEARCH" title="Search where your next role could be." description="Use a job title and location to compare domestic and international opportunities from the configured job provider." />
    <form onSubmit={findJobs} className="panel p-5 sm:p-7"><div className="grid gap-4 lg:grid-cols-[1fr_1fr_auto] lg:items-end"><label className="field"><span>Job title</span><div className="input-icon"><Search className="h-4 w-4" /><input value={title} onChange={(event) => setTitle(event.target.value)} placeholder="e.g. UX Designer" /></div></label><label className="field"><span>Location</span><input value={location} onChange={(event) => setLocation(event.target.value)} placeholder={region === "india" ? "e.g. Bengaluru" : "e.g. Berlin"} /></label><LoadingButton type="submit" loading={loading} className="w-full lg:w-auto"><Search className="h-4 w-4" />{loading ? "Searching" : "Find current jobs"}</LoadingButton></div><div className="mt-5 flex flex-wrap items-center gap-3 border-t border-[#E7ECF3] pt-5"><span className="text-sm font-semibold text-[#405068]">Search scope</span><div className="toggle-group"><button type="button" aria-pressed={region === "india"} onClick={() => setRegion("india")} className={region === "india" ? "selected" : ""}>India</button><button type="button" aria-pressed={region === "international"} onClick={() => setRegion("international")} className={region === "international" ? "selected" : ""}>International</button></div><p className="text-xs text-[#748298]">Results open at their original listing source.</p></div></form>
    {error && <Alert message={error} onClose={() => setError("")} />}{loading && <div className="grid min-h-56 place-items-center"><div className="flex items-center gap-3 text-sm font-medium text-[#5D6B82]"><LoaderCircle className="h-5 w-5 animate-spin text-[#2563EB]" />Searching current listings</div></div>}{!loading && searched && !error && jobs.length === 0 && <div className="empty-state"><BriefcaseBusiness className="h-7 w-7" /><h2>No listings returned for this search.</h2><p>Try a broader title, a nearby location, or switch the search scope.</p></div>}{!loading && jobs.length > 0 && <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">{jobs.map((job) => <JobCard key={`${job.source}-${job.id}`} job={job} />)}</div>}{!searched && <div className="empty-state"><Search className="h-7 w-7" /><h2>Start with a precise role.</h2><p>We will return a clean, unified view of the current listings from the connected job source.</p></div>}</div>;
}

function InterviewPrep({ resumeId }: { resumeId: string }) {
  const [description, setDescription] = useState(""); const [message, setMessage] = useState(""); const [error, setError] = useState("");
  const [messages, setMessages] = useState<ChatItem[]>([{ sender: "assistant", text: "Paste the target job description, then ask me to begin. I will use the role context and your uploaded resume to run a focused mock interview." }]);
  const interviewMutation = trpc.career.interviewChat.useMutation();
  const loading = interviewMutation.isPending;
  async function continueInterview(event: FormEvent) { event.preventDefault(); if (!description.trim()) { setError("Paste a target job description before starting the practice interview."); return; } if (!message.trim()) return; const prompt = message.trim(); setMessage(""); setError(""); setMessages((items) => [...items, { sender: "user", text: prompt }]); try { const response = await interviewMutation.mutateAsync({ resumeId: resumeId || undefined, jobDescription: description, message: prompt }); setMessages((items) => [...items, { sender: "assistant", text: response.reply }]); } catch (requestError) { setMessages((items) => items.slice(0, -1)); setMessage(prompt); setError(requestError instanceof Error ? requestError.message : "Unable to reach the interview service."); } }
  return <div className="space-y-8"><SectionHeading eyebrow="03 · INTERVIEW PREPARATION" title="Practice with the role in view." description="Give the interview coach the target job description. It will use that context and your uploaded resume to challenge and evaluate your answers." /><div className="grid gap-6 xl:grid-cols-[0.78fr_1.22fr]"><section className="panel p-5 sm:p-7"><div className="flex items-center justify-between"><div><p className="label">ROLE CONTEXT</p><h2 className="mt-2 text-xl font-bold tracking-[-0.035em]">Target job description</h2></div><div className="icon-box"><GraduationCap className="h-5 w-5" /></div></div><textarea className="mt-5 min-h-80" value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Paste the responsibilities, requirements, and qualifications for the role you want." /><div className="mt-5 rounded-2xl bg-[#F4F7FC] p-4"><p className="label">CONTEXT CHECK</p><p className="mt-2 text-sm leading-6 text-[#5D6B82]">{resumeId ? "Your resume is connected to this session." : "No resume is connected yet. You can still practise from the job description."}</p></div></section><section className="panel flex min-h-[550px] flex-col overflow-hidden"><div className="border-b border-[#E5EAF2] px-5 py-5 sm:px-7"><p className="label">MOCK INTERVIEW</p><h2 className="mt-2 text-xl font-bold tracking-[-0.035em]">Respond, reflect, improve</h2></div><div className="flex-1 space-y-4 overflow-y-auto bg-[#FBFCFE] p-5 sm:p-7">{messages.map((item, index) => <div key={`${item.sender}-${index}`} className={`chat-message ${item.sender === "user" ? "user" : "assistant"}`}>{item.text}</div>)}{loading && <div className="chat-message assistant"><LoaderCircle className="h-4 w-4 animate-spin" /></div>}</div><form onSubmit={continueInterview} className="border-t border-[#E5EAF2] p-4 sm:p-5"><div className="flex items-end gap-3"><textarea className="min-h-11 flex-1" value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Ask to begin, or write your answer here." /><LoadingButton type="submit" loading={loading} className="h-11 w-11 shrink-0 px-0" aria-label="Send message"><Send className="h-4 w-4" /></LoadingButton></div>{error && <div className="mt-3"><Alert message={error} onClose={() => setError("")} /></div>}</form></section></div></div>;
}

function Motivation() {
  const [role, setRole] = useState(""); const [concern, setConcern] = useState(""); const [story, setStory] = useState<StoryReply | null>(null); const [error, setError] = useState("");
  const motivationMutation = trpc.career.motivationStory.useMutation();
  const loading = motivationMutation.isPending;
  async function getStory(event: FormEvent) { event.preventDefault(); if (!concern.trim()) { setError("Share what is making preparation difficult right now."); return; } setError(""); try { setStory(await motivationMutation.mutateAsync({ role, concern })); } catch (requestError) { setError(requestError instanceof Error ? requestError.message : "Unable to reach the motivation service."); } }
  return <div className="space-y-8"><SectionHeading eyebrow="04 · MOTIVATIONAL STORIES" title="Find a steadier way forward." description="Share the role you want and the part of preparation that feels difficult. The story guide will surface a role-relevant example and a practical next step." /><div className="grid gap-6 xl:grid-cols-[0.82fr_1.18fr]"><form onSubmit={getStory} className="panel p-5 sm:p-7"><div className="flex items-center justify-between"><div><p className="label">PERSONALIZED PROMPT</p><h2 className="mt-2 text-xl font-bold tracking-[-0.035em]">What do you need today?</h2></div><div className="icon-box"><Sparkles className="h-5 w-5" /></div></div><label className="field mt-6"><span>Career direction</span><input value={role} onChange={(event) => setRole(event.target.value)} placeholder="e.g. First product role" /></label><label className="field mt-4"><span>Your concern</span><textarea value={concern} onChange={(event) => setConcern(event.target.value)} placeholder="I am anxious that I do not have enough experience for the role." /></label>{error && <div className="mt-4"><Alert message={error} onClose={() => setError("")} /></div>}<LoadingButton type="submit" loading={loading} className="mt-5 w-full"><BookOpenText className="h-4 w-4" />{loading ? "Finding a relevant story" : "Find perspective"}</LoadingButton><p className="mt-4 text-xs leading-5 text-[#728096]">Stories are generated from the biography collection configured in your local backend.</p></form><section className="story-surface p-6 sm:p-9">{loading ? <div className="grid min-h-80 place-items-center text-sm font-medium text-[#52627B]"><span className="inline-flex items-center gap-3"><LoaderCircle className="h-5 w-5 animate-spin text-[#2563EB]" />Finding the right perspective</span></div> : story ? <div className="max-w-2xl"><span className="source-badge !bg-white/80">ROLE-RELEVANT STORY</span><h2 className="mt-5 text-3xl font-bold tracking-[-0.045em] text-[#13213B]">{story.title}</h2><p className="mt-6 whitespace-pre-line text-[15px] leading-8 text-[#43516A]">{story.story}</p><div className="mt-8 border-l-4 border-[#2563EB] bg-white/70 px-5 py-4"><p className="label">TAKEAWAY</p><p className="mt-2 font-semibold leading-6 text-[#28415F]">{story.takeaway}</p></div>{story.sources?.length ? <p className="mt-5 text-xs text-[#68778E]">Inspired by: {story.sources.join(", ")}</p> : null}</div> : <div className="grid min-h-80 place-items-center text-center"><div className="max-w-sm"><div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-white text-[#2563EB] shadow-sm"><Sparkles className="h-5 w-5" /></div><h2 className="mt-5 text-xl font-bold tracking-[-0.03em] text-[#1B2B46]">A useful story, not empty encouragement.</h2><p className="mt-3 text-sm leading-6 text-[#607089]">Describe the obstacle that is holding you back. Your result will be specific to the moment you are in.</p></div></div>}</section></div></div>;
}

export default function Home() {
  const [active, setActive] = useState<Module>("resume"); const [resumeId, setResumeId] = useState("");
  const content = active === "resume" ? <ResumeBuilder onResumeReady={setResumeId} /> : active === "jobs" ? <JobSearch /> : active === "interview" ? <InterviewPrep resumeId={resumeId} /> : <Motivation />;
  return <div className="min-h-screen bg-[#F7F9FC] text-[#152541]"><header className="sticky top-0 z-20 border-b border-[#E7ECF3] bg-white/90 backdrop-blur-xl"><div className="mx-auto flex min-h-[74px] max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8"><button className="flex items-center gap-3" onClick={() => setActive("resume")} aria-label="Go to Resume Builder"><span className="brand-mark" aria-hidden="true"><i /></span><span className="text-left"><strong className="block text-[17px] tracking-[-0.04em]">Build You</strong><small className="block text-[10px] font-semibold tracking-[0.13em] text-[#738196]">CAREER WORKSPACE</small></span></button><nav className="order-3 flex w-full gap-1 overflow-x-auto pb-1 sm:order-2 sm:w-auto sm:pb-0" aria-label="Build You modules">{navigation.map((item) => { const Icon = item.icon; const selected = active === item.id; return <button key={item.id} onClick={() => setActive(item.id)} className={`nav-link ${selected ? "selected" : ""}`}><span className="nav-marker" /><Icon className="h-4 w-4" />{item.label}</button>; })}</nav><div className="order-2 flex items-center gap-2 text-sm font-medium text-[#63718A] sm:order-3"><CheckCircle2 className="h-4 w-4 text-[#16A36D]" /><span className="hidden md:inline">Step by step</span></div></div></header><main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">{content}</main><footer className="border-t border-[#E7ECF3] bg-white"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-6 text-sm text-[#718096] sm:px-6 lg:px-8"><p>Build You helps you prepare with more clarity.</p><p className="text-xs">Resume · Jobs · Interview · Motivation</p></div></footer></div>;
}
