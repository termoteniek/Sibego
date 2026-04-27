import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Mail,
  Server,
  Shield,
  Wifi,
  Headphones,
  Check,
  Building2,
  Clock,
  Globe2,
} from 'lucide-react';
import { DesignExitBar } from '../components/DesignExitBar';

const techMarquee = [
  'Azure',
  'AWS',
  'M365',
  'Google Workspace',
  'Terraform',
  'Kubernetes',
  'Fortinet',
  'Palo Alto',
  'VMware',
  'CrowdStrike',
  'Entra ID',
  'Cisco',
] as const;

const panels = [
  {
    key: 'intro',
    navLabel: 'Overview',
    index: '01',
    eyebrow: 'Sibego',
    title: 'IT on a\nhorizontal rail.',
    body: 'Scroll sideways on the rail—your wheel moves horizontally here. One continuous story for infrastructure, identity, networks, and the humans answering tickets.',
    lede:
      'We are the team you call when AD replication looks fine but something still feels wrong—when Wi‑Fi is “mostly fine”, or when the board asks for a defensible patch posture before audit season.',
    tone: 'from-[#0a0c10] to-[#12151c]',
    badges: ['Managed IT', 'Security', 'Cloud', 'Networks', 'Service desk', 'M365', 'SOC light'],
    pillars: [
      {
        Icon: Globe2,
        title: 'EU delivery',
        copy: 'On-site days in the Benelux and DACH, remote-first everywhere else—with clear handover notes.',
      },
      {
        Icon: Building2,
        title: '80–8k seats',
        copy: 'We scale processes before headcount: templates, guardrails, and automation you can inspect.',
      },
      {
        Icon: Shield,
        title: 'Security in the loop',
        copy: 'Identity, hardening, and vendor risk treated as part of operations—not a separate slide deck.',
      },
    ],
  },
  {
    key: 'services',
    navLabel: 'Services',
    index: '02',
    eyebrow: 'Practice areas',
    title: 'What we\nrun for you.',
    body: 'Most engagements start narrow—one lane we can prove in 90 days—then expand once runbooks, CMDB hygiene, and escalation paths survive real incidents.',
    tone: 'from-[#0d1018] to-[#151a24]',
    services: [
      {
        icon: Server,
        label: 'Platforms & cloud',
        detail:
          'Landing zones, tagging, backups, and lifecycle policies you can audit. Azure, AWS, and hybrid AD/Entra estates—we write the Terraform and own the change windows.',
      },
      {
        icon: Shield,
        label: 'Security',
        detail:
          'Conditional access, device compliance, EDR rollout, phishing-resistant MFA, and vendor reviews that match your actual risk—not a generic “zero trust” PDF.',
      },
      {
        icon: Wifi,
        label: 'Networks',
        detail:
          'Campus refresh, SD‑WAN cutovers, Wi‑Fi surveys, and firewall rule hygiene. We diagram before we touch anything, and we rehearse rollback.',
      },
      {
        icon: Headphones,
        label: 'Service desk',
        detail:
          'Tiered queues with real SLAs, knowledge articles your users can find, and escalation to named engineers who already know your VLANs and SaaS sprawl.',
      },
    ],
    engagements: [
      {
        name: 'Assess & roadmap',
        blurb: 'Two to four weeks: interviews, config exports, risk notes, and a sequenced plan with owners.',
      },
      {
        name: 'Operate & improve',
        blurb: 'Monthly cadence: patch/review windows, backlog grooming, and quarterly architecture sanity checks.',
      },
      {
        name: 'Incident muscle',
        blurb: 'War-room capable coverage with post-incident timelines your insurers and auditors can read.',
      },
      {
        name: 'Vendor liaison',
        blurb: 'We join vendor calls with crisp questions so your internal team stays focused on product work.',
      },
    ],
  },
  {
    key: 'signal',
    navLabel: 'Delivery',
    index: '03',
    eyebrow: 'Proof',
    title: 'Velocity\nwithout chaos.',
    body: 'We document every change, rehearse cutovers, and keep a named engineer on the thread—so incidents shrink instead of your weekend.',
    tone: 'from-[#10141f] to-[#0c0f14]',
    checklist: [
      'Named owner on every change window',
      'Runbooks stored in your repo or portal',
      'Post-incident review within 5 business days',
      'Weekly ticket triage with product owners',
      'Change freeze calendar aligned to your sales peaks',
      'Executive readouts in plain language—no vanity metrics',
    ],
    ways: [
      'Kickoff workshop maps stakeholders, systems, and “do not touch” dates.',
      'We mirror your ticketing and chat tools—no forced portal unless you want one.',
      'Dry runs for anything that touches auth, DNS, or storage replication.',
    ],
    quote: {
      text: 'They speak our stack fluently—AD, Entra, and the ugly VLAN history nobody else wanted to touch.',
      who: 'CIO',
      where: 'Regional healthcare group',
    },
  },
  {
    key: 'metrics',
    navLabel: 'Impact',
    index: '04',
    eyebrow: 'Targets',
    title: 'Numbers\nwe align to.',
    body: 'Targets are negotiated per contract—but these are representative ranges from recent managed engagements. We publish internal scorecards monthly so you see the same numbers we do.',
    tone: 'from-[#0b0e14] to-[#141824]',
    stats: [
      { k: 'P1 ack', v: '≤15', u: 'min' },
      { k: 'Monthly patch', v: '100', u: '%' },
      { k: 'Sites under care', v: '140+', u: '' },
      { k: 'Failed changes', v: '0', u: 'last quarter' },
    ],
    extraStats: [
      { k: 'MTTR (P2)', v: '4.2', u: 'h avg' },
      { k: 'KB articles / quarter', v: '38', u: 'new' },
      { k: 'Change success', v: '99.4', u: '%' },
      { k: 'CSAT (desk)', v: '4.6', u: '/5' },
    ],
    bars: [
      { label: 'Ticket deflection', pct: 72 },
      { label: 'First-contact fix', pct: 84 },
      { label: 'Patch compliance', pct: 99 },
      { label: 'MFA coverage (workforce)', pct: 96 },
    ],
    footnotes: [
      'Illustrative benchmarks; your contract defines measurement windows and exclusions.',
      'We exclude vendor outages outside our control from SLA calculations—transparently, in writing.',
    ],
  },
  {
    key: 'cta',
    navLabel: 'Contact',
    index: '05',
    eyebrow: 'Next station',
    title: 'Step onto\nthe line.',
    body: 'Tell us about your stack, users, and deadlines—we’ll reply with a concrete plan, not a generic deck. Attach your org chart, a network diagram if you have one, and the top three pain tickets from last month.',
    tone: 'from-[#12182a] to-[#0a0c10]',
    offices: ['Amsterdam', 'Berlin', 'Remote EU', 'Utrecht hub (by appointment)'],
    expectations: [
      'First response within one business day for qualified inbound.',
      'NDA available before we ask for exports or admin access.',
      'We do not resell hardware for margin—recommendations stay vendor-neutral unless you ask otherwise.',
    ],
    hours: 'Core hours CET · optional 24×7 bridge for contracted clients',
  },
] as const;

const PANEL_COUNT = panels.length;

function TechMarqueeRow() {
  const doubled = [...techMarquee, ...techMarquee];
  return (
    <div className="mt-8 w-full min-w-0 max-w-full overflow-hidden border-y border-white/10 bg-black/20 py-3 [contain:inline-size]">
      <motion.div
        className="flex w-max max-w-none gap-8 pr-8 sm:gap-10 sm:pr-10"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        aria-hidden
      >
        {doubled.map((t, i) => (
          <span
            key={`${t}-${i}`}
            className="shrink-0 text-xs font-semibold uppercase tracking-[0.2em] text-white/35"
          >
            {t}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export function Design9() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const syncActiveFromScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const w = el.clientWidth || 1;
    const idx = Math.min(
      PANEL_COUNT - 1,
      Math.max(0, Math.round(el.scrollLeft / w)),
    );
    setActive(idx);
  }, []);

  useEffect(() => {
    const previous = document.title;
    document.title = 'Sibego · Horizontal track';
    return () => {
      document.title = previous;
    };
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const prevHtml = html.style.overflow;
    const prevBody = body.style.overflow;
    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    return () => {
      html.style.overflow = prevHtml;
      body.style.overflow = prevBody;
    };
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      const absY = Math.abs(e.deltaY);
      const absX = Math.abs(e.deltaX);
      if (absY >= absX && absY > 0) {
        e.preventDefault();
        el.scrollLeft += e.deltaY;
      }
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  useEffect(() => {
    syncActiveFromScroll();
    const onResize = () => syncActiveFromScroll();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [syncActiveFromScroll]);

  const scrollToPanel = (i: number) => {
    const el = trackRef.current;
    if (!el) return;
    const clamped = Math.min(Math.max(i, 0), PANEL_COUNT - 1);
    const w = el.clientWidth || 1;
    el.scrollTo({ left: clamped * w, behavior: 'smooth' });
  };

  return (
    <div className="flex h-dvh max-h-dvh min-h-0 w-full min-w-0 max-w-full flex-col overflow-hidden bg-[#07080b] text-white">
      <DesignExitBar />
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,400&display=swap');
        .design9-root {
          --d9-sans: "DM Sans", system-ui, sans-serif;
          --d9-display: "Syne", system-ui, sans-serif;
        }
        .design9-track {
          display: flex;
          flex-flow: row nowrap;
          scrollbar-width: thin;
          scrollbar-color: #aa3bff rgba(255,255,255,0.08);
        }
        .design9-track::-webkit-scrollbar {
          height: 8px;
        }
        .design9-track::-webkit-scrollbar-track {
          background: rgba(255,255,255,0.06);
        }
        .design9-track::-webkit-scrollbar-thumb {
          background: linear-gradient(90deg, #aa3bff, #6d28d9);
          border-radius: 999px;
        }
      `}</style>
      <div
        className="design9-root flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden pt-10"
        style={{ fontFamily: 'var(--d9-sans)' }}
      >
        <div
          ref={trackRef}
          className="design9-track min-h-0 min-w-0 flex-1 touch-pan-x overflow-x-auto overflow-y-hidden overscroll-x-contain overscroll-y-contain scroll-smooth snap-x snap-mandatory"
          style={{ WebkitOverflowScrolling: 'touch' }}
          tabIndex={0}
          role="region"
          aria-label="Sibego horizontal story panels"
          onScroll={syncActiveFromScroll}
        >
              {panels.map((panel) => (
                <section
                  key={panel.key}
                  className={`relative flex h-full min-h-0 w-screen min-w-[100vw] max-w-[100vw] shrink-0 snap-start snap-always flex-col overflow-x-hidden overflow-y-auto bg-gradient-to-br ${panel.tone} px-4 py-10 sm:px-6 md:px-12 md:py-14`}
                  aria-labelledby={`d9-panel-${panel.key}-title`}
                >
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.1]"
                style={{
                  backgroundImage:
                    'linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)',
                  backgroundSize: '48px 48px',
                }}
                aria-hidden
              />
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.12]"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(105deg, transparent, transparent 80px, rgba(170,59,255,0.07) 80px, rgba(170,59,255,0.07) 81px)',
                }}
                aria-hidden
              />

              <div className="relative z-10 flex min-h-0 min-w-0 max-w-full flex-1 flex-col overflow-y-auto">
                <div className="flex min-w-0 max-w-full shrink-0 items-start justify-between gap-3 overflow-hidden">
                  <span
                    className={`select-none font-bold leading-none text-white/[0.07] ${
                      panel.key === 'intro'
                        ? 'text-5xl sm:text-7xl md:text-8xl'
                        : 'text-6xl sm:text-7xl md:text-8xl'
                    }`}
                    style={{ fontFamily: 'var(--d9-display)' }}
                    aria-hidden
                  >
                    {panel.index}
                  </span>
                  <div className="flex min-w-0 shrink flex-wrap items-center justify-end gap-2">
                    <span className="rounded-full border border-[#aa3bff]/35 bg-[#aa3bff]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#d8b4fe]">
                      {panel.eyebrow}
                    </span>
                    {panel.key === 'intro' ? (
                      <span className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2 py-1 text-[10px] text-white/50 sm:flex">
                        <Building2 className="h-3 w-3" aria-hidden />
                        IT company · EU-focused
                      </span>
                    ) : null}
                  </div>
                </div>

                {'badges' in panel && panel.badges ? (
                  <div className="mt-6 flex flex-wrap gap-2">
                    {panel.badges.map((b) => (
                      <span
                        key={b}
                        className="rounded-md border border-white/10 bg-white/[0.06] px-2.5 py-1 text-[11px] font-medium text-white/70"
                      >
                        {b}
                      </span>
                    ))}
                  </div>
                ) : null}

                <div className="mt-auto flex min-h-0 min-w-0 max-w-full flex-col pt-6">
                  <motion.h2
                    id={`d9-panel-${panel.key}-title`}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.45, delay: 0.04 }}
                    className={`w-full min-w-0 max-w-full whitespace-pre-line font-bold leading-[0.98] tracking-tight text-white ${
                      panel.key === 'intro'
                        ? 'text-[clamp(1.85rem,7.5vw,3.75rem)] sm:text-5xl md:text-6xl lg:max-w-4xl lg:text-[clamp(2.75rem,5vw,4.25rem)]'
                        : 'max-w-4xl text-3xl sm:text-5xl md:text-6xl lg:text-7xl'
                    }`}
                    style={{ fontFamily: 'var(--d9-display)' }}
                  >
                    {panel.title}
                  </motion.h2>

                  {panel.key === 'intro' ? (
                    <>
                      <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-white/40">
                        <span className="inline-flex items-center gap-1.5">
                          <Globe2 className="h-3.5 w-3.5 text-[#c084fc]" aria-hidden />
                          On-site & remote delivery
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 text-[#c084fc]" aria-hidden />
                          Business-hours + optional 24×7
                        </span>
                      </div>
                      <TechMarqueeRow />
                      {'pillars' in panel && panel.pillars ? (
                        <ul className="mt-10 grid min-w-0 gap-3 sm:grid-cols-3">
                          {panel.pillars.map((row) => {
                            const PIcon = row.Icon;
                            return (
                              <li
                                key={row.title}
                                className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-sm md:p-5"
                              >
                                <PIcon
                                  className="h-6 w-6 text-[#c084fc]"
                                  strokeWidth={1.25}
                                  aria-hidden
                                />
                                <p className="mt-3 text-sm font-semibold text-white">{row.title}</p>
                                <p className="mt-2 text-xs leading-relaxed text-white/55">{row.copy}</p>
                              </li>
                            );
                          })}
                        </ul>
                      ) : null}
                      {'lede' in panel && panel.lede ? (
                        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-white/50 md:text-base">
                          {panel.lede}
                        </p>
                      ) : null}
                    </>
                  ) : null}

                  {'services' in panel && panel.services ? (
                    <>
                      <ul className="mt-8 grid min-h-0 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
                        {panel.services.map((s) => {
                          const Icon = s.icon;
                          return (
                            <li
                              key={s.label}
                              className="rounded-2xl border border-white/10 bg-white/[0.05] p-4 backdrop-blur-sm transition hover:border-[#aa3bff]/45 hover:bg-white/[0.08] md:p-5"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <Icon className="h-7 w-7 text-[#c084fc]" strokeWidth={1.25} aria-hidden />
                                <span className="text-[10px] font-bold uppercase tracking-widest text-white/25">
                                  {s.label.slice(0, 3)}
                                </span>
                              </div>
                              <p className="mt-3 text-sm font-semibold text-white">{s.label}</p>
                              <p className="mt-2 text-xs leading-relaxed text-white/55">{s.detail}</p>
                            </li>
                          );
                        })}
                      </ul>
                      {'engagements' in panel && panel.engagements ? (
                        <div className="mt-10 min-w-0">
                          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
                            How engagements usually run
                          </p>
                          <ul className="mt-4 grid min-w-0 gap-3 sm:grid-cols-2">
                            {panel.engagements.map((e) => (
                              <li
                                key={e.name}
                                className="rounded-xl border border-white/10 bg-black/25 p-4 md:p-5"
                              >
                                <p className="text-sm font-semibold text-white">{e.name}</p>
                                <p className="mt-2 text-xs leading-relaxed text-white/55">{e.blurb}</p>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}
                    </>
                  ) : null}

                  {'checklist' in panel && panel.checklist ? (
                    <ul className="mt-8 max-w-xl space-y-3">
                      {panel.checklist.map((line) => (
                        <li key={line} className="flex gap-3 text-sm text-white/70">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#aa3bff]/20 text-[#d8b4fe]">
                            <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
                          </span>
                          {line}
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {'ways' in panel && panel.ways ? (
                    <div className="mt-8 max-w-2xl">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
                        What “good” looks like week to week
                      </p>
                      <ul className="mt-3 space-y-2.5 text-sm text-white/60">
                        {panel.ways.map((line) => (
                          <li key={line} className="flex gap-2 border-l-2 border-[#aa3bff]/40 pl-3 leading-relaxed">
                            {line}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}

                  {'quote' in panel && panel.quote ? (
                    <figure className="mt-8 max-w-lg rounded-2xl border border-white/10 bg-black/30 p-5 md:p-6">
                      <blockquote className="text-base leading-relaxed text-white/85 md:text-lg">
                        “{panel.quote.text}”
                      </blockquote>
                      <figcaption className="mt-4 text-xs font-semibold uppercase tracking-widest text-white/40">
                        {panel.quote.who}
                        <span className="mx-2 text-[#aa3bff]">·</span>
                        {panel.quote.where}
                      </figcaption>
                    </figure>
                  ) : null}

                  {'stats' in panel && panel.stats ? (
                    <dl className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
                      {panel.stats.map((row) => (
                        <div
                          key={row.k}
                          className="rounded-xl border border-white/10 bg-white/[0.03] p-4 md:p-5"
                        >
                          <dt className="text-[10px] font-semibold uppercase tracking-widest text-white/45">
                            {row.k}
                          </dt>
                          <dd className="mt-2 flex flex-wrap items-baseline gap-1">
                            <span
                              className="text-2xl font-bold text-white md:text-3xl"
                              style={{ fontFamily: 'var(--d9-display)' }}
                            >
                              {row.v}
                            </span>
                            {row.u ? (
                              <span className="text-sm font-medium text-[#c084fc]">{row.u}</span>
                            ) : null}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  ) : null}

                  {'extraStats' in panel && panel.extraStats ? (
                    <dl className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
                      {panel.extraStats.map((row) => (
                        <div
                          key={row.k}
                          className="rounded-lg border border-white/10 bg-white/[0.02] p-3 md:p-4"
                        >
                          <dt className="text-[10px] font-semibold uppercase tracking-widest text-white/40">
                            {row.k}
                          </dt>
                          <dd className="mt-1.5 flex flex-wrap items-baseline gap-1">
                            <span
                              className="text-lg font-bold text-white md:text-xl"
                              style={{ fontFamily: 'var(--d9-display)' }}
                            >
                              {row.v}
                            </span>
                            {row.u ? (
                              <span className="text-xs font-medium text-[#c084fc]">{row.u}</span>
                            ) : null}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  ) : null}

                  {'bars' in panel && panel.bars ? (
                    <div className="mt-8 max-w-xl space-y-4">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
                        Example client outcomes (illustrative)
                      </p>
                      {panel.bars.map((b) => (
                        <div key={b.label}>
                          <div className="mb-1 flex justify-between text-xs text-white/55">
                            <span>{b.label}</span>
                            <span className="font-mono text-[#c084fc]">{b.pct}%</span>
                          </div>
                          <div className="h-2 overflow-hidden rounded-full bg-white/10">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#6d28d9] to-[#aa3bff]"
                              style={{ width: `${b.pct}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : null}

                  {panel.body ? (
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.4, delay: 0.08 }}
                      className="mt-6 max-w-xl text-sm leading-relaxed text-white/60 md:text-base"
                    >
                      {panel.body}
                    </motion.p>
                  ) : null}

                  {'footnotes' in panel && panel.footnotes ? (
                    <ul className="mt-4 max-w-2xl space-y-2 text-[11px] leading-relaxed text-white/35">
                      {panel.footnotes.map((line) => (
                        <li key={line}>· {line}</li>
                      ))}
                    </ul>
                  ) : null}

                  {'offices' in panel && panel.offices ? (
                    <div className="mt-6 flex flex-wrap gap-2">
                      {panel.offices.map((o) => (
                        <span
                          key={o}
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-xs text-white/65"
                        >
                          <Globe2 className="h-3.5 w-3.5 text-[#c084fc]" aria-hidden />
                          {o}
                        </span>
                      ))}
                    </div>
                  ) : null}

                  {'hours' in panel && panel.hours ? (
                    <p className="mt-4 max-w-xl text-xs text-white/45">
                      <Clock className="mr-1.5 inline h-3.5 w-3.5 text-[#c084fc]" aria-hidden />
                      {panel.hours}
                    </p>
                  ) : null}

                  {'expectations' in panel && panel.expectations ? (
                    <ul className="mt-6 max-w-xl space-y-2.5 text-sm text-white/55">
                      {panel.expectations.map((line) => (
                        <li key={line} className="flex gap-2">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#c084fc]"
                            strokeWidth={2.5}
                            aria-hidden
                          />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {panel.key === 'cta' ? (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.1 }}
                      className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center"
                    >
                      <a
                        href="mailto:hello@sibego.com?subject=Sibego%20%E2%80%94%20IT%20inquiry"
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#aa3bff] px-6 py-3 text-sm font-semibold text-white no-underline shadow-[0_0_40px_-8px_rgba(170,59,255,0.75)] transition hover:bg-[#9333ea] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      >
                        <Mail className="h-4 w-4" aria-hidden />
                        hello@sibego.com
                      </a>
                      <a
                        href="https://sibego.com"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-1 text-sm font-medium text-white/70 no-underline hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      >
                        sibego.com
                        <ArrowRight className="h-4 w-4" aria-hidden />
                      </a>
                      <div className="flex flex-wrap gap-2 text-[11px] text-white/35">
                        <span className="rounded border border-white/10 px-2 py-1">Response SLA</span>
                        <span className="rounded border border-white/10 px-2 py-1">NDA on request</span>
                        <span className="rounded border border-white/10 px-2 py-1">EU data residency</span>
                      </div>
                    </motion.div>
                  ) : null}
                </div>
              </div>
                </section>
              ))}
        </div>

        <nav
          className="relative z-40 flex shrink-0 flex-wrap items-center justify-center gap-1 border-t border-white/10 bg-[#07080b]/95 px-2 py-2.5 backdrop-blur-md sm:gap-1.5 sm:px-3 sm:py-3"
          aria-label="Story sections"
        >
          {panels.map((p, i) => (
            <button
              key={p.key}
              type="button"
              onClick={() => scrollToPanel(i)}
              className={`group flex max-w-[140px] items-center gap-2 rounded-full px-2.5 py-2 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#aa3bff] sm:max-w-none sm:px-3 ${
                active === i ? 'bg-white/10' : 'hover:bg-white/5'
              }`}
              aria-current={active === i ? 'true' : undefined}
              aria-label={`Go to ${p.navLabel}`}
            >
              <span
                className={`h-1.5 shrink-0 rounded-full transition-all ${
                  active === i ? 'w-8 bg-[#aa3bff]' : 'w-1.5 bg-white/25 group-hover:bg-white/40'
                }`}
              />
              <span className="flex min-w-0 flex-col items-start text-left leading-tight">
                <span
                  className={`text-[9px] font-semibold uppercase tracking-wider ${
                    active === i ? 'text-[#d8b4fe]' : 'text-white/35 group-hover:text-white/50'
                  }`}
                >
                  {p.index}
                </span>
                <span
                  className={`truncate text-xs font-semibold sm:text-[13px] ${
                    active === i ? 'text-white' : 'text-white/60 group-hover:text-white/85'
                  }`}
                >
                  {p.navLabel}
                </span>
              </span>
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}
