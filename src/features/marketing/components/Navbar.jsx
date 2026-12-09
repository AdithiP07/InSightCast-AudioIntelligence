import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import cloudthatLogo from '../../../shared/assets/cloudthat-logo.png'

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
        background: '#23649C',
        backdropFilter: 'blur(20px) saturate(180%)',
        WebkitBackdropFilter: 'blur(20px) saturate(180%)',
        borderBottom: '1px solid rgba(15,135,215,0.2)',
      }}>
      <div className="mx-auto flex h-[72px] items-center justify-between px-6">
        <a href="#top" className="flex items-center gap-2.5 text-xl font-bold text-white">
          <span className="grid h-11 w-11 flex-none place-items-center rounded-[10px] border border-white/85 bg-white p-[3px] shadow-[0_2px_8px_rgba(0,0,0,0.16)]">
            <img src={cloudthatLogo} alt="CloudThat" className="h-full w-full object-contain" />
          </span>
          <span className="landing-brand hidden sm:inline text-white">InsightCast <b className="text-white">AI</b></span>
        </a>

        <button className="p-2 text-slate-200 md:hidden" aria-label="Toggle menu" aria-expanded={open}
          onClick={() => setOpen(!open)}>
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>

        <nav className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-[72px] flex-col px-6 pb-6 shadow-lg md:static md:flex md:flex-row md:items-center md:gap-8 md:p-0 md:shadow-none`}
          style={open ? { background: '#23649C', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(15,135,215,0.2)' } : undefined}>
          {navLinks.map(([label, href]) => (
            <a key={label} href={href} onClick={() => setOpen(false)}
              className="border-b border-white/10 py-4 text-[15px] font-medium text-slate-300 transition hover:text-[#0F87D7] md:border-0 md:py-2">
              {label}
            </a>
          ))}
          <a href="/signup" onClick={() => setOpen(false)}
            className="mt-4 inline-flex min-h-10 items-center justify-center rounded-full bg-gradient-to-r from-[#1F5F97] to-[#0F87D7] px-6 py-2 text-[14px] font-semibold text-white shadow-sm shadow-blue-900/20 transition hover:-translate-y-0.5 hover:shadow-md hover:shadow-blue-900/30 md:mt-0">
            Sign Up
          </a>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
