import { useRef, useState, useEffect } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  Server,
  ShieldHalf,
  Network,
  Headphones,
  ArrowUpRight,
  Activity,
  Menu,
  X,
  Compass,
  FileText,
} from 'lucide-react';
import { DesignExitBar } from '../components/DesignExitBar';

const navItems = [
  { id: 'overview', label: 'Overview' },
  { id: 'channels', label: 'Channels' },
  { id: 'telemetry', label: 'Telemetry' },
  { id: 'protocol', label: 'Protocol' },
  { id: 'dispatches', label: 'Dispatches' },
  { id: 'baseline', label: 'Baseline' },
  { id: 'briefing', label: 'Briefing' },
] as const;

const protocolSteps = [
  {
    code: 'PH-01',
    title: 'Discovery & assessment',
    body: 'We inventory your stack, vendors, and pain points—networks, identity, endpoints, and cloud—then agree on scope, risk, and a realistic timeline.',
  },
  {
    code: 'PH-02',
    title: 'Pilot & hardening',
    body: 'Sibego implements changes in controlled windows: patching, backup drills, access reviews, and failover tests until operations sign off.',
  },
  {
    code: 'PH-03',
    title: 'Run & improve',
    body: 'Ongoing monitoring, ticketing, and quarterly reviews keep SLAs honest. You get clear owners, runbooks, and reporting—not a black box.',
  },
] as const;

const dispatches = [
  {
    ref: 'DSP-2184',
    quote:
      'Our migration was unglamorous infrastructure work—Sibego owned cutovers, comms, and rollback plans until the last VLAN was right.',
    attribution: 'IT Director',
    org: 'Northsea Freight',
  },
  {
    ref: 'DSP-2201',
    quote:
      'Finally an IT partner who documents what they changed, why, and how to undo it. Our auditors stopped asking for screenshots.',
    attribution: 'VP Operations',
    org: 'Ledgerline',
  },
  {
    ref: 'DSP-2197',
    quote:
      'Sibego runs our service desk and our datacenter footprint. Same ticket queue, same engineers on the bridge—no mystery outsourcing layer.',
    attribution: 'Platform architect',
    org: 'Quietgrid',
  },
] as const;

const baselineRows = [
  { metric: 'Critical incident response', value: '≤ 15 min', note: 'Business hours SLA' },
  { metric: 'Patch cadence', value: 'Monthly', note: '+ emergency CVE path' },
  { metric: 'Backup restore test', value: 'Quarterly', note: 'Documented restore run' },
  { metric: 'Support channel', value: 'Portal + phone', note: 'Named service lead' },
] as const;

const channels = [
  {
    id: '01',
    title: 'Managed infrastructure',
    detail:
      'Servers, virtualization, cloud estates, and observability—patching, capacity, and backups handled with clear runbooks.',
    icon: Server,
  },
  {
    id: '02',
    title: 'Security & compliance',
    detail:
      'Identity, endpoint protection, firewalls, and encryption aligned to what your regulators and insurers actually expect.',
    icon: ShieldHalf,
  },
  {
    id: '03',
    title: 'Networks & connectivity',
    detail:
      'LAN/WAN, Wi‑Fi, SD‑WAN, and datacenter links—designed for uptime, segmented for risk, documented for your team.',
    icon: Network,
  },
  {
    id: '04',
    title: 'Workplace & service desk',
    detail:
      'Devices, Microsoft 365 or Google Workspace, and a helpdesk with real SLAs—one place for employees to get unstuck.',
    icon: Headphones,
  },
] as const;

const telemetry = [
  { label: 'UPTIME', value: '99.94', unit: '%' },
  { label: 'P1 RESPONSE', value: '14', unit: 'min' },
  { label: 'SITES', value: '142', unit: '' },
  { label: 'FAILED CHG', value: '0', unit: '' },
] as const;

function FieldGrid() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full text-[#1a1816]/[0.07]"
      aria-hidden
    >
      <defs>
        <pattern id="design8-grid" width="48" height="48" patternUnits="userSpaceOnUse">
          <path d="M 48 0 L 0 0 0 48" fill="none" stroke="currentColor" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#design8-grid)" />
    </svg>
  );
}

function SweepArc() {
  return (
    <motion.div
      className="pointer-events-none absolute -right-[20%] top-1/2 h-[min(140vw,900px)] w-[min(140vw,900px)] -translate-y-1/2 rounded-full border border-[#1a1816]/[0.08]"
      aria-hidden
    >
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          background:
            'conic-gradient(from 0deg, transparent 0deg, transparent 300deg, rgba(170,59,255,0.14) 360deg)',
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
      />
      <div className="absolute inset-[12%] rounded-full border border-dashed border-[#1a1816]/10" />
    </motion.div>
  );
}

function StationNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <nav
      className="fixed top-10 left-0 right-0 z-[55] border-b border-[#1a1816]/15 bg-[#ded8ce]/92 backdrop-blur-md"
      aria-label="Sibego — IT services"
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-5 md:px-10">
        <a
          href="#overview"
          className="group inline-flex items-center gap-3 no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#aa3bff]"
        >
          <Compass
            className="h-4 w-4 shrink-0 text-[#aa3bff] transition-transform group-hover:rotate-45"
            strokeWidth={1.5}
            aria-hidden
          />
          <span className="flex flex-col leading-none">
            <span className="font-[family-name:var(--font-display)] text-lg tracking-tight text-[#1a1816] md:text-xl">
              Sibego
            </span>
            <span className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.22em] text-[#5c5650]">
              IT company · Design 08
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="rounded-sm px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#5c5650] no-underline transition-colors hover:text-[#1a1816] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#aa3bff]"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#briefing"
            className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-[#aa3bff] no-underline underline-offset-4 hover:underline sm:inline"
          >
            Contact
          </a>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded border border-[#1a1816]/20 text-[#1a1816] md:hidden"
            aria-expanded={open}
            aria-controls="station-nav-panel"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="station-nav-panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#1a1816]/10 md:hidden"
          >
            <ul className="flex flex-col px-5 py-4">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="block border-b border-[#1a1816]/10 py-3 font-mono text-xs uppercase tracking-[0.18em] text-[#1a1816] no-underline last:border-0"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </nav>
  );
}

function ChannelRow({
  channel,
  index,
}: {
  channel: (typeof channels)[number];
  index: number;
}) {
  const Icon = channel.icon;
  return (
    <motion.article
      initial={{ opacity: 0, x: -28 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative border-t border-[#1a1816]/15 py-8 md:py-10"
    >
      <div className="grid gap-6 md:grid-cols-[auto_1fr_auto] md:items-start md:gap-10">
        <div className="flex items-baseline gap-3 font-mono text-xs tracking-[0.2em] text-[#5c5650]">
          <span className="text-[#aa3bff]">CH</span>
          <span className="text-[#1a1816]">{channel.id}</span>
        </div>
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-normal tracking-tight text-[#1a1816] md:text-3xl">
            {channel.title}
          </h2>
          <p className="mt-3 max-w-xl text-[0.95rem] leading-relaxed text-[#5c5650] md:text-base">
            {channel.detail}
          </p>
        </div>
        <div className="flex justify-start md:justify-end">
          <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#1a1816]/20 bg-[#f3efe8] text-[#1a1816] transition-colors duration-300 group-hover:border-[#aa3bff]/50 group-hover:text-[#aa3bff] md:h-16 md:w-16">
            <Icon className="h-6 w-6 md:h-7 md:w-7" strokeWidth={1.25} aria-hidden />
          </div>
        </div>
      </div>
      <motion.div
        className="pointer-events-none absolute bottom-0 left-0 h-px origin-left bg-[#aa3bff]"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.9, delay: 0.15 + index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      />
    </motion.article>
  );
}

function HeroCoordinate() {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 80, damping: 28 });
  const springY = useSpring(my, { stiffness: 80, damping: 28 });
  const tiltX = useTransform(springY, [-80, 80], [6, -6]);
  const tiltY = useTransform(springX, [-80, 80], [-8, 8]);
  const shadow = useMotionTemplate`drop-shadow(${springX}px ${springY}px 28px rgba(26,24,22,0.12))`;

  function onMove(e: React.PointerEvent) {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set(e.clientX - (r.left + r.width / 2));
    my.set(e.clientY - (r.top + r.height / 2));
  }

  function onLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ rotateX: tiltX, rotateY: tiltY, transformStyle: 'preserve-3d', filter: shadow }}
      className="relative mx-auto aspect-square max-w-[280px] cursor-crosshair rounded-2xl border border-[#1a1816]/20 bg-[#f3efe8] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] md:mx-0 md:max-w-none"
    >
      <div className="absolute inset-3 rounded-lg border border-dashed border-[#1a1816]/15" />
      <div className="relative flex h-full flex-col justify-between font-mono text-[10px] uppercase tracking-widest text-[#5c5650]">
        <div className="flex justify-between">
          <span>SIBEGO</span>
          <span className="text-[#aa3bff]">LIVE</span>
        </div>
        <div className="space-y-1 text-center text-[#1a1816]">
          <div className="text-xs tracking-[0.35em]">N 52°22&apos;</div>
          <div className="text-xs tracking-[0.35em]">E 04°53&apos;</div>
        </div>
        <div className="flex items-end justify-between">
          <Activity className="h-4 w-4 text-[var(--sibego)]" aria-hidden />
          <span>σ 0.02</span>
        </div>
      </div>
    </motion.div>
  );
}

export function Design8() {
  useEffect(() => {
    const previous = document.title;
    document.title = 'Sibego · IT services';
    return () => {
      document.title = previous;
    };
  }, []);

  return (
    <>
      <DesignExitBar />
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=IBM+Plex+Mono:wght@400;500&display=swap');
        .design8-root {
          --font-display: "Instrument Serif", Georgia, serif;
          --font-mono: "IBM Plex Mono", ui-monospace, monospace;
          --sibego: #aa3bff;
        }
      `}</style>
      <div className="design8-root relative min-h-svh">
        <StationNav />
        <main
          className="relative min-h-svh overflow-x-hidden bg-[#ded8ce] pt-24 text-[#1a1816]"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.35] mix-blend-multiply"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.09'/%3E%3C/svg%3E")`,
          }}
          aria-hidden
        />
        <FieldGrid />
        <SweepArc />

        <div className="relative z-10 mx-auto max-w-6xl px-5 pb-24 pt-8 md:px-10 md:pt-12">
          <header
            id="relay"
            className="scroll-mt-28 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:items-end"
          >
            <div>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="mb-6 font-mono text-xs tracking-[0.28em] text-[#5c5650]"
              >
                SIBEGO · IT SERVICES · 08
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="font-[family-name:var(--font-display)] text-[clamp(2.75rem,8vw,5.5rem)] font-normal leading-[0.92] tracking-[-0.02em] text-[#1a1816]"
              >
                Serious IT
                <br />
                <span className="italic text-[#5c5650]">for organizations</span>
                <br />
                that ship real work.
              </motion.h1>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="flex flex-col gap-6 lg:items-end [perspective:1200px]"
            >
              <p className="max-w-md text-right text-[0.95rem] leading-relaxed text-[#5c5650] lg:text-left lg:text-base">
                Sibego is an IT company: we design, secure, and run infrastructure, networks, and
                workplace technology—so your internal teams stay focused on the product, not the
                server room.
              </p>
              <HeroCoordinate />
            </motion.div>
          </header>

          <section
            id="channels"
            className="scroll-mt-28 mt-20 md:mt-28"
            aria-labelledby="channels-heading"
          >
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[#1a1816]/20 pb-6">
              <div>
                <p className="font-mono text-xs tracking-[0.25em] text-[#aa3bff]">
                  CHANNEL LOG
                </p>
                <h2
                  id="channels-heading"
                  className="mt-2 font-[family-name:var(--font-display)] text-2xl text-[#1a1816] md:text-3xl"
                >
                  What Sibego delivers
                </h2>
              </div>
              <p className="max-w-xs text-right text-sm text-[#5c5650]">
                Four practice areas—how we engage as your IT partner, from the datacenter to the
                helpdesk.
              </p>
            </div>
            <div>
              {channels.map((ch, i) => (
                <ChannelRow key={ch.id} channel={ch} index={i} />
              ))}
            </div>
          </section>

          <section
            id="telemetry"
            className="scroll-mt-28 mt-20 border border-[#1a1816]/15 bg-[#f3efe8]/80 p-6 backdrop-blur-sm md:mt-28 md:p-10"
            aria-label="Example service level readout"
          >
            <div className="mb-6 flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#5c5650]">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#aa3bff]" />
              SERVICE LEVELS — EXAMPLE READOUT
            </div>
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
              {telemetry.map((t) => (
                <div key={t.label} className="space-y-1">
                  <p className="font-mono text-[10px] tracking-[0.2em] text-[#5c5650]">{t.label}</p>
                  <p className="font-[family-name:var(--font-display)] text-4xl text-[#1a1816] md:text-5xl">
                    {t.value}
                    <span className="ml-0.5 font-mono text-lg text-[#aa3bff]">{t.unit}</span>
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section
            id="protocol"
            className="scroll-mt-28 mt-20 md:mt-28"
            aria-labelledby="protocol-heading"
          >
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#1a1816]/20 pb-6">
              <div>
                <p className="font-mono text-xs tracking-[0.25em] text-[#aa3bff]">
                  OPERATING PROTOCOL
                </p>
                <h2
                  id="protocol-heading"
                  className="mt-2 font-[family-name:var(--font-display)] text-2xl text-[#1a1816] md:text-3xl"
                >
                  How an IT project runs with Sibego
                </h2>
              </div>
              <p className="max-w-sm text-sm text-[#5c5650]">
                Three phases from first workshop to steady-state operations—every change owned,
                logged, and reversible.
              </p>
            </div>
            <ol className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
              {protocolSteps.map((step, i) => (
                <motion.li
                  key={step.code}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="relative border-l-2 border-[#aa3bff]/40 pl-6"
                >
                  <span className="font-mono text-[10px] tracking-[0.2em] text-[#aa3bff]">
                    {step.code}
                  </span>
                  <h3 className="mt-3 font-[family-name:var(--font-display)] text-xl text-[#1a1816] md:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5c5650]">{step.body}</p>
                </motion.li>
              ))}
            </ol>
          </section>

          <section
            id="dispatches"
            className="scroll-mt-28 mt-20 md:mt-28"
            aria-labelledby="dispatches-heading"
          >
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[#1a1816]/20 pb-6">
              <div>
                <p className="font-mono text-xs tracking-[0.25em] text-[#aa3bff]">
                  FIELD DISPATCHES
                </p>
                <h2
                  id="dispatches-heading"
                  className="mt-2 font-[family-name:var(--font-display)] text-2xl text-[#1a1816] md:text-3xl"
                >
                  What clients say about our IT work
                </h2>
              </div>
              <FileText className="hidden h-8 w-8 text-[#1a1816]/20 md:block" strokeWidth={1} aria-hidden />
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {dispatches.map((d, i) => (
                <motion.blockquote
                  key={d.ref}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5, delay: i * 0.06 }}
                  className="flex flex-col border border-[#1a1816]/15 bg-[#f3efe8]/50 p-6"
                >
                  <p className="font-mono text-[10px] tracking-[0.2em] text-[#5c5650]">{d.ref}</p>
                  <p className="mt-4 flex-1 font-[family-name:var(--font-display)] text-lg leading-snug text-[#1a1816]">
                    “{d.quote}”
                  </p>
                  <footer className="mt-6 border-t border-[#1a1816]/10 pt-4 font-mono text-[10px] uppercase tracking-widest text-[#5c5650]">
                    <span className="text-[#1a1816]">{d.attribution}</span>
                    <span className="mx-2 text-[#aa3bff]">·</span>
                    {d.org}
                  </footer>
                </motion.blockquote>
              ))}
            </div>
          </section>

          <section
            id="baseline"
            className="scroll-mt-28 mt-20 md:mt-28"
            aria-labelledby="baseline-heading"
          >
            <div className="mb-8 border-b border-[#1a1816]/20 pb-6">
              <p className="font-mono text-xs tracking-[0.25em] text-[#aa3bff]">
                REFERENCE BASELINE
              </p>
              <h2
                id="baseline-heading"
                className="mt-2 font-[family-name:var(--font-display)] text-2xl text-[#1a1816] md:text-3xl"
              >
                Example SLAs we align to
              </h2>
            </div>
            <div className="overflow-x-auto border border-[#1a1816]/15">
              <table className="w-full min-w-[520px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#1a1816]/15 bg-[#f3efe8]/70 font-mono text-[10px] uppercase tracking-[0.18em] text-[#5c5650]">
                    <th className="px-4 py-3 font-medium">Metric</th>
                    <th className="px-4 py-3 font-medium">Target</th>
                    <th className="px-4 py-3 font-medium">Context</th>
                  </tr>
                </thead>
                <tbody>
                  {baselineRows.map((row, i) => (
                    <tr
                      key={row.metric}
                      className={i % 2 === 0 ? 'bg-transparent' : 'bg-[#f3efe8]/40'}
                    >
                      <td className="px-4 py-4 font-mono text-xs text-[#1a1816]">{row.metric}</td>
                      <td className="px-4 py-4 font-[family-name:var(--font-display)] text-lg text-[#1a1816]">
                        {row.value}
                      </td>
                      <td className="px-4 py-4 text-sm text-[#5c5650]">{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <footer
            id="briefing"
            className="scroll-mt-28 mt-20 border-t border-[#1a1816]/15 pt-12 md:mt-24"
          >
            <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
              <div>
                <p className="font-mono text-xs tracking-[0.25em] text-[#aa3bff]">BRIEFING</p>
                <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl text-[#1a1816] md:text-4xl">
                  Talk to Sibego about your IT
                </h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-[#5c5650]">
                  Whether you need a full managed stack, a security review, or a rescue project—tell
                  us your environment and we’ll respond with a clear next step.
                </p>
                <p className="mt-4 font-mono text-xs tracking-widest text-[#1a1816]">
                  <a
                    href="mailto:hello@sibego.com"
                    className="text-[#aa3bff] no-underline hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#aa3bff]"
                  >
                    hello@sibego.com
                  </a>
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <motion.a
                    href="mailto:hello@sibego.com?subject=IT%20services%20%E2%80%94%20Sibego%20inquiry"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center gap-2 border border-[#1a1816] bg-[#1a1816] px-6 py-3 font-mono text-xs tracking-widest text-[#ded8ce] no-underline transition-colors hover:bg-[#aa3bff] hover:border-[#aa3bff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#aa3bff]"
                  >
                    Start a conversation
                    <ArrowUpRight className="h-4 w-4" aria-hidden />
                  </motion.a>
                  <a
                    href="https://sibego.com"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center px-5 py-3 font-mono text-xs tracking-widest text-[#1a1816] no-underline underline-offset-4 hover:text-[#aa3bff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#aa3bff]"
                  >
                    sibego.com
                  </a>
                </div>
              </div>
              <form
                className="space-y-5 border border-[#1a1816]/15 bg-[#f3efe8]/40 p-6 md:p-8"
                onSubmit={(e) => e.preventDefault()}
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#5c5650]">
                    Name
                    <input
                      type="text"
                      name="name"
                      autoComplete="name"
                      className="mt-2 w-full border border-[#1a1816]/20 bg-[#ded8ce] px-3 py-2.5 font-mono text-sm text-[#1a1816] outline-none transition-colors focus:border-[#aa3bff]"
                      placeholder="Your name"
                    />
                  </label>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#5c5650]">
                    Work email
                    <input
                      type="email"
                      name="email"
                      autoComplete="email"
                      className="mt-2 w-full border border-[#1a1816]/20 bg-[#ded8ce] px-3 py-2.5 font-mono text-sm text-[#1a1816] outline-none transition-colors focus:border-[#aa3bff]"
                      placeholder="you@company.com"
                    />
                  </label>
                </div>
                <label className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#5c5650]">
                  How can we help?
                  <textarea
                    name="message"
                    rows={4}
                    className="mt-2 w-full resize-y border border-[#1a1816]/20 bg-[#ded8ce] px-3 py-2.5 font-mono text-sm text-[#1a1816] outline-none transition-colors focus:border-[#aa3bff]"
                    placeholder="e.g. Office locations, roughly how many users, cloud vs on‑prem, current pain points…"
                  />
                </label>
                <button
                  type="submit"
                  className="w-full border border-[#1a1816] bg-[#1a1816] py-3 font-mono text-xs tracking-[0.2em] text-[#ded8ce] transition-colors hover:bg-[#aa3bff] hover:border-[#aa3bff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#aa3bff] sm:w-auto sm:px-10"
                >
                  Send message
                </button>
              </form>
            </div>
            <p className="mt-12 border-t border-[#1a1816]/10 pt-8 font-mono text-[10px] uppercase tracking-[0.25em] text-[#5c5650]">
              © {new Date().getFullYear()} Sibego · IT company · Design 08 concept ·{' '}
              <a
                href="mailto:hello@sibego.com"
                className="text-[#aa3bff] no-underline hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#aa3bff]"
              >
                hello@sibego.com
              </a>
            </p>
          </footer>
        </div>
        </main>
      </div>
    </>
  );
}
