import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Hero from './sections/Hero.jsx'
import About from './sections/About.jsx'
import Edition from './sections/Edition.jsx'
import Countdown from './sections/Countdown.jsx'
import Events from './sections/Events.jsx'
import Collaborations from './sections/Collaborations.jsx'
import Map from './sections/Map.jsx'

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Edition />
        <Countdown />
        <Events />
        <Collaborations />
        <Map />
      </main>
      <Footer />
    </div>
  )
}

export default App
