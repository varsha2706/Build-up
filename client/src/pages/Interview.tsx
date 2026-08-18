/**
 * Build You / Quiet Forge interview studio:
 * Feedback is framed as an actionable practice loop, never a permanent assessment.
 */
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { BarChart3, CheckCircle2, ChevronRight, Clock3, Lightbulb, Mic2, Play, RefreshCw, Send, Timer, Trophy } from "lucide-react";
import { PolarAngleAxis, PolarGrid, Radar, RadarChart, ResponsiveContainer } from "recharts";

const skillData = [{ skill: "Behavioral", score: 78 }, { skill: "Communication", score: 73 }, { skill: "System design", score: 61 }, { skill: "Data structures", score: 66 }, { skill: "Role knowledge", score: 75 }];

export default function Interview() {
  const [seconds, setSeconds] = useState(89);
  const [isRunning, setIsRunning] = useState(false);
  const [answer, setAnswer] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isRunning) return;
    const interval = window.setInterval(() => setSeconds((value) => value > 0 ? value - 1 : 90), 1000);
    return () => window.clearInterval(interval);
  }, [isRunning]);

  function submitAnswer() {
    if (!answer.trim()) { toast.error("Write a short response before asking for feedback."); return; }
    setSubmitted(true);
    setIsRunning(false);
    toast.success("Practice feedback is ready.");
  }
  const time = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;

  return (
    <div className="mx-auto max-w-[1440px]">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4"><div><p className="field-note">PRACTICE INTERVIEWS</p><h1 className="mt-2 text-[34px] font-extrabold tracking-[-0.055em] sm:text-[42px]">Practice until your thinking sounds like you.</h1><p className="mt-2 max-w-2xl text-sm leading-6 text-[#718197]">A low-stakes room for making your answers clearer, more structured, and more confident.</p></div><div className="flex rounded-2xl bg-[#E8EDF6] p-1.5"><button className="rounded-xl bg-white px-3.5 py-2 text-xs font-bold text-[#2F6BFF] shadow-sm">Behavioral</button><button onClick={() => toast.info("Role-specific question sets will arrive with connected AI services.")} className="px-3.5 py-2 text-xs font-bold text-[#74839A]">Role-specific</button></div></div>
      <section className="grid gap-6 xl:grid-cols-[1.35fr_0.65fr]">
        <div className="forge-card overflow-hidden rounded-[28px] border border-[#DCE5F2] bg-white shadow-[0_14px_34px_rgba(40,62,102,0.05)] dark:bg-white/5"><div className="flex items-center justify-between border-b border-[#E8EDF5] px-5 py-4 sm:px-7"><div className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-xl bg-[#E8EEFF] text-[#2F6BFF]"><Mic2 className="h-4 w-4" /></span><div><p className="text-sm font-extrabold">Interview room</p><p className="field-note mt-0.5">QUESTION 03 OF 06</p></div></div><div className={`flex items-center gap-2 rounded-full px-3 py-1.5 font-mono text-xs font-bold ${isRunning ? "bg-[#FFF4DE] text-[#B77712]" : "bg-[#F2F5F9] text-[#6B7B92]"}`}><Timer className="h-3.5 w-3.5" />{time}</div></div>
          <div className="p-5 sm:p-7"><div className="flex items-center gap-2 text-xs font-bold text-[#2F6BFF]"><span className="h-1.5 w-1.5 rounded-full bg-[#2F6BFF]" />SITUATION / ACTION / RESULT</div><h2 className="mt-4 max-w-3xl text-[26px] font-extrabold leading-[1.17] tracking-[-0.045em] sm:text-[31px]">Tell me about a time you had to create clarity when a project was moving in several directions.</h2><p className="mt-4 max-w-2xl text-sm leading-6 text-[#718197]">Use a specific situation. Explain your decision-making, then leave us with the impact.</p><textarea value={answer} onChange={(event) => setAnswer(event.target.value)} placeholder="Write or speak your response here…" className="mt-7 min-h-[182px] w-full resize-none rounded-[21px] border border-[#DFE7F2] bg-[#FBFCFE] p-4 text-sm leading-6 text-[#344861] outline-none transition focus:border-[#8EB0FF] focus:ring-4 focus:ring-[#2F6BFF]/10 dark:bg-white/5 dark:text-white" />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3"><div className="flex items-center gap-2"><button onClick={() => setIsRunning((value) => !value)} className={`inline-flex h-10 items-center gap-2 rounded-xl border px-3.5 text-xs font-bold transition ${isRunning ? "border-[#F0D6A9] bg-[#FFF8E9] text-[#B77712]" : "border-[#DDE6F1] text-[#61728A] hover:border-[#BFD0F5] hover:text-[#2F6BFF]"}`}>{isRunning ? <Clock3 className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}{isRunning ? "Pause timer" : "Start timer"}</button><button onClick={() => toast.info("Voice practice connects when voice input is enabled.")} className="grid h-10 w-10 place-items-center rounded-xl border border-[#DDE6F1] text-[#61728A] hover:border-[#BFD0F5] hover:text-[#2F6BFF]" aria-label="Use voice input"><Mic2 className="h-4 w-4" /></button></div><button onClick={submitAnswer} className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#2F6BFF] px-4 text-xs font-bold text-white transition hover:bg-[#3F78FF] active:scale-[0.97]">Get practice feedback <Send className="h-3.5 w-3.5" /></button></div>
            {submitted && <div className="mt-6 grid gap-3 rounded-[20px] border border-[#BFEAD9] bg-[#F1FBF7] p-4 sm:grid-cols-3"><div><p className="field-note !text-[#3C8D72]">CLARITY</p><p className="mt-1 text-xl font-extrabold text-[#158360]">78</p></div><div><p className="field-note !text-[#3C8D72]">WHAT WORKED</p><p className="mt-1 text-xs font-semibold leading-5 text-[#35675A]">You named a concrete decision and held your structure.</p></div><div><p className="field-note !text-[#3C8D72]">TRY NEXT</p><p className="mt-1 text-xs font-semibold leading-5 text-[#35675A]">End with a measurable result so the impact lands.</p></div></div>}
          </div></div>
        <aside className="forge-card rounded-[28px] bg-[#12213A] p-6 text-white shadow-[0_16px_35px_rgba(20,37,66,0.13)]"><p className="field-note !text-[#A8BEE2]">PRACTICE NOTE</p><h2 className="mt-3 text-[25px] font-extrabold leading-[1.12] tracking-[-0.045em]">The goal is not perfection. It is a stronger next answer.</h2><div className="mt-6 space-y-4 border-t border-white/10 pt-5">{["Name the situation in one sentence.", "Show what you chose and why.", "Close with evidence of impact."].map((tip, index) => <div key={tip} className="flex gap-3"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white/10 font-mono text-[10px] text-[#79E5BF]">0{index + 1}</span><p className="text-xs font-semibold leading-5 text-[#D2DDF0]">{tip}</p></div>)}</div><button onClick={() => { setAnswer(""); setSubmitted(false); setSeconds(90); setIsRunning(false); }} className="mt-7 inline-flex items-center gap-2 text-xs font-bold text-[#91B2FF] hover:text-white"><RefreshCw className="h-3.5 w-3.5" />Reset this practice</button></aside>
      </section>
      <section className="mt-7 grid gap-6 xl:grid-cols-[0.8fr_1.2fr]"><div className="rounded-[28px] border border-[#E1E8F3] bg-white p-6 shadow-[0_14px_34px_rgba(40,62,102,0.05)] dark:bg-white/5"><div className="flex items-center justify-between"><div><p className="field-note">SKILL SHAPE</p><h2 className="mt-2 text-xl font-extrabold tracking-[-0.04em]">What to develop next.</h2></div><BarChart3 className="h-5 w-5 text-[#2F6BFF]" /></div><div className="mt-5 h-[260px]"><ResponsiveContainer width="100%" height="100%"><RadarChart data={skillData}><PolarGrid stroke="#DCE5F2" /><PolarAngleAxis dataKey="skill" tick={{ fontSize: 10, fill: "#718197", fontWeight: 700 }} /><Radar dataKey="score" stroke="#2F6BFF" fill="#2F6BFF" fillOpacity={0.24} /></RadarChart></ResponsiveContainer></div></div><div className="rounded-[28px] border border-[#DCE9E4] bg-[#F1FBF7] p-6 dark:bg-[#102821]"><div className="flex items-start justify-between"><div><p className="field-note !text-[#3A876E]">PROGRESS SNAPSHOT</p><h2 className="mt-2 text-xl font-extrabold tracking-[-0.04em] text-[#183B33] dark:text-white">Your communication has gained shape.</h2></div><Trophy className="h-5 w-5 text-[#10B981]" /></div><div className="mt-6 grid gap-3 sm:grid-cols-3">{[{ label: "Sessions", value: "07" }, { label: "Average clarity", value: "73" }, { label: "Next focus", value: "Impact" }].map((item) => <div key={item.label} className="rounded-2xl bg-white/75 p-4 dark:bg-white/5"><p className="field-note !text-[#6E9B8D]">{item.label}</p><p className="mt-2 text-lg font-extrabold text-[#167C5B]">{item.value}</p></div>)}</div><div className="mt-5 flex items-center gap-2 text-xs font-semibold text-[#39806A]"><CheckCircle2 className="h-4 w-4" />Strong momentum in behavioral practice.</div></div></section>
    </div>
  );
}
