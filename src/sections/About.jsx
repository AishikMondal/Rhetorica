// About section — two columns: gothic "About" label on left, paragraph on right
function About() {
  return (
    <section id="about" className="bg-slate-100 px-6 md:px-12 lg:px-20 py-24">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row justify-between items-center md:items-start gap-10 md:gap-20">
        {/* Left: heading */}
        <div className="flex-shrink-0">
          <h2 className="font-gothic text-6xl text-black">About</h2>
        </div>

        {/* Right: description */}
        <div className="flex-1 max-w-2xl">
          <p className="text-slate-800 text-lg leading-relaxed font-medium">
            Rhetorica &apos;26 is the Fifth Edition of the Annual Literary Festival of Techno International New Town, organised by LITWITS, the Literary Club of Techno International New Town. Scheduled for 20th and 21st January 2026, the festival features a diverse lineup of events including debate, poetry, storytelling, and creative writing — creating a platform where voices rise, ideas clash, and the transformative power of words takes center stage. Whether you&apos;re a seasoned performer or a first-time participant, Rhetorica is where the literary community comes alive.
          </p>
        </div>
      </div>
    </section>
  )
}

export default About
