import { useMemo, useState } from 'react';

type Category = 'All' | 'AI Architecture' | 'Governance' | 'Productivity' | 'Media';

interface HubApp {
  id: string;
  name: string;
  url: string;
  category: Exclude<Category, 'All'>;
  tagline: string;
  description: string;
  tags: string[];
  status: 'Live' | 'Demo';
  featured?: boolean;
  accent: string;
}

const APPS: HubApp[] = [
  {
    id: 'architect-studio',
    name: 'Architect Studio',
    url: 'https://architect-studio.cloudage.workers.dev',
    category: 'AI Architecture',
    tagline: 'Five browser-first tools for AI, data & cloud architects',
    description:
      'PII Redactor, CSV Data Quality Profiler, LLM Cost & Model Router, FinOps Savings Planner and AI Governance Readiness Checker. Core tools run locally; optional Gemini insights run server-side via Cloudflare.',
    tags: ['PII', 'FinOps', 'LLM routing', 'Governance'],
    status: 'Live',
    featured: true,
    accent: 'text-sky-300 border-sky-400/30 bg-sky-400/10',
  },
  {
    id: 'rag-quality-lab',
    name: 'RAG Quality Lab',
    url: 'https://rag-quality-lab.cloudage.workers.dev',
    category: 'AI Architecture',
    tagline: 'Local retrieval evaluation workbench',
    description:
      'Tune chunk size, overlap, top-k and scoring, then measure relevance, recall, faithfulness and failure cases across sample regulated-finance documents. Runs locally in your browser.',
    tags: ['RAG', 'Evaluation', 'Faithfulness', 'Local-first'],
    status: 'Live',
    featured: true,
    accent: 'text-violet-300 border-violet-400/30 bg-violet-400/10',
  },
  {
    id: 'agent-flight-recorder',
    name: 'Agent Flight Recorder',
    url: 'https://agent-flight-recorder.cloudage.workers.dev',
    category: 'Governance',
    tagline: 'Replay, debug and govern agentic AI runs',
    description:
      'Step-by-step timeline replay of a multi-agent run with tool calls, prompts, policy checks, token/cost/latency, failure injection, blast-radius scoring and JSON incident export.',
    tags: ['Agents', 'Observability', 'Policy gates', 'Failure injection'],
    status: 'Live',
    featured: true,
    accent: 'text-emerald-300 border-emerald-400/30 bg-emerald-400/10',
  },
  {
    id: 'drive-transfer',
    name: 'Drive Transfer',
    url: 'https://drive-transfer.cloudage.workers.dev',
    category: 'Productivity',
    tagline: 'Move the folder. Skip the download.',
    description:
      'Drive-to-Drive migration and fast local-to-Drive upload with folder-structure preservation, duplicate detection and resumable progress. Demo mode · Google connection required for live files.',
    tags: ['Google Drive', 'OAuth', 'Resumable', 'Demo mode'],
    status: 'Demo',
    featured: true,
    accent: 'text-amber-300 border-amber-400/30 bg-amber-400/10',
  },
  {
    id: 'reelforge',
    name: 'ReelForge',
    url: 'https://reelforge.cloudage.workers.dev',
    category: 'Media',
    tagline: 'Idea in. Reel out. Pro presenter mode. Fully open source.',
    description:
      'Generic mode turns an idea into an editable short video. Pro mode is a presenter-reel studio: script-density checker, Veo clip planner, verbatim dual-font captions, framework graphics, AI badge, end card and verification — 100% in your browser, no API keys. MIT licensed.',
    tags: ['Pro presenter mode', 'Open source', 'Verbatim captions', 'Framework graphics'],
    status: 'Live',
    featured: true,
    accent: 'text-orange-300 border-orange-400/30 bg-orange-400/10',
  },
  {
    id: 'audioscribe',
    name: 'AudioScribe',
    url: 'https://audiscribe.cloudage.workers.dev',
    category: 'Media',
    tagline: 'AI audio & video transcription',
    description:
      'Transcribe meetings, interviews and recordings with Gemini-powered speech understanding, then copy or download the transcript.',
    tags: ['Transcription', 'Gemini', 'Audio', 'Video'],
    status: 'Live',
    accent: 'text-fuchsia-300 border-fuchsia-400/30 bg-fuchsia-400/10',
  },
  {
    id: 'unlockpdf',
    name: 'UnlockPDF',
    url: 'https://unlockpdf.cloudage.workers.dev',
    category: 'Productivity',
    tagline: 'Browser-based PDF tools',
    description:
      'Remove PDF passwords/permissions you own and run page operations locally in the browser — documents are not uploaded to a server.',
    tags: ['PDF', 'Local-first', 'Privacy'],
    status: 'Live',
    accent: 'text-rose-300 border-rose-400/30 bg-rose-400/10',
  },
  {
    id: 'cloudtrim',
    name: 'CloudTrim',
    url: 'https://cloudtrim.cloudage.workers.dev',
    category: 'Media',
    tagline: 'Browser-based video trimmer',
    description:
      'Trim video, extract audio and export GIFs in the browser with FFmpeg WebAssembly — no upload, no install.',
    tags: ['Video', 'FFmpeg WASM', 'GIF', 'Local-first'],
    status: 'Live',
    accent: 'text-cyan-300 border-cyan-400/30 bg-cyan-400/10',
  },
];

const CATEGORIES: Category[] = ['All', 'AI Architecture', 'Governance', 'Productivity', 'Media'];

const LINKS = {
  portfolio: 'https://adityadesaiz.github.io/portfolio/',
  resume: 'https://adityadesaiz.github.io/resume/',
  github: 'https://github.com/adityadesaiz',
  linkedin: 'https://www.linkedin.com/in/adityadesaiz/',
  email: 'mailto:aditya.desai.ai@gmail.com',
};

export default function App() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Category>('All');

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return APPS.filter((app) => {
      if (category !== 'All' && app.category !== category) return false;
      if (!q) return true;
      const haystack = [app.name, app.tagline, app.description, app.category, ...app.tags]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, category]);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-zinc-950 text-zinc-100">
      <div className="dot-grid" aria-hidden="true" />
      <div className="glow-purple" aria-hidden="true" />
      <div className="glow-sky" aria-hidden="true" />

      <header className="relative z-10 mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-5">
        <a href="https://www.cloudage.workers.dev" className="font-display text-lg font-bold tracking-tight">
          Cloud<span className="text-sky-400">Age</span>
        </a>
        <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-zinc-300" aria-label="Primary">
          <a className="hover:text-white" href="#apps">Apps</a>
          <a className="hover:text-white" href="#about">About</a>
          <a className="hover:text-white" href={LINKS.portfolio} target="_blank" rel="noreferrer">Portfolio</a>
          <a className="hover:text-white" href={LINKS.github} target="_blank" rel="noreferrer">GitHub</a>
          <a className="hover:text-white" href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        </nav>
      </header>

      <main className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-16">
        <section className="py-10 sm:py-14">
          <p className="badge-immersive inline-block text-sky-300">Edge micro-app ecosystem · Cloudflare Workers</p>
          <h1 className="font-display mt-5 max-w-3xl text-4xl font-bold leading-tight sm:text-5xl">
            Governed AI tools, built and hosted at the edge.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            Eight live micro-apps by <strong className="text-white">Aditya Shashikant Desai</strong>, AVP – AI, Data
            &amp; Cloud Architect &amp; CARO at MMFSL. Browser-first where possible, honest about demo mode where not.
          </p>
          <div className="mt-6 flex flex-wrap gap-2 text-xs text-zinc-300">
            {['~2.5 PB estate', '2025 Visionary Award', 'Databricks Certified Platform Architect', 'RBI / VAPT / DPDP Act 2023'].map(
              (proof) => (
                <span key={proof} className="rounded-full border border-zinc-700/70 bg-zinc-900/70 px-3 py-1.5">
                  {proof}
                </span>
              ),
            )}
          </div>
        </section>

        <section id="apps" aria-label="Applications">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="font-display text-2xl font-bold">Applications</h2>
            <label className="w-full sm:w-72">
              <span className="sr-only">Search apps</span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search apps, tags, categories…"
                className="w-full rounded-xl border border-zinc-700/70 bg-zinc-900/80 px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-sky-400 focus:outline-none"
              />
            </label>
          </div>

          <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                aria-pressed={category === c}
                className={
                  category === c
                    ? 'rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-black'
                    : 'rounded-full border border-zinc-700/70 bg-zinc-900/70 px-4 py-1.5 text-sm text-zinc-300 hover:text-white'
                }
              >
                {c}
              </button>
            ))}
          </div>

          {visible.length === 0 ? (
            <p className="mt-10 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 text-zinc-300">
              No apps match “{query}”. Try “RAG”, “PDF”, “agent” or clear the filter.
            </p>
          ) : (
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((app) => (
                <article key={app.id} className="bento-card gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className={`rounded-full border px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide ${app.accent}`}>
                        {app.category}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs text-zinc-400">
                        <span className={app.status === 'Live' ? 'pulse-green' : 'inline-block h-2 w-2 rounded-full bg-amber-400'} />
                        {app.status === 'Live' ? 'Live' : 'Demo mode'}
                      </span>
                    </div>
                    <h3 className="font-display mt-4 text-xl font-bold text-white">{app.name}</h3>
                    <p className="mt-1 text-sm font-medium text-zinc-200">{app.tagline}</p>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">{app.description}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {app.tags.map((tag) => (
                        <span key={tag} className="rounded-md bg-zinc-800/80 px-2 py-1 text-[11px] text-zinc-300">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <a className="btn-launch" href={app.url} target="_blank" rel="noreferrer">
                    Open {app.name} <span aria-hidden="true">↗</span>
                  </a>
                </article>
              ))}
            </div>
          )}
        </section>

        <section id="about" className="mt-14 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold">About the builder</h2>
          <p className="mt-3 max-w-3xl leading-relaxed text-zinc-300">
            Aditya Shashikant Desai is AVP – AI, Data &amp; Cloud Architect &amp; CARO at MMFSL, previously at Kotak
            Mahindra Bank and CloudAge Global Services. CloudAge is his public lab for governed GenAI, FinOps and
            edge micro-apps — each app is live, testable, and labelled honestly when it is still in demo mode.
          </p>
          <div className="mt-5 flex flex-wrap gap-3 text-sm">
            <a className="btn-launch" href={LINKS.portfolio} target="_blank" rel="noreferrer">Portfolio ↗</a>
            <a className="rounded-lg border border-zinc-700 px-4 py-2.5 font-semibold text-zinc-100 hover:bg-zinc-800" href={LINKS.resume} target="_blank" rel="noreferrer">Résumé</a>
            <a className="rounded-lg border border-zinc-700 px-4 py-2.5 font-semibold text-zinc-100 hover:bg-zinc-800" href={LINKS.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="rounded-lg border border-zinc-700 px-4 py-2.5 font-semibold text-zinc-100 hover:bg-zinc-800" href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="rounded-lg border border-zinc-700 px-4 py-2.5 font-semibold text-zinc-100 hover:bg-zinc-800" href={LINKS.email}>aditya.desai.ai@gmail.com</a>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-zinc-800/80">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-sm text-zinc-400">
          <p>© 2026 Aditya Shashikant Desai · CloudAge · Updated December 2026</p>
          <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Footer">
            <a className="hover:text-white" href={LINKS.portfolio} target="_blank" rel="noreferrer">Portfolio</a>
            <a className="hover:text-white" href={LINKS.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="hover:text-white" href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="hover:text-white" href={LINKS.email}>Email</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
