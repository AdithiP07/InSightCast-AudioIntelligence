import { useEffect, useRef } from 'react'
import cloudthatLogo from './cloudthat-logo.png'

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

function CtaFooter() {
  const ref = useReveal()

  return (
    <>
      {/* CTA + Contact form section */}
      <div ref={ref} className="border-y border-slate-200 py-20" style={{ background: '#f8f9fb' }}>
        <div className="reveal mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
              Hear your next report instead of reading it.
            </h2>
            <p className="mt-4 max-w-md text-[17px] leading-relaxed text-slate-500">
              Join teams already saving hours every week with AI-powered audio briefs. Get started in under 2 minutes.
            </p>
            <div className="mt-8 flex flex-wrap gap-6 text-sm text-slate-500">
              {['No credit card required', '14-day free trial', 'Cancel anytime'].map((t) => (
                <span key={t} className="flex items-center gap-2">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5L20 7" /></svg>
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <h3 className="mb-1 text-lg font-bold text-slate-800">Get Early Access</h3>
            <p className="mb-6 text-sm text-slate-400">Fill in your details and we'll get you started.</p>
            <form onSubmit={(e) => { e.preventDefault(); alert('Thank you! We will reach out shortly.'); }} className="grid gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">First Name</label>
                  <input type="text" required placeholder="John"
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-800 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-400/15" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">Last Name</label>
                  <input type="text" required placeholder="Doe"
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-800 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-400/15" />
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">Work Email</label>
                <input type="email" required placeholder="you@company.com"
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-800 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-400/15" />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">Company</label>
                <input type="text" placeholder="Company name"
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-800 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-400/15" />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">Role</label>
                <select defaultValue=""
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-800 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-400/15">
                  <option value="" disabled>Select your role</option>
                  <option>CEO / Executive</option>
                  <option>Finance Manager</option>
                  <option>Sales Manager</option>
                  <option>Marketing Manager</option>
                  <option>Operations Manager</option>
                  <option>Other</option>
                </select>
              </div>
              <button type="submit"
                className="mt-2 inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 font-bold text-white shadow-md shadow-orange-500/15 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-orange-500/25">
                Start Free Trial
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main footer — CloudThat style */}
      <footer style={{ background: '#1a1a1a' }}>
        {/* Top section */}
        <div className="mx-auto max-w-6xl px-6 pb-10 pt-14">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
            {/* Brand */}
            <div className="lg:col-span-1">
              <a href="#top" className="flex items-center gap-2 text-lg font-bold text-white">
                <img src={cloudthatLogo} alt="CloudThat" className="h-10 w-auto brightness-0 invert" />
              </a>
              <p className="mt-3 text-[13px] leading-relaxed text-neutral-400">
                World's best Cloud Training and Cloud Consulting company. Official AWS, Microsoft Azure, GCP, and AI training partner.
              </p>
              <div className="mt-4 flex gap-3">
                {/* Social icons */}
                {[
                  { label: 'LinkedIn', d: 'M4.98 3.5a2.5 2.5 0 11-.01 5 2.5 2.5 0 01.01-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-1.9 3.7-1.9 4 0 4.7 2.6 4.7 6V21h-4v-5.2c0-1.3 0-2.9-1.8-2.9s-2.1 1.4-2.1 2.8V21h-4z' },
                  { label: 'Twitter', d: 'M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z' },
                  { label: 'YouTube', d: 'M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 11.75a29 29 0 00.46 5.33A2.78 2.78 0 003.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2 29 29 0 00.46-5.25 29 29 0 00-.46-5.33zM9.75 15.02V8.48l5.75 3.27-5.75 3.27z' },
                  { label: 'GitHub', d: 'M12 .5a11.5 11.5 0 00-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 015.76 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0012 .5z' },
                ].map((s) => (
                  <a key={s.label} href="#" aria-label={s.label}
                    className="grid h-8 w-8 place-items-center rounded-full border border-neutral-700 text-neutral-500 transition hover:border-orange-500 hover:text-orange-400">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d={s.d} /></svg>
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-neutral-300">Quick Links</h4>
              <ul className="space-y-2.5 text-[13px]">
                {['Cloud Computing Courses', 'Corporate Training', 'Cloud Consulting', 'Job Assistance Program', 'Training Calendar'].map((l) => (
                  <li key={l}><a href="#" className="text-neutral-500 transition hover:text-orange-400">{l}</a></li>
                ))}
              </ul>
            </div>

            {/* Categories */}
            <div>
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-neutral-300">Categories</h4>
              <ul className="space-y-2.5 text-[13px]">
                {['AI & ML Courses', 'AWS Certifications and Training', 'Microsoft Azure Certifications', 'DevOps Certifications', 'GCP Certifications and Training'].map((l) => (
                  <li key={l}><a href="#" className="text-neutral-500 transition hover:text-orange-400">{l}</a></li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-neutral-300">Resources</h4>
              <ul className="space-y-2.5 text-[13px]">
                {['Blogs', 'News and Events', 'Case Study', 'Whitepapers', 'Power BI Certification'].map((l) => (
                  <li key={l}><a href="#" className="text-neutral-500 transition hover:text-orange-400">{l}</a></li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-neutral-300">Contact</h4>
              <div className="space-y-3 text-[13px] text-neutral-500">
                <p className="flex gap-2">
                  <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-orange-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" /></svg>
                  #32, 4th B Cross, Sri Block Koramangala Industrial Area, Bangalore, Karnataka 560095
                </p>
                <p className="flex gap-2">
                  <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-orange-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.13.81.36 1.6.68 2.35a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.75.32 1.54.55 2.35.68A2 2 0 0122 16.92z" /></svg>
                  +91 80 4071 7100
                </p>
                <p className="flex gap-2">
                  <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-orange-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><path d="M22 6l-10 7L2 6" /></svg>
                  sales@cloudthat.com
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Office locations */}
        <div className="border-t border-neutral-800">
          <div className="mx-auto max-w-6xl px-6 py-8">
            <div className="grid gap-6 text-[12px] text-neutral-500 sm:grid-cols-2 lg:grid-cols-5">
              {[
                { city: 'India — Headquarters', addr: '#32, 4th B Cross, Koramangala, Bangalore, Karnataka 560095' },
                { city: 'East India and SAARC', addr: 'Block EP & GP, Salt Lake City, Kolkata, 700091' },
                { city: 'USA', addr: 'CLOUDTHAT AMERICAS LLC, 1996 Palo Pinto, Seattle, WA' },
                { city: 'UK', addr: 'Weydon Business Centre, Farnham, Surrey GU9 8QT' },
                { city: 'Ahmedabad', addr: 'Surya Opp. Raghav Craft, Bodakdev, Ahmedabad' },
              ].map((o) => (
                <div key={o.city}>
                  <p className="mb-1 font-semibold text-neutral-400">{o.city}</p>
                  <p className="leading-relaxed">{o.addr}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-neutral-800">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5 text-[12px] text-neutral-600">
            <span>COPYRIGHT 2026 CLOUDTHAT TECHNOLOGIES PRIVATE LIMITED · ALL RIGHTS RESERVED</span>
            <div className="flex flex-wrap gap-4">
              {['Privacy Policy', 'Terms of Use', 'Disclaimer', 'Cancellation and Refund'].map((l) => (
                <a key={l} href="#" className="transition hover:text-orange-400">{l}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}

export default CtaFooter
