import EventCard from "../components/EventCard.jsx";
import LogoLoop from "../components/LogoLoop.jsx";
import { events } from "../data/events.js";

function Events() {
  return (
    <section id="events" className="bg-[#EFE0BE] py-10 pb-16 overflow-hidden">
      <h2 className="font-gothic text-5xl text-black text-center mb-12">Events</h2>

      <LogoLoop
        logos={events.map((e) => ({
          node: <EventCard name={e.name} subtitle={e.subtitle} />,
          title: e.name,
        }))}
        speed={30}
        direction="left"
        logoHeight={420}
        gap={32}
        hoverSpeed={0}
        scaleOnHover
        fadeOut
        fadeOutColor="#EFE0BE"
        ariaLabel="Event cards loop"
      />
    </section>
  )
}

export default Events
