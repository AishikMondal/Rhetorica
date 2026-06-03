import { useState } from 'react'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: "'26 Edition", href: '#edition' },
  { label: 'Countdown', href: '#countdown' },
  { label: 'Events', href: '#events' },
  { label: 'Collaborations', href: '#collaborations' },
  { label: 'Map', href: '#map' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav className="absolute top-5 right-5 z-50" aria-label="Main navigation">
      {/* Hamburger button */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="flex flex-col justify-center items-center w-12 h-12 bg-white/70 rounded-full shadow-sm backdrop-blur-md cursor-pointer hover:scale-105 transition-transform duration-200"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
      >
        <span className={`block w-5 h-0.5 bg-slate-800 transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-1' : ''}`}></span>
        <span className={`block w-5 h-0.5 bg-slate-800 my-1.5 transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`}></span>
        <span className={`block w-5 h-0.5 bg-slate-800 transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
      </button>

      {/* Dropdown menu */}
      <div 
        className={`absolute right-0 top-16 bg-slate-100 shadow-lg rounded-xl p-4 w-48 transition-all duration-300 origin-top-right ${
          menuOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
        }`}
      >
        <div className="flex flex-col gap-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block px-2 text-slate-600 hover:text-black hover:translate-x-1 font-medium transition-all duration-200"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
