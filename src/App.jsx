import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Stats from './components/Stats'
import News from './components/News'
import Activities from './components/Activities'
import Gallery from './components/Gallery'
import SchoolCalendar from './components/SchoolCalendar'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <About />
        <Stats />
        <News />
        <Activities />
        <Gallery />
        <SchoolCalendar />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
