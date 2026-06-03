import LogoLoop from '../components/LogoLoop.jsx'
import { collaborations } from '../data/collaborations.js'

function Collaborations() {
  return (
    <section id="collaborations" className="bg-slate-100 py-24 overflow-hidden">
      <h2 className="font-gothic text-5xl text-black text-center mb-16">Collaborations</h2>

      <LogoLoop
        logos={collaborations.map((c) => ({
          node: (
            <img
              src={c.logo}
              alt={c.name}
              className="h-32 md:h-40 w-auto object-contain"
            />
          ),
          title: c.name,
        }))}
        speed={40}
        direction="left"
        logoHeight={160}
        gap={80}
        hoverSpeed={0}
        scaleOnHover
        fadeOut
        fadeOutColor="#f1f5f9"
        ariaLabel="Collaboration partners"
      />
    </section>
  )
}

export default Collaborations
