import { Link } from 'react-router-dom'

const designs = [
  {
    id: 1,
    to: '/design/1',
    title: 'Design 1',
    blurb: 'Cinematic blue marketing—animated radial gradients, particle field, parallax hero, glass nav',
  },
  {
    id: 2,
    to: '/design/2',
    title: 'Design 2',
    blurb: 'Enterprise platform story—circuit backdrop, faux-terminal hero, slate & cyan mono UI',
  },
  {
    id: 3,
    to: '/design/3',
    title: 'Design 3',
    blurb: 'Luxury dark editorial—gold & violet orbs, grain texture, refined motion, premium positioning',
  },
  {
    id: 4,
    to: '/design/4',
    title: 'Design 4',
    blurb: 'Neon abstract studio—mesh gradients, floating shapes, vivid accents, motion-led layout',
  },
  {
    id: 5,
    to: '/design/5',
    title: 'Design 5',
    blurb: 'Fluid creative landing—purple–pink–cyan flows, soft particles, bold agency energy',
  },
  {
    id: 6,
    to: '/design/6',
    title: 'Design 6',
    blurb: 'Terminal / CRT—green phosphor grid, scanlines, sidebar nav, infra & engineering tone',
  },
  {
    id: 7,
    to: '/design/7',
    title: 'Design 7',
    blurb: 'Stark brutalist monochrome—heavy type, raw blocks, high contrast, minimal ornament',
  },
  {
    id: 8,
    to: '/design/8',
    title: 'Design 8',
    blurb: 'IT services landing—capabilities, SLAs, proof, contact on warm paper with instrument UI',
  },
  {
    id: 9,
    to: '/design/9',
    title: 'Design 9',
    blurb: 'Horizontal story track—scroll-snap panels, wheel navigation, Syne type, Sibego narrative',
  },
] as const

/** Per-tile look: 1–5 mirror each design page palette + motifs; 6–9 unchanged. */
const cardShell: Record<
  (typeof designs)[number]['id'],
  {
    shell: string
    title: string
    blurb: string
    decor?: 'crt' | 'track' | 'ticks' | 'd1' | 'd2' | 'd3' | 'd4' | 'd5'
  }
> = {
  1: {
    shell:
      'rounded-xl border border-blue-500/30 bg-[radial-gradient(ellipse_120%_80%_at_30%_0%,#1e3a8a_0%,#0f172a_42%,#020617_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] ring-1 ring-blue-900/40',
    title:
      'text-xl font-black tracking-tight text-white drop-shadow-[0_0_24px_rgba(59,130,246,0.35)]',
    blurb: 'text-[0.82rem] leading-snug text-sky-100/70',
    decor: 'd1',
  },
  2: {
    shell:
      'rounded-lg border border-slate-700 bg-slate-950 bg-[linear-gradient(rgba(6,182,212,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.07)_1px,transparent_1px)] bg-[length:22px_22px] shadow-[inset_0_0_50px_rgba(0,0,0,0.55)]',
    title: 'font-mono text-lg font-bold tracking-tight text-white',
    blurb: 'font-mono text-[0.72rem] leading-snug text-slate-400',
    decor: 'd2',
  },
  3: {
    shell:
      'rounded-xl border border-amber-500/25 bg-gradient-to-b from-[#070707] via-[#101018] to-[#1a1424] shadow-[inset_0_0_100px_rgba(245,158,11,0.07)]',
    title:
      'bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500 bg-clip-text text-xl font-light tracking-[0.18em] text-transparent',
    blurb: 'text-[0.78rem] leading-snug tracking-wide text-amber-200/50',
    decor: 'd3',
  },
  4: {
    shell:
      'rounded-xl border border-white/10 bg-zinc-950 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.04)]',
    title:
      'bg-gradient-to-r from-fuchsia-400 via-cyan-300 to-violet-400 bg-clip-text text-xl font-bold tracking-tight text-transparent',
    blurb: 'text-[0.82rem] leading-snug text-zinc-500',
    decor: 'd4',
  },
  5: {
    shell:
      'rounded-xl border border-purple-500/25 bg-gradient-to-br from-[#1a0a2e] via-[#16213e] to-[#0f3460] shadow-[inset_0_0_60px_rgba(168,85,247,0.12)]',
    title: 'text-xl font-semibold tracking-tight text-white',
    blurb: 'text-[0.82rem] leading-snug text-cyan-100/55',
    decor: 'd5',
  },
  6: {
    shell:
      'rounded-lg border border-[#1f5c35] bg-[#0c120f] bg-[linear-gradient(rgba(34,197,94,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(34,197,94,0.07)_1px,transparent_1px)] bg-[length:18px_18px] shadow-[inset_0_0_60px_rgba(0,0,0,0.45)]',
    title: 'font-mono text-[1.05rem] font-semibold tracking-wide text-[#4ade80]',
    blurb: 'font-mono text-[0.8rem] leading-snug text-[#22c55e]/85',
    decor: 'crt',
  },
  7: {
    shell:
      'rounded-none border-4 border-neutral-950 bg-neutral-950 shadow-none dark:border-white dark:bg-black',
    title: 'font-sans text-xl font-black uppercase tracking-[0.12em] text-white',
    blurb: 'text-sm font-medium uppercase tracking-wider text-neutral-400',
  },
  8: {
    shell:
      'rounded-md border border-[#9a8b78] bg-[#ede6db] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.35),0_1px_0_rgba(0,0,0,0.06)] ring-1 ring-[#5c5248]/25 dark:border-[#8a7b6a] dark:bg-[#e8e0d4] dark:ring-[#3d362f]/40',
    title: 'font-serif text-[1.15rem] font-semibold tracking-tight text-[#1c1814]',
    blurb: 'font-serif text-[0.88rem] leading-snug text-[#3d342c]/90',
    decor: 'ticks',
  },
  9: {
    shell:
      'rounded-xl border border-indigo-500/25 bg-gradient-to-br from-[#12101c] via-[#16122a] to-[#0f0e18] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]',
    title: "font-['Syne',system-ui,sans-serif] text-[1.15rem] font-semibold tracking-tight text-indigo-100",
    blurb: "font-['Syne',system-ui,sans-serif] text-[0.82rem] leading-snug text-indigo-200/75",
    decor: 'track',
  },
}

const linkBase =
  'relative flex min-h-40 flex-col items-center justify-center gap-2 px-5 py-6 text-center no-underline transition [box-shadow:0_1px_0_rgba(0,0,0,0.04)] hover:-translate-y-0.5 hover:shadow-[var(--shadow)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--accent)]'

export function Home() {
  return (
    <main className="mx-auto box-border flex min-h-0 w-full min-w-0 max-w-[1126px] flex-1 flex-col items-center justify-center border-x border-[var(--border)] bg-[var(--bg)] px-6 pb-16 pt-12 text-center text-[var(--text-h)]">
      <p className="mb-2 mt-0 font-[family-name:var(--heading)] text-sm font-medium tracking-[0.2em] text-[var(--accent)]">
        SIBEGO
      </p>
      <h1 className="mb-3 mt-0 max-w-[20ch] font-[family-name:var(--heading)] text-4xl font-medium tracking-[-0.04em] md:text-5xl">
        Design gallery
      </h1>
      <p className="mb-2 max-w-[36ch] text-[var(--text)]">
        Sibego is an IT company—this gallery collects interface studies and marketing concepts.
      </p>
      <p className="mb-10 max-w-[32ch] text-[0.95rem] text-[var(--text)]">
        Open any tile to explore a full-page design.
      </p>
      <nav
        className="grid w-full max-w-[900px] grid-cols-1 gap-5 md:grid-cols-3"
        aria-label="Website design navigation"
      >
        {designs.map((d) => {
          const v = cardShell[d.id]
          const hoverBorder = (() => {
            switch (d.id) {
              case 1:
                return 'hover:border-sky-400/65'
              case 2:
                return 'hover:border-cyan-500/75'
              case 3:
                return 'hover:border-amber-400/55'
              case 4:
                return 'hover:border-fuchsia-500/50'
              case 5:
                return 'hover:border-purple-400/60'
              case 6:
                return 'hover:border-[#34d399]'
              case 7:
                return 'hover:border-neutral-800 dark:hover:border-neutral-200'
              case 8:
                return 'hover:border-[#7a6a58]'
              default:
                return 'hover:border-[var(--accent-border)]'
            }
          })()
          return (
            <Link
              key={d.to}
              to={d.to}
              className={`${linkBase} ${v.shell} ${hoverBorder} overflow-hidden`}
            >
              {v.decor === 'crt' ? (
                <span
                  className="pointer-events-none absolute inset-0 z-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,0,0,0.12)_2px,rgba(0,0,0,0.12)_4px)] opacity-60 mix-blend-multiply dark:mix-blend-overlay"
                  aria-hidden
                />
              ) : null}
              {v.decor === 'track' ? (
                <span
                  className="pointer-events-none absolute inset-0 z-0 flex opacity-[0.22]"
                  aria-hidden
                >
                  <span className="h-full w-[14%] border-r border-white/25 bg-indigo-600/20" />
                  <span className="h-full w-[14%] border-r border-white/25 bg-violet-600/15" />
                  <span className="h-full w-[14%] border-r border-white/25 bg-fuchsia-600/10" />
                  <span className="h-full w-[14%] border-r border-white/25 bg-indigo-500/15" />
                  <span className="h-full w-[14%] border-r border-white/25 bg-sky-500/10" />
                  <span className="h-full flex-1 bg-indigo-900/10" />
                </span>
              ) : null}
              {v.decor === 'ticks' ? (
                <>
                  <span
                    className="pointer-events-none absolute left-2 top-2 h-4 w-px bg-[#5c5248]/35"
                    aria-hidden
                  />
                  <span
                    className="pointer-events-none absolute left-2 top-2 h-px w-4 bg-[#5c5248]/35"
                    aria-hidden
                  />
                  <span
                    className="pointer-events-none absolute bottom-2 right-2 h-4 w-px bg-[#5c5248]/35"
                    aria-hidden
                  />
                  <span
                    className="pointer-events-none absolute bottom-2 right-2 h-px w-4 bg-[#5c5248]/35"
                    aria-hidden
                  />
                </>
              ) : null}
              {v.decor === 'd1' ? (
                <span className="pointer-events-none absolute inset-0 z-0" aria-hidden>
                  <span className="absolute -right-6 -top-10 h-36 w-36 rounded-full bg-blue-600/50 blur-3xl" />
                  <span className="absolute -bottom-12 -left-8 h-40 w-40 rounded-full bg-cyan-400/25 blur-3xl" />
                  <span className="absolute inset-0 opacity-[0.16] bg-[linear-gradient(rgba(255,255,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.07)_1px,transparent_1px)] bg-[length:14px_14px]" />
                </span>
              ) : null}
              {v.decor === 'd2' ? (
                <span
                  className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
                  aria-hidden
                >
                  <span className="absolute inset-0 opacity-35 bg-[radial-gradient(circle_at_65%_35%,rgba(6,182,212,0.28),transparent_58%)]" />
                  <span className="absolute left-0 right-0 top-[22%] h-px bg-gradient-to-r from-transparent via-cyan-400/70 to-transparent shadow-[0_0_14px_rgba(34,211,238,0.45)]" />
                  <span className="absolute bottom-3 left-3 flex items-center gap-1 rounded border border-slate-700/95 bg-slate-900/95 px-2 py-1 shadow-sm">
                    <span className="size-1.5 shrink-0 rounded-full bg-red-500" />
                    <span className="size-1.5 shrink-0 rounded-full bg-amber-400" />
                    <span className="size-1.5 shrink-0 rounded-full bg-emerald-500" />
                    <span className="ml-0.5 font-mono text-[8px] leading-none text-slate-500">
                      sibego@tile:~
                    </span>
                  </span>
                </span>
              ) : null}
              {v.decor === 'd3' ? (
                <span className="pointer-events-none absolute inset-0 z-0" aria-hidden>
                  <span className="absolute -right-10 -top-20 size-56 rounded-full bg-amber-500/12 blur-3xl" />
                  <span className="absolute -bottom-14 -left-12 size-52 rounded-full bg-purple-600/12 blur-3xl" />
                  <span className="absolute right-3 top-3 size-[3.25rem] rounded-full border border-amber-500/20" />
                  <span className="absolute right-5 top-5 size-7 rounded-full border border-amber-400/30" />
                </span>
              ) : null}
              {v.decor === 'd4' ? (
                <span
                  className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
                  aria-hidden
                >
                  <span className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[length:28px_28px]" />
                  <span className="absolute -left-8 top-1/2 h-28 w-32 -translate-y-1/2 rounded-full bg-[#FF0080]/40 blur-2xl" />
                  <span className="absolute right-0 top-0 h-32 w-32 translate-x-1/4 -translate-y-1/4 rounded-full bg-[#00D4FF]/28 blur-2xl" />
                  <span className="absolute bottom-1 left-[28%] h-24 w-40 rounded-full bg-[#7B68EE]/35 blur-2xl" />
                  <span className="absolute right-[18%] top-[38%] h-16 w-16 rounded-full bg-[#FFD23F]/25 blur-xl" />
                </span>
              ) : null}
              {v.decor === 'd5' ? (
                <span
                  className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
                  aria-hidden
                >
                  <span className="absolute -left-[22%] -top-[28%] h-48 w-48 rounded-full bg-purple-600/40 blur-3xl" />
                  <span className="absolute -bottom-[28%] -right-[18%] h-52 w-52 rounded-full bg-cyan-500/28 blur-3xl" />
                  <span className="absolute left-[32%] top-[52%] h-36 w-44 rounded-full bg-pink-500/22 blur-3xl" />
                  <span className="absolute right-[8%] top-[20%] h-28 w-28 rounded-full bg-orange-500/15 blur-2xl" />
                </span>
              ) : null}
              <span className={`relative z-[1] ${v.title}`}>{d.title}</span>
              <span className={`relative z-[1] max-w-[32ch] text-[0.95rem] ${v.blurb}`}>
                {d.blurb}
              </span>
            </Link>
          )
        })}
      </nav>
    </main>
  )
}
