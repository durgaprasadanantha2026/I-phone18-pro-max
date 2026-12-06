import { useEffect, useState } from 'react'
import { Buy } from './sections/Buy'
import { CameraCompare } from './sections/CameraCompare'
import { Colors } from './sections/Colors'
import { Compare } from './sections/Compare'
import { ContentPage } from './sections/ContentPage'
import { Features } from './sections/Features'
import { Footer } from './sections/Footer'
import { Hero } from './sections/Hero'
import { Nav } from './sections/Nav'
import { Chatbot } from './components/Chatbot'
import { ShotOn } from './sections/ShotOn'
import { Specs } from './sections/Specs'
import { Spin } from './sections/Spin'
import { Verdict } from './sections/Verdict'

function parseRoute(): string {
  const hash = window.location.hash.replace(/^#/, '').trim().toLowerCase()
  if (!hash || hash === 'home' || hash === '/') return ''
  // support "#reviews/phones" → "phones"
  const parts = hash.split('/')
  return parts[parts.length - 1]
}

// The page is a stack of independent sections; copy for each lives in
// src/content.ts.
export function App() {
  const [route, setRoute] = useState<string>(parseRoute)

  useEffect(() => {
    const onHash = () => setRoute(parseRoute())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  return (
    <>
      <Nav />
      <main>
        {route ? (
          <ContentPage slug={route} />
        ) : (
          <>
            <Hero />
            <Spin />
            <Colors />
            <Features />
            <ShotOn />
            <CameraCompare />
            <Compare />
            <Specs />
            <Verdict />
            <Buy />
          </>
        )}
      </main>
      <Footer />
      <Chatbot />
    </>
  )
}