const quickLinks = [
  { label: 'About', href: '#about' },
  { label: "'26 Edition", href: '#edition' },
  { label: 'Countdown', href: '#countdown' },
  { label: 'Events', href: '#events' },
  { label: 'Collaborations', href: '#collaborations' },
  { label: 'Map', href: '#map' },
]

function Footer() {
  return (
    <footer
      className="relative text-black mt-12 bg-cover bg-top bg-no-repeat"
      style={{ backgroundImage: "url('https://res.cloudinary.com/dpne5nqis/image/upload/v1780439183/footer_1_hdbr44.png')" }}
    >
      {/* Main content */}
      <div className="relative z-10 px-6 md:px-12 lg:px-20 max-w-7xl mx-auto pt-16 pb-72 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div>
          <h2 className="font-gothic text-6xl mb-3">Rhetorica '26</h2>
          <hr className="border-black/20 mb-4" />
          <p className="text-base leading-relaxed mb-4">
            Annual Literary Festival of<br />
            Techno International New Town
          </p>
          <p className="text-base font-bold">Organised by LITWITS</p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-bold mb-5 font-gothic tracking-wide">Quick Links</h3>
          <ul className="space-y-3">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-base hover:underline decoration-2 underline-offset-4">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Documents */}
        <div>
          <h3 className="text-xl font-bold mb-5 font-gothic tracking-wide">Documents</h3>
          <ul className="space-y-3">
            <li><a href="https://drive.google.com/file/d/1CvgcmPsVR3iD6pAS5vtTb4SdltDbcF8g/view" className="text-base hover:underline decoration-2 underline-offset-4">Brochure</a></li>
            <li><a href="https://drive.google.com/file/d/1p0fV_mpq7S6asz9_II6afLCLMbQOeE8g/view" className="text-base hover:underline decoration-2 underline-offset-4">Sponsorship Deck</a></li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-xl font-bold mb-5 font-gothic tracking-wide">Follow us on Social Media</h3>
          <div className="flex gap-4 mb-4">
            <a href="https://www.instagram.com/rhetorica.tint" aria-label="Instagram" className="hover:scale-110 transition-transform duration-200">
              <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
              </svg>
            </a>
            <a href="https://www.instagram.com/litwits.tint" aria-label="Instagram (LITWITS)" className="hover:scale-110 transition-transform duration-200">
              <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
              </svg>
            </a>
            <a href="https://www.facebook.com/TINT.Literary.Club.Litwits" aria-label="Facebook" className="hover:scale-110 transition-transform duration-200">
              <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
              </svg>
            </a>
          </div>
          <hr className="border-black/20 mb-4" />
          <div className="space-y-2">
            <p className="text-sm flex items-center gap-2">
              <span>&#9993;</span> rhetorica.tint@gmail.com
            </p>
            <p className="text-sm flex items-center gap-2">
              <span>&#9993;</span> literary.club@tict.edu.in
            </p>
          </div>
        </div>
      </div>

      {/* Credit bar */}
      <div className="relative z-10 top-15 py-5 text-center text-sm text-black border-t border-black/10">
        <p>Built with <span className="text-red-500">&#10084;</span> by <a href="#" className="text-blue-600 hover:underline font-semibold">SIDA Technologies</a></p>
        <p className="mt-1 opacity-70">An initiative by LITWITS &amp; Rhetorica Organising Committee</p>
      </div>
    </footer>
  )
}

export default Footer
