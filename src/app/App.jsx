import { useState, useEffect, useRef } from 'react'
import {
  Play, Pause, Lock, Shield, Sparkles, Headphones, MessageSquare,
  CloudUpload, BarChart3, TrendingUp, AlertTriangle, Globe, GitCompare,
  Volume2, ChevronRight, ArrowRight,
} from 'lucide-react'
import Navbar from '../features/marketing/components/Navbar'
import CtaFooter from '../features/marketing/components/Footer'
import LoginPage from '../features/auth/components/LoginPage'
import SignupPage from '../features/auth/components/SignupPage'
import Dashboard from '../features/dashboard/components/Dashboard'
import ForgotPasswordPage from '../features/auth/components/ForgotPasswordPage'
import cloudthatLogo from '../shared/assets/cloudthat-logo.png'

/* ---------- shared helpers ---------- */

function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const items = ref.current?.querySelectorAll('.reveal') ?? []
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          e.target.classList.add('in')
          setTimeout(() => { e.target.style.transitionDelay = '' }, 900)
          io.unobserve(e.target)
        }),
      { threshold: 0.15 }
    )
    items.forEach((el, n) => {
      el.style.transitionDelay = `${(n % 4) * 90}ms`
      io.observe(el)
    })
    return () => io.disconnect()
  }, [])
  return ref
}

const Head = ({ title, sub, dark }) => (
  <div className="reveal mb-14 max-w-2xl">
    <h2 className={`mb-4 text-3xl font-bold tracking-tight md:text-4xl ${dark ? 'text-white' : 'text-slate-900'}`}>
      {title}
    </h2>
    <p className={`text-lg leading-relaxed ${dark ? 'text-slate-400' : 'text-slate-500'}`}>{sub}</p>
  </div>
)

const IconTile = ({ children, color }) => (
  <div className={`ico-pop grid h-12 w-12 place-items-center rounded-xl transition duration-300 group-hover:-rotate-6 group-hover:scale-110 ${color}`}>
    {children}
  </div>
)

/* ---------- custom animated SVG icons ---------- */

const Svg = ({ size = 24, children }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {children}
  </svg>
)

const LockShieldIcon = (p) => (
  <Svg {...p}>
    <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />
    <rect x="9.5" y="10" width="5" height="4.5" rx="1" />
    <path d="M10.5 10v-1.5a1.5 1.5 0 013 0V10" />
  </Svg>
)

const UploadCloudIcon = (p) => (
  <Svg {...p}>
    <path d="M6.5 18a4 4 0 01-.4-7.98 6 6 0 0111.6-1.1A4.5 4.5 0 0117.5 18" />
    <g className="a-up"><path d="M12 21v-8M9 15.5l3-3 3 3" /></g>
  </Svg>
)

const InsightChartIcon = (p) => (
  <Svg {...p}>
    <path className="a-bar b1" d="M5 21v-5" strokeWidth="2.6" />
    <path className="a-bar b2" d="M11 21v-9" strokeWidth="2.6" />
    <path className="a-bar b3" d="M17 21V9" strokeWidth="2.6" />
    <path className="a-spark" d="M18 2.5v5M15.5 5h5M6 3l.9 2.1L9 6l-2.1.9L6 9l-.9-2.1L3 6l2.1-.9z" />
  </Svg>
)

const AudioWaveIcon = (p) => (
  <Svg {...p}>
    <path d="M3 9.5v5h4l5 4v-13l-5 4z" />
    <path className="a-w w1" d="M15.5 9.5a3.5 3.5 0 010 5" />
    <path className="a-w w2" d="M18.5 6.5a7.5 7.5 0 010 11" />
  </Svg>
)

const ChatBubbleIcon = (p) => (
  <Svg {...p}>
    <path className="a-draw" pathLength="100" d="M21 12a9 9 0 01-9 9l-4 2 1-3.5A9 9 0 1121 12z" />
    <circle cx="8" cy="12" r="1" fill="currentColor" stroke="none" className="a-spark" />
    <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" className="a-spark" style={{ animationDelay: '.3s' }} />
    <circle cx="16" cy="12" r="1" fill="currentColor" stroke="none" className="a-spark" style={{ animationDelay: '.6s' }} />
  </Svg>
)

const ShieldCheckIcon = (p) => (
  <Svg {...p}><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /><path d="M9 12l2 2 4-4" /></Svg>
)
const ShieldLockIcon = (p) => (
  <Svg {...p}><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /><rect x="9" y="11" width="6" height="5" rx="1" /></Svg>
)
const ShieldDocIcon = (p) => (
  <Svg {...p}><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" /><path d="M9 10h6M9 14h4" /></Svg>
)

/* ---------- Hero Visual: Auto-swapping department carousel ---------- */

const DEPT_SLIDES = [
  {
    dept: 'Finance', icon: BarChart3, color: '#1F5F97',
    kpis: [{ l: 'Revenue', v: '₹24.8 Cr', d: '+8.2%' }, { l: 'Profit Margin', v: '18.4%', d: '-1.2%' }, { l: 'Budget Var.', v: '3.2%', d: '-0.8%' }],
    chart: [14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25],
    audio: 'Q4 Financial Brief',
    insight: { n: '24 Insights', s: 'Revenue up 12%' },
  },
  {
    dept: 'Sales', icon: TrendingUp, color: '#2B78C2',
    kpis: [{ l: 'Sales Revenue', v: '₹18.2 Cr', d: '+12.6%' }, { l: 'Growth', v: '14.2%', d: '+3.4%' }, { l: 'Win Rate', v: '68%', d: '+5.1%' }],
    chart: [9, 10, 12, 13, 14, 14, 15, 16, 17, 17, 18],
    audio: 'Sales Pipeline Brief',
    insight: { n: '18 Insights', s: 'South leads growth' },
  },
  {
    dept: 'Marketing', icon: Globe, color: '#4457C8',
    kpis: [{ l: 'Campaign ROI', v: '340%', d: '+28.5%' }, { l: 'CAC', v: '₹1,240', d: '-12.3%' }, { l: 'Leads', v: '1,842', d: '+18.6%' }],
    chart: [180, 210, 240, 260, 280, 290, 310, 320, 330, 335, 340],
    audio: 'Marketing Digest',
    insight: { n: '20 Insights', s: 'Digital up 45%' },
  },
  {
    dept: 'Operations', icon: AlertTriangle, color: '#00A7A0',
    kpis: [{ l: 'Efficiency', v: '91.3%', d: '+2.7%' }, { l: 'On-Time', v: '94%', d: '+3 pts' }, { l: 'Quality', v: '99.2%', d: '+0.4%' }],
    chart: [78, 80, 82, 84, 86, 87, 88, 89, 90, 91, 91],
    audio: 'Ops Review Brief',
    insight: { n: '15 Insights', s: 'Defect rate 0.8%' },
  },
  {
    dept: 'CEO Overview', icon: Sparkles, color: '#0F87D7',
    kpis: [{ l: 'Total Revenue', v: '₹52.4 Cr', d: '+10.8%' }, { l: 'Profit', v: '₹9.6 Cr', d: '+6.4%' }, { l: 'Risk', v: 'Low', d: '2.4/10' }],
    chart: [32, 36, 38, 40, 42, 44, 46, 48, 50, 51, 52],
    audio: 'Executive Summary',
    insight: { n: '86 Insights', s: 'All depts positive' },
  },
]

function HeroVisual() {
  const [idx, setIdx] = useState(0)
  const [fade, setFade] = useState(true)

  useEffect(() => {
    const timer = setInterval(() => {
      setFade(false)
      setTimeout(() => {
        setIdx((i) => (i + 1) % DEPT_SLIDES.length)
        setFade(true)
      }, 300)
    }, 3500)
    return () => clearInterval(timer)
  }, [])

  const s = DEPT_SLIDES[idx]
  const IconComp = s.icon
  const chartMax = Math.max(...s.chart) * 1.1
  const chartPts = s.chart.map((v, i) => `${(i / (s.chart.length - 1)) * 200},${55 - (v / chartMax) * 50}`).join(' ')
  const areaPts = `${chartPts} 200,55 0,55`

  return (
    <div className={`relative w-full max-w-[520px] mx-auto transition-all duration-500 ${fade ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}`}>
      {/* Back card — chart */}
      <div className="absolute -top-5 left-5 right-5 rounded-2xl border bg-white p-6 shadow-lg" style={{ borderColor: `${s.color}20` }}>
        <div className="mb-4 flex items-center justify-between">
          <span className="text-sm font-semibold text-slate-400">{s.dept} Trend</span>
          <span className="rounded-full px-2 py-0.5 text-[10px] font-bold" style={{ background: `${s.color}10`, color: s.color }}>{s.kpis[0].d}</span>
        </div>
        <svg viewBox="0 0 200 60" className="w-full">
          <defs>
            <linearGradient id="hcg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={s.color} stopOpacity=".2" />
              <stop offset="100%" stopColor={s.color} stopOpacity="0" />
            </linearGradient>
          </defs>
          <polygon points={areaPts} fill="url(#hcg)" />
          <polyline points={chartPts} fill="none" stroke={s.color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      {/* Main card — KPIs */}
      <div className="relative z-10 mt-16 rounded-2xl border bg-white p-7 shadow-xl" style={{ borderColor: `${s.color}20`, animation: 'floaty 6s ease-in-out infinite' }}>
        <div className="mb-6 flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-xl text-white shadow-md" style={{ background: s.color, boxShadow: `0 4px 14px ${s.color}30` }}>
            <IconComp size={22} />
          </div>
          <div>
            <p className="text-[15px] font-bold text-slate-800">{s.dept}</p>
            <p className="text-xs text-slate-400">Real-time analytics</p>
          </div>
          <span className="ml-auto flex items-center gap-1.5 text-xs font-medium text-emerald-600">
            <span className="h-2 w-2 rounded-full bg-emerald-500" /> Live
          </span>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {s.kpis.map((k) => (
            <div key={k.l} className="rounded-xl bg-slate-50 p-4">
              <p className="text-[11px] font-medium text-slate-400">{k.l}</p>
              <p className="mt-1 text-[18px] font-bold text-slate-800">{k.v}</p>
              <p className="mt-1 text-[11px] font-semibold" style={{ color: k.d.startsWith('-') ? '#F28C4A' : '#00A7A0' }}>{k.d}</p>
            </div>
          ))}
        </div>

        {/* Progress dots */}
        <div className="mt-5 flex items-center justify-center gap-2">
          {DEPT_SLIDES.map((_, i) => (
            <button key={i} onClick={() => { setFade(false); setTimeout(() => { setIdx(i); setFade(true); }, 200); }}
              className="h-1.5 rounded-full transition-all duration-300" style={{ width: i === idx ? 24 : 6, background: i === idx ? s.color : '#cbd5e1' }} />
          ))}
        </div>
      </div>

      {/* Bottom card — Audio player */}
      <div className="relative z-20 mx-3 -mt-2 rounded-2xl border bg-white p-5 shadow-lg" style={{ borderColor: `${s.color}20`, animation: 'floaty 6s ease-in-out 1s infinite' }}>
        <div className="flex items-center gap-4">
          <div className="grid h-11 w-11 flex-none place-items-center rounded-full text-white shadow-sm" style={{ background: s.color }}>
            <Play size={16} fill="currentColor" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-slate-700 truncate">{s.audio}</p>
            <div className="mt-1.5 flex items-center gap-2">
              <div className="h-1 flex-1 rounded-full bg-slate-100">
                <div className="h-1 w-3/5 rounded-full" style={{ background: s.color }} />
              </div>
              <span className="text-[9px] text-slate-400 tabular-nums">1:42 / 2:30</span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating insight badge */}
      <div className="absolute -right-3 top-28 z-30 rounded-xl border border-blue-200/40 bg-white px-3 py-2 shadow-lg"
        style={{ animation: 'floaty 5s ease-in-out 0.5s infinite' }}>
        <div className="flex items-center gap-2">
          <div className="grid h-7 w-7 place-items-center rounded-lg" style={{ background: `${s.color}12`, color: s.color }}>
            <Sparkles size={14} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-700">{s.insight.n}</p>
            <p className="text-[9px] text-slate-400">{s.insight.s}</p>
          </div>
        </div>
      </div>

      {/* Floating audio badge */}
      <div className="absolute -left-2 bottom-16 z-30 rounded-xl border border-blue-200/40 bg-white px-3 py-2 shadow-lg"
        style={{ animation: 'floaty 5s ease-in-out 1.5s infinite' }}>
        <div className="flex items-center gap-2">
          <div className="grid h-7 w-7 place-items-center rounded-lg bg-blue-50 text-[#1F5F97]">
            <Headphones size={14} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-700">Audio Ready</p>
            <p className="text-[9px] text-slate-400">4 languages</p>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---------- Hero ---------- */

function Hero() {
  return (
    <section id="top" className="relative flex min-h-[calc(100svh-72px)] items-center overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #DCE8F1, #F0F6FA)' }}>
      {/* Blue glow accents */}
      <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-[65vh] w-[65vh] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(15,135,215,0.12), transparent 55%)' }} />
      <div aria-hidden className="pointer-events-none absolute -bottom-32 -left-20 h-[55vh] w-[55vh] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(31,95,151,0.08), transparent 50%)' }} />
      <div aria-hidden className="pointer-events-none absolute right-1/4 top-1/3 h-[40vh] w-[40vh] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(43,120,194,0.06), transparent 45%)' }} />

      {/* Fine dot grid */}
      <div aria-hidden className="absolute inset-0 opacity-[0.04]"
        style={{ backgroundImage: 'radial-gradient(rgba(0,0,0,.08) 1px, transparent 1px)', backgroundSize: '28px 28px' }} />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-6 py-16 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-12 lg:py-12 xl:gap-16">
        <div className="mx-auto w-full max-w-2xl lg:mx-0">
          <div className="animate-rise mb-6 inline-flex items-center gap-2 rounded-full border border-blue-300/60 bg-white/75 px-4 py-2 text-sm font-semibold tracking-wide text-[#1F5F97] shadow-sm shadow-blue-900/5">
            <Sparkles size={15} aria-hidden="true" />
            AI Powered Business Intelligence
          </div>
          <h1 className="animate-rise max-w-[20ch] text-4xl font-extrabold leading-[1.08] tracking-[-0.035em] text-slate-900 sm:text-5xl lg:text-[3.5rem] xl:text-[3.9rem]">
            Transform Business{' '}
            <br className="hidden md:block" />
            Reports into{' '}
            <span className="bg-gradient-to-r from-[#1F5F97] to-[#0F87D7] bg-clip-text text-transparent">
              Actionable Insights
            </span>
          </h1>
          <p className="mt-6 max-w-xl animate-rise text-base leading-7 text-slate-600 sm:text-lg sm:leading-8 [animation-delay:.2s]">
            Upload reports to instantly generate KPIs, business insights, multilingual audio summaries, and AI-powered answers.
          </p>
          <div className="mt-8 flex animate-rise flex-wrap items-center gap-3 sm:gap-4 [animation-delay:.3s]">
            <a href="/signup"
              className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#1F5F97] to-[#0F87D7] px-7 py-3 font-bold text-white shadow-lg shadow-blue-900/20 transition duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-900/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F87D7] focus-visible:ring-offset-2">
              Get Started <ArrowRight size={18} />
            </a>
            <a href="/login"
              className="inline-flex min-h-[54px] items-center justify-center gap-2 rounded-xl border border-slate-300/80 bg-white/85 px-7 py-3 font-semibold text-[#1F5F97] shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-white hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F87D7] focus-visible:ring-offset-2">
              Sign In
            </a>
          </div>
        </div>

        <div className="hidden w-full px-2 lg:block xl:px-4">
          <HeroVisual />
        </div>
      </div>

      {/* Bottom gradient fade — no fade needed, next section is also white */}
    </section>
  )
}

/* ---------- How It Works ---------- */

const steps = [
  [LockShieldIcon, 'Login Securely'],
  [UploadCloudIcon, 'Upload Business Reports'],
  [InsightChartIcon, 'Generate KPIs & Insights'],
  [AudioWaveIcon, 'Listen to Audio Summaries'],
  [ChatBubbleIcon, 'Chat with Reports'],
]

function HowItWorks() {
  const ref = useReveal()
  const [a, setA] = useState(0)
  const [hold, setHold] = useState(false)

  useEffect(() => {
    if (hold) return
    const t = setInterval(() => setA((x) => (x + 1) % steps.length), 2400)
    return () => clearInterval(t)
  }, [hold])

  return (
    <section id="how" ref={ref} className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="reveal mb-7 max-w-3xl">
          <h2 className="mb-2 text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
            How it works
          </h2>
          <p className="text-base leading-relaxed text-slate-500 lg:whitespace-nowrap">
            Five simple steps take a raw document to AI-powered insights and audio summaries.
          </p>
        </div>

        <div className="reveal mb-14 flex max-w-3xl flex-wrap items-center gap-4 rounded-full border border-slate-200 bg-slate-50 px-6 py-3 shadow-sm" role="status">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
            <span className="relative h-2.5 w-2.5 rounded-full bg-emerald-500" />
          </span>
          <b className="text-sm text-slate-700">quarterly-report.pdf</b>
          <span key={a} className="min-w-[180px] flex-1 animate-fade text-sm text-slate-500">
            Step {a + 1}: {steps[a][1]}
          </span>
          <div className="h-1.5 w-36 overflow-hidden rounded bg-slate-200">
            <i className="block h-full rounded bg-gradient-to-r from-[#00A7A0] to-[#0F87D7] transition-all duration-700"
              style={{ width: `${((a + 1) / steps.length) * 100}%` }} />
          </div>
        </div>

        <ol className="grid gap-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {steps.map(([Icon, title], i) => (
            <li key={title} className="reveal relative"
              onMouseEnter={() => { setHold(true); setA(i) }}
              onMouseLeave={() => setHold(false)}>
              <div className={`relative z-10 grid h-[72px] w-[72px] place-items-center rounded-full border-4 border-white transition duration-300 ${i === a
                  ? 'scale-110 bg-gradient-to-br from-[#00A7A0] to-[#0F87D7] text-white shadow-lg shadow-teal-500/30'
                  : 'bg-gradient-to-br from-[#E5F5F4] to-[#EAF3FA] text-[#00A7A0]'
                }`}>
                <span aria-hidden className="pointer-events-none absolute -inset-[9px] animate-spin rounded-full border-2 border-dashed border-teal-400/30 [animation-duration:14s]" />
                <Icon size={34} />
              </div>

              {i < steps.length - 1 && (
                <>
                  <span aria-hidden className={`absolute left-[72px] right-[-8px] top-9 hidden border-t-2 border-dashed lg:block ${i < a ? 'border-teal-500' : 'border-slate-200'}`} />
                  <span aria-hidden className="dot-travel hidden lg:block" style={{ '--td': `${i * 0.9}s` }} />
                </>
              )}

              <span className="mb-2 mt-5 inline-block rounded-full bg-gradient-to-r from-[#00A7A0] to-[#0F87D7] px-3 py-0.5 text-sm font-bold text-white">
                Step {i + 1}
              </span>
              <h3 className={`text-lg font-semibold transition-colors ${i === a ? 'text-teal-600' : 'text-slate-900'}`}>
                {title}
              </h3>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---------- Features (8 cards) ---------- */

const featureItems = [
  [BarChart3, 'KPI Extraction', 'Automatically extract key performance indicators from financial, sales, and operational reports.', 'bg-[#EAF3FA] text-[#1F5F97]'],
  [Sparkles, 'Business Insights', 'Get actionable recommendations powered by advanced AI analysis of your business data.', 'bg-[#FBF7E5] text-[#B08B0A]'],
  [TrendingUp, 'Trend Analysis', 'Identify patterns, seasonal trends, and growth trajectories across reporting periods.', 'bg-[#E5F5F4] text-[#00A7A0]'],
  [AlertTriangle, 'Risk Detection', 'Surface anomalies, budget overruns, and compliance risks before they become problems.', 'bg-[#FDF0E7] text-[#D97735]'],
  [Headphones, 'Audio Summaries', 'Listen to 2-3 minute role-specific audio briefs in multiple languages.', 'bg-[#ECEEFA] text-[#4457C8]'],
  [MessageSquare, 'AI Chatbot', 'Ask follow-up questions and get instant answers from your reports with RAG-powered AI.', 'bg-[#E4F3FC] text-[#0B97E3]'],
  [GitCompare, 'Report Comparison', 'Compare metrics across periods, departments, or business units to identify gaps.', 'bg-[#EAF3FA] text-[#1F5F97]'],
  [Globe, 'Multilingual Support', 'Generate summaries and audio in multiple languages for global teams.', 'bg-[#E5F5F4] text-[#00A7A0]'],
]

function Features() {
  const ref = useReveal()
  return (
    <section id="features" ref={ref} className="py-12 lg:py-14" style={{ background: '#F5F7FA' }}>
      <div className="mx-auto max-w-6xl px-6">
        <div className="reveal mb-7 max-w-3xl">
          <h2 className="mb-2 text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
            Everything you need to hear what matters
          </h2>
          <p className="text-base leading-relaxed text-slate-500 lg:whitespace-nowrap">
            From raw spreadsheets to AI-powered insights, audio summaries, and interactive conversations with your data.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featureItems.map(([Icon, title, desc, colorClasses], idx) => (
            <article key={title}
              className="feat-card reveal group relative rounded-2xl border border-slate-200/70 bg-white p-5 shadow-[0_1px_3px_rgba(0,0,0,0.04)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_16px_32px_rgba(31,95,151,0.1)]"
              style={{ transitionDelay: `${idx * 60}ms` }}>
              {/* Gradient border glow on hover */}
              <div className="feat-glow pointer-events-none absolute -inset-[1px] rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: 'linear-gradient(135deg, #1F5F97, #0F87D7, #1F5F97)', padding: 1 }}>
                <div className="h-full w-full rounded-2xl bg-white" />
              </div>
              <div className="relative">
                <div className="flex min-w-0 items-center gap-3">
                  <IconTile color={colorClasses}><Icon size={20} /></IconTile>
                  <h3 className="min-w-0 whitespace-nowrap text-[14px] font-semibold leading-tight text-slate-900 transition-colors duration-300 group-hover:text-[#1F5F97]">{title}</h3>
                </div>
                <p className="mt-4 text-[13px] leading-relaxed text-slate-500">{desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Security ---------- */

const securityItems = [
  [ShieldCheckIcon, 'Zero-Trust Auth', 'Every request is verified through enterprise-grade authentication and role-based access controls.'],
  [ShieldLockIcon, 'Data Encryption', 'All data is encrypted at rest and in transit using industry-standard AES-256 and TLS 1.3 protocols.'],
  [ShieldDocIcon, 'Audit & Compliance', 'Complete audit trail for every action. Built for GDPR, SOC 2, and ISO 27001 compliance.'],
]

function Security() {
  const ref = useReveal()
  return (
    <section id="about" ref={ref} className="py-24" style={{ background: '#F5F7FA' }}>
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-[.9fr_1.1fr]">
        <div>
          <Head title="Security and trust, by design"
            sub="Your reports stay yours. Enterprise-grade protection from upload to insight." />

          <div className="relative mx-auto grid h-72 w-72 place-items-center" aria-hidden>
            {[0, 1.33, 2.66].map((d) => (
              <span key={d} className="ring-ripple absolute inset-0 rounded-full border border-blue-300/25"
                style={{ animationDelay: `${d}s` }} />
            ))}
            <svg viewBox="0 0 120 140" className="w-[170px] animate-floaty drop-shadow-[0_0_28px_rgba(31,95,151,.2)]">
              <defs>
                <linearGradient id="sg" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#0F87D7" /><stop offset="1" stopColor="#1F5F97" />
                </linearGradient>
              </defs>
              <path d="M60 8l46 16v38c0 34-20 56-46 70C34 118 14 96 14 62V24z"
                fill="url(#sg)" fillOpacity=".1" stroke="url(#sg)" strokeWidth="3" />
              <path className="sh-check" pathLength="100" d="M40 70l14 14 28-30"
                fill="none" stroke="#1F5F97" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>

        <div className="grid gap-5">
          {securityItems.map(([Icon, title, desc]) => (
            <article key={title}
              className="reveal group flex gap-5 rounded-2xl border border-blue-200/50 border-l-[3px] border-l-[#1F5F97] bg-white p-6 shadow-sm transition duration-300 hover:border-blue-300 hover:shadow-md">
              <IconTile color="bg-[#EAF3FA] text-[#1F5F97]"><Icon size={24} /></IconTile>
              <div>
                <h3 className="mb-1.5 text-lg font-semibold text-slate-800">{title}</h3>
                <p className="text-[15px] leading-relaxed text-slate-500">{desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- App ---------- */

/* ---------- Simple pathname router ---------- */
function navigate(path) {
  window.history.pushState(null, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

// Expose globally so Dashboard and other components can use it
window.__navigate = navigate;

export default function App() {
  const [path, setPath] = useState(window.location.pathname)

  useEffect(() => {
    const onNav = () => setPath(window.location.pathname)
    window.addEventListener('popstate', onNav)
    return () => window.removeEventListener('popstate', onNav)
  }, [])

  // Intercept all <a> clicks with local hrefs
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest('a[href]')
      if (!a) return
      const href = a.getAttribute('href')
      if (!href || href.startsWith('http') || href.startsWith('//') || href.startsWith('#')) return
      e.preventDefault()
      navigate(href)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  if (path === '/login') return <LoginPage />
  if (path === '/signup') return <SignupPage />
  if (path === '/forgot-password') return <ForgotPasswordPage />

  const rolePaths = { dashboard: 'finance', admin: 'admin', finance: 'finance', sales: 'sales', marketing: 'marketing', operations: 'operations', ceo: 'ceo' }
  const seg = path.replace(/^\//, '').split('/')
  const matchedRole = rolePaths[seg[0]]
  if (matchedRole) {
    const initialPage = seg[1] === 'settings' ? 'dash' : (seg[1] || 'dash')
    if (seg[1] === 'settings') window.history.replaceState(null, '', `/${matchedRole}`)
    return <Dashboard initialRole={matchedRole} initialPage={initialPage} />
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <Features />
        <Security />
        <CtaFooter />
      </main>
    </>
  )
}
