import StatCard from '../components/StatCard.jsx'

// Stats for the 26' edition
const stats = [
  { value: '140+', label: 'Participants' },
  { value: '5+', label: 'Events' },
  { value: '8+', label: 'Brands Partnerships' },
  { value: '35+', label: 'Colleges' },
]

// "Our 26' Edition" section with blurred background and stat cards
function Edition() {
  return (
    <section
      id="edition"
      className="relative px-6 md:px-12 lg:px-20 py-16 overflow-hidden"
    >
      {/* Blurred background image */}
      <img
        src="https://placehold.co/1600x600/c8b89a/5c3d1e?text=+"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover blur-sm scale-105"
      />
      {/* Semi-transparent overlay */}
      <div className="absolute inset-0 bg-slate-100/80 backdrop-blur-sm" />

      <div className="relative z-10 max-w-5xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-20 items-center lg:items-start">
        {/* Left: text content */}
        <div className="flex-1 text-center lg:text-left">
          <h2 className="font-gothic text-5xl text-black mb-6">
            Our 26&apos; Edition
          </h2>
          <p className="text-slate-800 text-base leading-relaxed font-medium">
            This year, we&apos;re organising Rhetorica on a bigger and grander scale, having received registrations from over 35+ Colleges across West Bengal, with over 140+ participants having registered for our multiple events across the two days of our event. We&apos;ve also obtained various brand partnerships across diverse industries.
          </p>
        </div>

        {/* Right: stats card */}
        <div className="lg:w-96 flex-shrink-0 w-full hover:scale-[1.02] transition-transform duration-300">
          <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-lg border border-slate-200 grid grid-cols-2 divide-x divide-y divide-slate-100 overflow-hidden">
            {stats.map((stat) => (
              <StatCard key={stat.label} value={stat.value} label={stat.label} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Edition
