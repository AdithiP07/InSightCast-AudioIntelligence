import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import cloudthatLogo from './cloudthat-logo.png'

const navLinks = [
  ['How It Works', '#how'],
  ['Features', '#features'],
  ['Login', '/login'],
]

function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50"
      style={{
        background: 'rgba(255,251,245,0.6)',
        backdropFilter: 'blur(20px) saturate(180%)',
        WebkitBackdropFilter: 'blur(20px) saturate(180%)',
        borderBottom: '1px solid rgba(249,115,22,0.08)',
      }}>
      <div className="mx-auto flex h-[72px] items-center justify-between px-6">
        <a href="#top" className="flex items-center gap-2.5 text-xl font-bold text-slate-800">
          <img src={cloudthatLogo} alt="CloudThat" className="h-9 w-auto" />
          <span className="hidden sm:inline">Audio Intelligence</span>
        </a>

        <button className="p-2 text-slate-600 md:hidden" aria-label="Toggle menu" aria-expanded={open}
          onClick={() => setOpen(!open)}>
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>

        <nav className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-[72px] flex-col px-6 pb-6 shadow-lg md:static md:flex md:flex-row md:items-center md:gap-8 md:p-0 md:shadow-none`}
          style={open ? { background: 'rgba(255,251,245,0.95)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(249,115,22,0.08)' } : undefined}>
          {navLinks.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setOpen(false)}
              className="border-b border-orange-100/50 py-4 text-[15px] font-medium text-slate-500 transition hover:text-orange-600 md:border-0 md:py-2">
              {label}
            </a>
          ))}
          <a href="/signup" onClick={() => setOpen(false)}
            className="mt-4 inline-flex min-h-10 items-center justify-center rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-2 text-[14px] font-semibold text-white shadow-sm shadow-orange-500/15 transition hover:-translate-y-0.5 hover:shadow-md hover:shadow-orange-500/25 md:mt-0">
            Sign Up
          </a>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
