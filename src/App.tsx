import { useCallback, useEffect, useState } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Gallery from './components/Gallery'
import AllWorks from './components/AllWorks'
import Background from './components/Background'
import Contact from './components/Contact'
import Viewer, { type ViewerState } from './components/Viewer'
import Loader from './components/Loader'
import Cursor from './components/Cursor'
import { projects } from './data/projects'

const fromHash = (): ViewerState | null => {
  const p = projects.findIndex(x => '#' + x.id === location.hash)
  return p >= 0 ? { p, i: 0 } : null
}

export default function App() {
  const [loaded, setLoaded]   = useState(false)
  const [v, setV]             = useState<ViewerState | null>(fromHash)

  const change = useCallback((s: ViewerState) => {
    setV(s); history.replaceState(null, '', '#' + projects[s.p].id)
  }, [])
  const close = useCallback(() => {
    setV(null); history.replaceState(null, '', location.pathname)
  }, [])
  const open = useCallback((p: number, i: number) => change({ p, i }), [change])

  useEffect(() => {
    const h = () => { const s = fromHash(); if (s) setV(s) }
    addEventListener('hashchange', h)
    return () => removeEventListener('hashchange', h)
  }, [])

  return (
    <>
      {/* Custom cursor */}
      <Cursor />

      {/* Loading screen */}
      {!loaded && <Loader onDone={() => setLoaded(true)} />}

      {/* Main content */}
      <Nav />
      <main style={{ opacity: loaded ? 1 : 0, transition: 'opacity 0.4s 0.1s' }}>
        <Hero />
        <About />
        <Gallery onOpen={open} />
        <AllWorks onOpen={open} />
        <Background />
      </main>
      <Contact />

      {/* Project viewer */}
      <Viewer state={v} onChange={change} onClose={close} />
    </>
  )
}
