/**
 * Build You / Quiet Forge design reminder:
 * Anchored navigation rail + open editorial workbench. Use Build Blue for action,
 * Emerald for earned progress, and monospace Field Notes for small annotations.
 */
import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import {
  Bell,
  BookHeart,
  BriefcaseBusiness,
  FilePenLine,
  LayoutDashboard,
  Menu,
  Mic2,
  Moon,
  Search,
  Settings2,
  Sun,
  X,
} from "lucide-react";

const navItems = [
  { href: "/", label: "Your Journey", icon: LayoutDashboard },
  { href: "/resume", label: "Build Your Resume", icon: FilePenLine },
  { href: "/jobs", label: "Find Opportunities", icon: BriefcaseBusiness },
  { href: "/interview", label: "Practice Interviews", icon: Mic2 },
  { href: "/motivation", label: "Grit & Glory", icon: BookHeart },
  { href: "/profile", label: "Profile & Settings", icon: Settings2 },
];

function RailContent({ onNavigate }: { onNavigate?: () => void }) {
  const [location] = useLocation();

  return (
    <div className="flex h-full flex-col">
      <Link href="/" className="mb-9 flex items-center gap-3 px-1" onClick={onNavigate}>
        <img
          src="/manus-storage/build-you-logo_3d518770.png"
          alt="Build You"
          className="h-10 w-10 rounded-[13px] shadow-[0_8px_24px_rgba(47,107,255,0.22)]"
        />
        <div>
          <p className="text-[17px] font-extrabold tracking-[-0.045em] text-[#142033]">Build You</p>
          <p className="field-note mt-0.5">CAREER STUDIO</p>
        </div>
      </Link>

      <p className="field-note mb-3 px-3">WORKSPACE</p>
      <nav className="space-y-1.5" aria-label="Main navigation">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={`group flex items-center gap-3 rounded-2xl px-3 py-2.5 text-[13px] font-semibold transition-all duration-200 ${
                isActive
                  ? "bg-[#E8EEFF] text-[#225AE5] shadow-[inset_0_0_0_1px_rgba(47,107,255,0.10)]"
                  : "text-[#61708A] hover:bg-[#F3F6FF] hover:text-[#273B5B]"
              }`}
            >
              <Icon className={`h-[18px] w-[18px] ${isActive ? "text-[#2F6BFF]" : "text-[#8290A7] group-hover:text-[#526987]"}`} />
              <span>{item.label}</span>
              {isActive && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-[#10B981]" />}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto rounded-[22px] bg-[#12213A] p-4 text-white shadow-[0_18px_35px_rgba(17,34,60,0.16)]">
        <div className="mb-3 flex items-center justify-between">
          <span className="field-note !text-[#9EB4D5]">PREPARATION</span>
          <span className="font-mono text-xs font-semibold text-[#79E5BF]">72%</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-white/15">
          <div className="h-full w-[72%] rounded-full bg-[#10B981]" />
        </div>
        <p className="mt-3 text-xs leading-5 text-[#D6E0F0]">Three focused steps this week will move your signal forward.</p>
      </div>
    </div>
  );
}

export default function DashboardShell({ children }: { children: ReactNode }) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  return (
    <div className="min-h-screen bg-[#F4F7FC] text-[#142033] dark:bg-[#0E1524] dark:text-[#F2F6FC] lg:flex">
      <aside className="sticky top-0 z-30 hidden h-screen w-[248px] shrink-0 border-r border-[#E7ECF5] bg-white px-5 py-7 dark:border-white/10 dark:bg-[#111B2D] lg:block">
        <RailContent />
      </aside>

      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <button className="absolute inset-0 bg-[#0B1630]/35 backdrop-blur-[2px]" aria-label="Close menu" onClick={() => setMobileNavOpen(false)} />
          <aside className="relative h-full w-[280px] bg-white px-5 py-7 shadow-2xl dark:bg-[#111B2D]">
            <button className="absolute right-5 top-6 rounded-xl p-2 text-[#66758C] hover:bg-[#F2F5FA]" onClick={() => setMobileNavOpen(false)} aria-label="Close navigation">
              <X className="h-5 w-5" />
            </button>
            <RailContent onNavigate={() => setMobileNavOpen(false)} />
          </aside>
        </div>
      )}

      <div className="min-h-screen min-w-0 flex-1">
        <header className="sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-[#E8EDF5]/90 bg-[#F4F7FC]/80 px-5 backdrop-blur-xl dark:border-white/10 dark:bg-[#0E1524]/80 sm:px-8 lg:px-10">
          <div className="flex items-center gap-3">
            <button onClick={() => setMobileNavOpen(true)} className="rounded-xl p-2 text-[#425675] hover:bg-white lg:hidden" aria-label="Open navigation">
              <Menu className="h-5 w-5" />
            </button>
            <div className="relative hidden w-[280px] sm:block">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8492A7]" />
              <input className="h-10 w-full rounded-xl border border-[#E5EBF4] bg-white pl-10 pr-4 text-sm outline-none transition focus:border-[#90B0FF] focus:ring-4 focus:ring-[#2F6BFF]/10 dark:bg-white/5" placeholder="Search your workspace" aria-label="Search your workspace" />
            </div>
            <span className="field-note hidden sm:inline">CMD + K</span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button onClick={() => setIsDark((value) => !value)} className="grid h-10 w-10 place-items-center rounded-xl border border-[#E5EBF4] bg-white text-[#63728A] transition hover:-translate-y-0.5 hover:text-[#2F6BFF] dark:bg-white/5" aria-label="Toggle color theme">
              {isDark ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
            </button>
            <button className="relative grid h-10 w-10 place-items-center rounded-xl border border-[#E5EBF4] bg-white text-[#63728A] transition hover:-translate-y-0.5 hover:text-[#2F6BFF] dark:bg-white/5" aria-label="Notifications">
              <Bell className="h-4.5 w-4.5" />
              <span className="absolute right-2.5 top-2.5 h-1.5 w-1.5 rounded-full bg-[#10B981] ring-2 ring-white" />
            </button>
            <Link href="/profile" className="ml-1 flex items-center gap-2 rounded-xl px-1.5 py-1 transition hover:bg-white dark:hover:bg-white/5">
              <img src="/manus-storage/build-you-profile_84e1932b.jpg" alt="Your profile" className="h-8 w-8 rounded-lg object-cover" />
              <span className="hidden text-sm font-bold text-[#2A3D5A] dark:text-white sm:block">Asha</span>
            </Link>
          </div>
        </header>
        <main className="px-5 pb-10 pt-7 sm:px-8 lg:px-10 lg:pt-7">
          <div className="mb-6 hidden items-center gap-3 overflow-hidden lg:flex" aria-label="Preparation Signal">
            <p className="field-note w-[116px] shrink-0">PREPARATION SIGNAL</p>
            <div className="signal-track flex min-w-[410px] flex-1 items-center justify-between">
              {[
                ["01", "PROFILE"],
                ["02", "PROOF"],
                ["03", "PRACTICE"],
                ["04", "OPPORTUNITY"],
              ].map(([number, label], index) => (
                <span key={label} className="relative z-10 flex items-center gap-2 bg-[#F4F7FC] pr-5 text-[10px] font-bold tracking-[0.12em] text-[#7A899E] dark:bg-[#0E1524]">
                  <span className={`grid h-5 w-5 place-items-center rounded-full font-mono text-[9px] ${index < 3 ? "bg-[#E8EEFF] text-[#2F6BFF]" : "bg-[#E8FBF4] text-[#118560]"}`}>{number}</span>{label}
                </span>
              ))}
            </div>
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}
