import Header from './components/Header'
import Hero from './components/Hero'
import Features from './components/Features'
import Cases from './components/Cases'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App(){
  return (
    <div className='min-h-screen bg-white text-dark'>
      <Header />
      <main className='container pt-4 pb-12'>
        <Hero />
        <Features />
        <Cases />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
