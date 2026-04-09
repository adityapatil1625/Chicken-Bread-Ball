import { useEffect } from 'react'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import Features from './components/Features'
import Menu from './components/Menu'
import Locations from './components/Locations'
import OrderCTA from './components/OrderCTA'
import Nutrition from './components/Nutrition'
import Loyalty from './components/Loyalty'
import TargetAudience from './components/TargetAudience'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import './index.css'

function App() {
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('section[id], footer'))

    if (!sections.length) {
      return undefined
    }

    sections.forEach((section, index) => {
      section.classList.add('reveal-section')
      section.classList.add(index % 2 === 0 ? 'reveal-up' : 'reveal-side')
      section.classList.add(index % 2 === 0 ? 'section-tone-a' : 'section-tone-b')

      const candidates = Array.from(
        section.querySelectorAll(
          '[data-reveal], .section-header, .grid > div, .glass, .glass-dark, .card-hover, h1, h2, h3, .container-custom > div'
        )
      )

      const uniqueTargets = Array.from(new Set(candidates)).filter((node) => node !== section)

      uniqueTargets.forEach((target, childIndex) => {
        target.classList.add('reveal-child')
        target.style.setProperty('--reveal-delay', `${Math.min(childIndex * 85, 620)}ms`)
      })
    })

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion) {
      sections.forEach((section) => section.classList.add('is-visible'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
          } else {
            entry.target.classList.remove('is-visible')
          }
        })
      },
      {
        threshold: 0.2,
        rootMargin: '0px 0px -12% 0px',
      }
    )

    sections.forEach((section, index) => {
      if (index === 0) {
        section.classList.add('is-visible')
      }

      observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <div className="relative isolate bg-dark-bg text-white overflow-hidden">
      <div className="page-atmosphere" aria-hidden="true">
        <div className="atmo-blob atmo-blob-a" />
        <div className="atmo-blob atmo-blob-b" />
        <div className="atmo-blob atmo-blob-c" />
        <div className="atmo-grid" />
      </div>

      <div className="relative z-10">
        <Navigation />
        <Hero />
        <Features />
        <Menu />
        <Locations />
        <OrderCTA />
        <Nutrition />
        <Loyalty />
        <TargetAudience />
        <FAQ />
        <Footer />
      </div>
    </div>
  )
}

export default App
