// Full-screen hero with a Kolkata watercolor illustration background and the "Rhetorica" title
function Hero() {
  return (
    <section
      id="hero"
      className="relative w-full h-screen flex flex-col items-center justify-start overflow-hidden"
      aria-label="Hero"
    >
      {/* Background watercolor illustration of Kolkata streets */}
      <img
        src="https://res.cloudinary.com/dpne5nqis/image/upload/v1780432382/bg-image_vzjndo.png"
        alt="Watercolor illustration of a Kolkata street with a yellow tram"
        className="absolute inset-0 w-full h-full object-cover object-bottom"
      />

      {/* Light overlay so text is readable */}
      <div className="absolute inset-0 bg-amber-50/10" />

      {/* Rhetorica title */}
      <div className="relative z-10 w-full text-center px-4 mt-20 animate-[fade-in-up_1s_ease-out_forwards]">
        <h1
          className="font-gothic text-8xl md:text-9xl text-black"
        >
          Rhetorica
        </h1>
      </div>
    </section>
  )
}

export default Hero
