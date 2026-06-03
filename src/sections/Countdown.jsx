import { useState, useEffect } from 'react'

// Target date: 20th January 2026
const TARGET_DATE = new Date('2026-01-20T00:00:00')

function getTimeLeft() {
  const now = new Date()
  const diff = TARGET_DATE - now

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 }
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
  const seconds = Math.floor((diff % (1000 * 60)) / 1000)

  return { days, hours, minutes, seconds }
}

// Pad a number to always show two digits
function pad(num) {
  return String(num).padStart(2, '0')
}

function Countdown() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft())

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const units = [
    { label: 'DAYS', value: pad(timeLeft.days) },
    { label: 'HOURS', value: pad(timeLeft.hours) },
    { label: 'MINUTES', value: pad(timeLeft.minutes) },
    { label: 'SECONDS', value: pad(timeLeft.seconds) },
  ]

  return (
    <section id="countdown" className="bg-slate-100 px-6 md:px-12 py-24 flex justify-center">
      <div className="bg-white/50 backdrop-blur-sm border border-slate-200 rounded-3xl shadow-sm px-8 py-12 w-full max-w-3xl text-center">
        <p className="text-sm tracking-[0.2em] font-medium text-slate-500 uppercase mb-3">BEGINS ON</p>
        <p className="text-2xl md:text-3xl font-gothic text-black mb-10 tracking-wide">
          20TH JAN 2026
        </p>

        <div className="flex flex-wrap justify-center gap-6 md:gap-10">
          {units.map((unit) => (
            <div key={unit.label} className="flex flex-col items-center gap-3">
              <div className="digit-card shadow-inner border border-slate-800">{unit.value}</div>
              <span className="text-xs font-semibold tracking-widest text-slate-600">{unit.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Countdown
