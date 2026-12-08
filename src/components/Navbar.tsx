import { House, Menu, X, ChevronDown, Sun, Moon, ArrowRight } from 'lucide-react'
import { useState } from 'react'

const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'Explore hostels', href: '#homes', dropdown: true },
  { label: 'For owners', href: '#list-your-home', dropdown: true },
  { label: 'Student tips', href: '#how-it-works' },
  { label: 'About', href: '#why-campusnest' },
]

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isDarkMode, setIsDarkMode] = useState(false)

  const toggleTheme = () => {
    setIsDarkMode((current) => {
      document.documentElement.classList.toggle('dark', !current)
      return !current
    })
  }

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-violet-100/80 bg-background/95 backdrop-blur-xl">
      <nav aria-label="Main navigation" className="mx-auto flex min-h-[4.4rem] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        <a href="#home" className="flex shrink-0 items-center gap-2.5" aria-label="CampusNest home">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground shadow-sm shadow-primary/20"><House size={19} strokeWidth={2.1} /></span>
          <span className="font-[var(--font-display)] text-[1.1rem] font-extrabold tracking-[-.06em] text-foreground">Campus<span className="text-primary">Nest</span></span>
        </a>

        <div className="hidden items-center gap-5 xl:flex">
          {navigation.map(({ label, href, dropdown }) => (
            <a key={label} href={href} className={`inline-flex items-center gap-1 text-[.78rem] font-semibold transition hover:text-primary ${label === 'Home' ? 'text-primary' : 'text-secondary-foreground'}`}>
              {label}{dropdown && <ChevronDown size={13} className="opacity-60" />}
            </a>
          ))}
        </div>

        <div className="hidden shrink-0 items-center gap-2.5 md:flex">
          <button type="button" aria-label={isDarkMode ? 'Switch to light theme' : 'Switch to dark theme'} onClick={toggleTheme} className="grid h-9 w-9 place-items-center rounded-full text-secondary-foreground transition hover:bg-accent hover:text-primary active:scale-95">
            {isDarkMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <a href="#homes" className="rounded-full border border-primary/30 bg-card px-4 py-2 text-xs font-bold text-primary transition hover:bg-accent">Log in</a>
          <a href="#list-your-home" className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-bold text-primary-foreground shadow-sm shadow-primary/20 transition hover:scale-[1.02] active:scale-[.98]">Get started <ArrowRight size={14} /></a>
        </div>

        <button type="button" aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={isMenuOpen} onClick={() => setIsMenuOpen((open) => !open)} className="grid h-10 w-10 place-items-center rounded-xl border border-border bg-card text-foreground transition hover:bg-accent md:hidden">
          {isMenuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </nav>

      {isMenuOpen && (
        <div className="border-t border-border bg-background px-5 py-3 shadow-lg md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navigation.map(({ label, href }) => <a key={label} href={href} onClick={closeMenu} className="rounded-xl px-3 py-3 text-sm font-semibold text-secondary-foreground transition hover:bg-accent hover:text-primary">{label}</a>)}
            <div className="mt-2 flex gap-2 border-t border-border pt-3">
              <a href="#homes" onClick={closeMenu} className="flex-1 rounded-full border border-primary/30 px-4 py-3 text-center text-sm font-bold text-primary">Log in</a>
              <a href="#list-your-home" onClick={closeMenu} className="flex-1 rounded-full bg-primary px-4 py-3 text-center text-sm font-bold text-primary-foreground">Get started</a>
            </div>
            <button type="button" onClick={toggleTheme} className="mt-2 inline-flex min-h-10 items-center gap-2 px-3 text-sm font-semibold text-muted-foreground">{isDarkMode ? <Sun size={16} /> : <Moon size={16} />} Switch appearance</button>
          </div>
        </div>
      )}
    </header>
  )
}
