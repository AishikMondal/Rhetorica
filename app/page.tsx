'use client'

import { useState, useEffect } from 'react'

// ─── Data ────────────────────────────────────────────────────────────────────

const navLinks = [
  { label: 'About', href: '#about' },
  { label: "'26 Edition", href: '#edition' },
  { label: 'Countdown', href: '#countdown' },
  { label: 'Events', href: '#events' },
  { label: 'Collaborations', href: '#collaborations' },
  { label: 'Map', href: '#map' },
]

const stats = [
  { value: '140+', label: 'Participants' },
  { value: '5+', label: 'Events' },
  { value: '8+', label: 'Brands Partnerships' },
  { value: '35+', label: 'Colleges' },
]

const events = [
  { id: 1, name: 'Baak\nBitorko', subtitle: 'Debate Competition' },
  { id: 2, name: 'Khône\nKotha', subtitle: 'Extempore Competition' },
  { id: 3, name: 'Antaraal', subtitle: 'Poetry Competitions' },
  { id: 4, name: 'Akshorbongo', subtitle: 'Creative Writing Competition' },
]

const collaborations = [
  { id: 1, name: 'B Clear', bg: '#00b8a9', text: '#fff' },
  { id: 2, name: 'Calcutta Cacophony', bg: '#f5f5f5', text: '#333' },
  { id: 3, name: 'Calcutta Musings', bg: '#f5f5f5', text: '#333' },
  { id: 4, name: 'Kolkata Oxford Debating Circuit', bg: '#f5f5f5', text: '#333' },
  { id: 5, name: 'TINT Photography Club', bg: '#f5f5f5', text: '#333' },
]

// ─── Countdown helper ─────────────────────────────────────────────────────────

const TARGET_DATE = new Date('2026-01-20T00:00:00')

function getTimeLeft() {
  const diff = TARGET_DATE.getTime() - Date.now()
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 }
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000),
  }
}

function pad(n: number) {
  return String(n).padStart(2, '0')
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="absolute top-0 right-0 z-50 p-4" aria-label="Main navigation">
      <button
        onClick={() => setOpen(!open)}
        className="flex flex-col justify-center items-center w-10 h-10 bg-slate-100 rounded-full shadow cursor-pointer gap-1"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
      >
        <span className={`block w-5 h-0.5 bg-slate-800 transition-all duration-200 ${open ? 'rotate-45 translate-y-1.5' : ''}`} />
        <span className={`block w-5 h-0.5 bg-slate-800 transition-all duration-200 ${open ? 'opacity-0' : ''}`} />
        <span className={`block w-5 h-0.5 bg-slate-800 transition-all duration-200 ${open ? '-rotate-45 -translate-y-1.5' : ''}`} />
      </button>

      {open && (
        <div className="absolute right-0 top-14 bg-slate-100 shadow-lg rounded-xl py-2 min-w-48 border border-slate-200">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block px-6 py-2 font-montserrat text-slate-800 hover:text-black text-sm font-medium"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}

function Hero() {
  return (
    <section
      id="hero"
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden"
    >
      <img
        src="https://placehold.co/1600x900/b8d4e0/5c3d1e?text=Kolkata+Watercolor+Street+Scene"
        alt="Watercolor illustration of a Kolkata street with a yellow tram"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-white/10" />
      <div className="relative z-10 text-center px-4 mt-20">
        <h1
          className="font-pirata text-8xl md:text-9xl text-black"
          style={{ textShadow: '2px 2px 0px rgba(255,255,255,0.4)' }}
        >
          Rhetorica
        </h1>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="bg-white px-6 md:px-20 py-16">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-8 md:gap-20 items-start">
        <div className="md:w-40 flex-shrink-0">
          <h2 className="font-pirata text-5xl text-black">About</h2>
        </div>
        <div className="flex-1 max-w-3xl">
          <p className="font-montserrat text-base md:text-xl font-medium text-black leading-relaxed">
            Rhetorica &apos;26 is the Fifth Edition of the Annual Literary Festival of Techno
            International New Town, organised by LITWITS, the Literary Club of Techno International
            New Town. Scheduled for 20th and 21st January 2026, the festival features a diverse
            lineup of events including debate, poetry, storytelling, and creative writing — creating
            a platform where voices rise, ideas clash, and the transformative power of words takes
            center stage.
          </p>
          <p className="font-montserrat text-base md:text-xl font-medium text-slate-600 leading-relaxed mt-4">
            Whether you&apos;re a seasoned performer or a first-time participant, Rhetorica is where
            the literary community comes alive.
          </p>
        </div>
      </div>
    </section>
  )
}

function Edition() {
  return (
    <section id="edition" className="relative px-6 md:px-20 py-16 overflow-hidden">
      <img
        src="https://placehold.co/1600x600/c8b89a/5c3d1e?text=+"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover blur-sm scale-105"
      />
      <div className="absolute inset-0 bg-amber-50/70" />
      <div className="relative z-10 max-w-5xl mx-auto flex flex-col lg:flex-row gap-10 lg:gap-16 items-start">
        <div className="flex-1">
          <h2 className="font-pirata text-5xl text-black mb-4">
            Our 26&apos; Edition
          </h2>
          <p className="font-montserrat text-base md:text-xl font-medium text-black leading-relaxed">
            This year, we&apos;re organising Rhetorica on a bigger and grander scale, having
            received registrations from over 35+ Colleges across West Bengal, with over 140+
            participants having registered for our multiple events across the two days of our event.
            We&apos;ve also obtained various brand partnerships across diverse industries.
          </p>
        </div>
        <div className="lg:w-80 flex-shrink-0">
          <div className="bg-white/90 rounded-2xl shadow-md grid grid-cols-2 divide-x divide-y divide-gray-200">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center px-6 py-4">
                <p className="font-montserrat text-4xl font-bold text-black">{stat.value}</p>
                <p className="font-montserrat text-sm text-slate-600 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft())

  useEffect(() => {
    const id = setInterval(() => setTimeLeft(getTimeLeft()), 1000)
    return () => clearInterval(id)
  }, [])

  const units = [
    { label: 'DAYS', value: pad(timeLeft.days) },
    { label: 'HOURS', value: pad(timeLeft.hours) },
    { label: 'MINUTES', value: pad(timeLeft.minutes) },
    { label: 'SECONDS', value: pad(timeLeft.seconds) },
  ]

  return (
    <section id="countdown" className="bg-white px-6 md:px-20 py-16 flex justify-center">
      <div className="bg-slate-100 rounded-2xl shadow-sm px-8 py-10 w-full max-w-2xl text-center">
        <p className="font-montserrat text-xs tracking-widest text-slate-600 uppercase mb-2">Begins on</p>
        <p className="font-montserrat text-xl md:text-2xl font-medium text-black mb-8 tracking-wider">
          20TH JAN 2026
        </p>
        <div className="flex justify-center gap-4 md:gap-6">
          {units.map((unit) => (
            <div key={unit.label} className="flex flex-col items-center gap-2">
              <div className="digit-card">{unit.value}</div>
              <span className="font-montserrat text-xs tracking-widest text-slate-600">{unit.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function EventCard({ name, subtitle }: { name: string; subtitle: string }) {
  return (
    <div className="flex flex-col items-center">
      {/* Arch frame */}
      <div className="relative w-52 md:w-60">
        <div
          className="overflow-hidden w-full relative"
          style={{
            borderRadius: '50% 50% 0 0 / 30% 30% 0 0',
            border: '6px solid #5a4a3a',
            borderBottom: 'none',
            minHeight: '280px',
            background: 'linear-gradient(180deg, #c4d9e8 0%, #e8c89a 100%)',
          }}
        >
          {/* Keystone decoration at top */}
          <div
            style={{
              position: 'absolute',
              top: '-12px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '44px',
              height: '22px',
              background: '#8a7a6a',
              borderRadius: '50% 50% 0 0',
              zIndex: 2,
              border: '4px solid #5a4a3a',
              borderBottom: 'none',
            }}
          />
          {/* Kolkata street scene as background */}
          <img
            src="https://placehold.co/240x280/c4d9e8/5c3d1e?text=Kolkata+Street"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Event name */}
          <div className="absolute inset-0 flex items-center justify-center">
            <h3
              className="font-pirata text-white text-2xl md:text-3xl text-center leading-tight px-4"
              style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.8)', whiteSpace: 'pre-line' }}
            >
              {name}
            </h3>
          </div>
        </div>
        <div style={{ height: '8px', background: '#5a4a3a', borderRadius: '0 0 4px 4px' }} />
      </div>
      <p className="font-montserrat mt-3 text-xs text-slate-600 italic tracking-wide">{subtitle}</p>
    </div>
  )
}

function Events() {
  return (
    <section id="events" className="px-6 md:px-20 py-16" style={{ backgroundColor: '#e8ddc8' }}>
      <h2 className="font-pirata text-5xl text-black text-center mb-12">Events</h2>
      <div className="flex flex-wrap justify-center gap-8 md:gap-12">
        {events.map((event) => (
          <EventCard key={event.id} name={event.name} subtitle={event.subtitle} />
        ))}
      </div>
    </section>
  )
}

function Collaborations() {
  return (
    <section id="collaborations" className="bg-white px-6 md:px-20 py-16">
      <h2 className="font-pirata text-5xl text-black text-center mb-12">Collaborations</h2>
      <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16 max-w-4xl mx-auto">
        {collaborations.map((c) => (
          <div
            key={c.id}
            className="h-16 md:h-20 px-5 flex items-center justify-center rounded-full"
            style={{ background: c.bg }}
          >
            <span className="font-montserrat text-sm font-semibold text-center leading-tight" style={{ color: c.text }}>
              {c.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}

function Map() {
  return (
    <section id="map" className="bg-white px-6 md:px-20 py-16">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-10 items-start">
        <div className="w-full md:w-1/2 rounded-xl overflow-hidden shadow-sm border border-slate-200">
          <iframe
            title="Techno International New Town on Google Maps"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3682.614076437937!2d88.46432131495964!3d22.57978668518292!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a0275a5d8d3ef29%3A0xcb6c6a37cf40e7!2sTechno%20International%20New%20Town%20(TINT)!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin"
            width="100%"
            height="300"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <div className="w-full md:w-1/2">
          <h2 className="font-pirata text-5xl text-black mb-4">Venue</h2>
          <p className="font-montserrat text-sm text-slate-800 mb-4 leading-relaxed font-medium">
            1/1, Service Rd, DG Block(Newtown), Action Area I, Newtown, Chakpachuria, West Bengal
            700156
          </p>
          <p className="font-montserrat text-sm font-semibold text-black mb-3">Guide:</p>
          <ul className="font-montserrat text-sm text-slate-800 space-y-2 mb-6 font-medium">
            <li>• 15 mins from Netaji Subhash Chandra Bose International Airport.</li>
            <li>• 2 mins from Biswa Bangla Gate.</li>
            <li>• 4 mins from Ecospace Business Park.</li>
          </ul>
          <a
            href="https://maps.app.goo.gl/your-link"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center w-full bg-green-600 hover:bg-green-700 text-white text-sm font-medium py-3 px-6 rounded-lg transition-colors"
          >
            View on Google Maps &rarr;
          </a>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-sky-100">
      <div className="px-6 md:px-20 pt-12 pb-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <h2 className="font-pirata text-4xl text-black mb-4">Rhetorica &apos;26</h2>
          <p className="font-montserrat text-sm text-slate-800 leading-relaxed font-medium">
            Annual Literary Festival of
            <br />
            Techno International New Town
          </p>
          <p className="font-montserrat text-sm text-slate-800 mt-3 font-medium">Organised by LITWITS</p>
        </div>

        <div>
          <h3 className="font-montserrat text-base font-semibold text-black mb-4">Quick Links</h3>
          <ul className="space-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="font-montserrat text-sm text-slate-800 hover:text-black font-medium">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-montserrat text-base font-semibold text-black mb-4">Documents</h3>
          <ul className="space-y-2">
            <li><a href="#" className="font-montserrat text-sm text-slate-800 hover:text-black font-medium">Brochure</a></li>
            <li><a href="#" className="font-montserrat text-sm text-slate-800 hover:text-black font-medium">Sponsorship Deck</a></li>
          </ul>
        </div>

        <div>
          <h3 className="font-montserrat text-base font-semibold text-black mb-4">Follow us on Social Media</h3>
          <div className="flex gap-3 mb-4">
            {[0, 1].map((i) => (
              <a key={i} href="#" aria-label="Instagram" className="text-slate-800 hover:text-black">
                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
                </svg>
              </a>
            ))}
            <a href="#" aria-label="Facebook" className="text-slate-800 hover:text-black">
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
          </div>
          <div className="space-y-1">
            <p className="font-montserrat text-xs text-slate-800">✉ rhetorica.tint@gmail.com</p>
            <p className="font-montserrat text-xs text-slate-800">✉ literary.club@tict.edu.in</p>
          </div>
        </div>
      </div>

      {/* West Bengal panorama */}
      <div className="w-full overflow-hidden" style={{ maxHeight: '220px' }}>
        <img
          src="https://placehold.co/1400x220/a8d0e6/5c3d1e?text=West+Bengal+Panorama+Watercolor"
          alt="West Bengal panoramic watercolor illustration"
          className="w-full object-cover object-top"
        />
      </div>

      {/* Bottom credit */}
      <div className="bg-white py-3 text-center">
        <p className="font-montserrat text-xs text-slate-800">
          Built with <span className="text-red-500">♥</span> by{' '}
          <a href="#" className="text-green-700 hover:underline font-medium">SIDA Technologies</a>
        </p>
        <p className="font-montserrat mt-0.5 text-xs text-slate-800">An initiative by LITWITS &amp; Rhetorica Organising Committee</p>
      </div>
    </footer>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function Page() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Edition />
        <CountdownTimer />
        <Events />
        <Collaborations />
        <Map />
      </main>
      <Footer />
    </div>
  )
}
