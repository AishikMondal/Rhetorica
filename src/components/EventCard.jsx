const windowFrame = "https://res.cloudinary.com/dpne5nqis/image/upload/v1780438510/window_qp2tob.webp";
const artwork = "https://res.cloudinary.com/dpne5nqis/image/upload/v1780438510/event-section_yg4alo.webp";

function EventCard({ name, subtitle }) {
  return (
    <div className="flex flex-col items-center w-[280px] md:w-[340px] hover:scale-[1.02] transition-all duration-300">
      <div className="relative w-full aspect-[2/3]">
        {/* Artwork behind */}
        <img src={artwork} alt={name} className="absolute inset-0 w-full h-full object-cover" />
        {/* Window frame on top */}
        <img src={windowFrame} alt="frame" className="absolute inset-0 z-10 w-full h-full object-contain pointer-events-none" />
        {/* Event name inside the arch */}
        <div className="absolute inset-0 z-20 flex items-center justify-center px-6">
          <h3 className="font-gothic text-3xl text-black text-center leading-tight drop-shadow-sm">
            {name}
          </h3>
        </div>
      </div>
      {/* Subtitle below card */}
      <p className="mt-3 text-base italic text-black/80 text-center">{subtitle}</p>
    </div>
  )
}

export default EventCard
