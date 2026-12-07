import Header  from './components/Header/Header.jsx';
import Hero from './components/Hero/Hero.jsx';
import Materials from './components/Materials/Materilas.jsx';
import Process from './components/Process/Process.jsx';
import About from './components/About/About.jsx';
import Gallery from './components/Gallery/Gallery.jsx';
import Contact from './components/Contact/Contact.jsx';
import Footer from './components/Footer/Footer.jsx';




export default function  App() {
   return (
      <>
      <Header />
      <main>
         <Hero/>
         <Materials / >
         <Process />
         <About />
         <Gallery />
         <Contact />
      </main>
      <Footer />
      </>
   )
}
