/**
 * Build You / Quiet Forge resume studio:
 * A split workbench places guided input beside the user's emerging proof of work.
 */
import { useState } from "react";
import { toast } from "sonner";
import { ArrowRight, Check, FileCheck2, FileText, PanelRightClose, Sparkles, WandSparkles } from "lucide-react";

const tips = ["Use impact-first statements", "Surface product operations skills", "Add one measurable outcome"];

export default function Resume() {
  const [summary, setSummary] = useState("Product-minded operations professional who turns ambiguous work into clear, measurable systems.");
  const [tightSpacing, setTightSpacing] = useState(false);
  const [showImpact, setShowImpact] = useState(true);

  function buildResume() {
    toast.success("Your targeted resume draft is ready to review.", { description: "Three suggestions were added to your workbench." });
  }

  return (
    <div className="mx-auto max-w-[1440px]">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
        <div><p className="field-note">BUILD YOUR RESUME</p><h1 className="mt-2 text-[34px] font-extrabold tracking-[-0.055em] sm:text-[42px]">Turn your experience into evidence.</h1><p className="mt-2 max-w-2xl text-sm leading-6 text-[#718197]">Shape a focused story for the opportunity you want—not a list of everything you have done.</p></div>
        <div className="rounded-full bg-[#E8FBF4] px-3.5 py-2 text-xs font-bold text-[#118560]"><span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#10B981]" />Autosaved just now</div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.94fr_1.06fr]">
        <section className="forge-card rounded-[28px] border border-[#E1E8F3] bg-white p-5 shadow-[0_14px_34px_rgba(40,62,102,0.05)] sm:p-7 dark:bg-white/5">
          <div className="flex items-start justify-between"><div><p className="field-note">YOUR MATERIALS</p><h2 className="mt-2 text-xl font-extrabold tracking-[-0.04em]">The right details, in the right order.</h2></div><FileText className="h-5 w-5 text-[#2F6BFF]" /></div>
          <div className="mt-6 space-y-5">
            <label className="block"><span className="mb-2 block text-xs font-bold text-[#425675]">Professional summary</span><textarea value={summary} onChange={(event) => setSummary(event.target.value)} className="min-h-28 w-full resize-none rounded-2xl border border-[#E1E8F2] bg-[#FBFCFE] p-3.5 text-sm leading-6 text-[#30435F] outline-none transition focus:border-[#8EB0FF] focus:ring-4 focus:ring-[#2F6BFF]/10 dark:bg-white/5 dark:text-white" /></label>
            <div className="grid gap-4 sm:grid-cols-2"><label className="block"><span className="mb-2 block text-xs font-bold text-[#425675]">Target role</span><input defaultValue="Product Operations Associate" className="h-11 w-full rounded-xl border border-[#E1E8F2] bg-[#FBFCFE] px-3.5 text-sm outline-none transition focus:border-[#8EB0FF] focus:ring-4 focus:ring-[#2F6BFF]/10 dark:bg-white/5" /></label><label className="block"><span className="mb-2 block text-xs font-bold text-[#425675]">Experience focus</span><select defaultValue="Operations" className="h-11 w-full rounded-xl border border-[#E1E8F2] bg-[#FBFCFE] px-3.5 text-sm outline-none transition focus:border-[#8EB0FF] focus:ring-4 focus:ring-[#2F6BFF]/10 dark:bg-white/5"><option>Operations</option><option>Product</option><option>Program management</option></select></label></div>
            <label className="block"><span className="mb-2 block text-xs font-bold text-[#425675]">Target job description</span><div className="flex h-[88px] items-center justify-center rounded-2xl border border-dashed border-[#BFD0F5] bg-[#F7F9FF] text-center"><div><FileCheck2 className="mx-auto h-5 w-5 text-[#2F6BFF]" /><p className="mt-2 text-xs font-bold text-[#41608F]">Drop a job description here</p><p className="mt-1 text-[11px] text-[#8392A8]">or paste role requirements</p></div></div></label>
          </div>
          <button onClick={buildResume} className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#2F6BFF] px-4 text-sm font-bold text-white shadow-[0_12px_25px_rgba(47,107,255,0.25)] transition hover:-translate-y-0.5 hover:bg-[#3F78FF] active:scale-[0.97]"><WandSparkles className="h-4 w-4" />Generate my targeted resume <ArrowRight className="h-4 w-4" /></button>
          <div className="mt-6 border-t border-[#EAEFF6] pt-5"><p className="field-note">BUILD YOU SUGGESTS</p><div className="mt-3 space-y-2.5">{tips.map((tip) => <div key={tip} className="flex items-center gap-2.5 text-xs font-medium text-[#52637A]"><span className="grid h-5 w-5 place-items-center rounded-full bg-[#E8FBF4] text-[#109C70]"><Check className="h-3 w-3" /></span>{tip}</div>)}</div></div>
        </section>

        <section className="forge-card overflow-hidden rounded-[28px] border border-[#DCE5F2] bg-[#EAF0FA] shadow-[0_14px_34px_rgba(40,62,102,0.06)] dark:bg-[#17233A]">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D8E2F0] bg-white/80 px-5 py-4 backdrop-blur dark:bg-white/5"><div><p className="field-note">LIVE PREVIEW</p><p className="mt-1 text-sm font-bold">Product Operations resume</p></div><div className="flex items-center gap-2"><button onClick={() => setTightSpacing((value) => !value)} className={`rounded-lg border px-2.5 py-1.5 text-xs font-bold transition ${tightSpacing ? "border-[#2F6BFF] bg-[#E8EEFF] text-[#2F6BFF]" : "border-[#E0E7F1] bg-white text-[#66758C]"}`}>Density</button><button onClick={() => setShowImpact((value) => !value)} className={`rounded-lg border px-2.5 py-1.5 text-xs font-bold transition ${showImpact ? "border-[#2F6BFF] bg-[#E8EEFF] text-[#2F6BFF]" : "border-[#E0E7F1] bg-white text-[#66758C]"}`}>Impact</button><PanelRightClose className="h-4 w-4 text-[#718197]" /></div></div>
          <div className="relative min-h-[720px] p-5 sm:p-8"><div className={`mx-auto max-w-[650px] bg-white px-8 py-9 text-[#1B2940] shadow-[0_22px_42px_rgba(30,50,89,0.16)] sm:px-12 sm:py-11 ${tightSpacing ? "leading-[1.35]" : "leading-[1.55]"}`}>
            <div className="flex items-start justify-between border-b-2 border-[#2F6BFF] pb-5"><div><h2 className="text-[29px] font-extrabold tracking-[-0.055em]">Asha Kumar</h2><p className="mt-1 text-sm font-semibold text-[#2F6BFF]">Product Operations · Systems Builder</p></div><p className="font-mono text-[10px] leading-5 text-[#6C7C92]">BENGALURU, IN<br />asha@email.com</p></div>
            <div className="mt-7"><p className="resume-label">SUMMARY</p><p className="mt-2 text-[12px] text-[#43536A]">{summary}</p></div>
            <div className="mt-6"><p className="resume-label">SELECTED EXPERIENCE</p><div className="mt-3"><div className="flex items-baseline justify-between gap-3"><p className="text-[13px] font-bold">Operations Analyst · Horizon Studio</p><p className="font-mono text-[10px] text-[#708097]">2023 — NOW</p></div><p className="mt-1 text-[11px] text-[#68788E]">Bengaluru, India</p>{showImpact && <ul className="mt-2 list-disc space-y-1 pl-4 text-[11px] text-[#43536A]"><li>Built intake systems that reduced handover ambiguity across product launches.</li><li>Partnered with cross-functional leads to turn weekly insights into action.</li></ul>}</div></div>
            <div className="mt-6"><p className="resume-label">STRENGTHS</p><div className="mt-2 flex flex-wrap gap-1.5">{["Program operations", "Process design", "Stakeholder communication", "User research"].map((skill) => <span key={skill} className="rounded bg-[#EDF2FF] px-2 py-1 text-[10px] font-bold text-[#315BBC]">{skill}</span>)}</div></div>
          </div><div className="absolute right-8 top-8 hidden rounded-xl border border-[#ABE9D2] bg-[#E8FBF4] px-3 py-2 shadow-sm sm:block"><p className="field-note !text-[#37836D]">ATS READINESS</p><p className="mt-1 text-sm font-extrabold text-[#178562]">Strong · 84</p></div></div>
        </section>
      </div>
    </div>
  );
}
