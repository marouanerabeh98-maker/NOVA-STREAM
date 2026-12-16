import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Abonnements from './pages/Abonnements'
import FilmsSeries from './pages/FilmsSeries'
import ChainesSports from './pages/ChainesSports'
import Compatibilite from './pages/Compatibilite'
import Faq from './pages/Faq'
import Contact from './pages/Contact'
import { BRAND, ROUTES } from './config'

const pages: Record<string, () => React.JSX.Element> = {
  '/': Home,
  '/abonnements': Abonnements,
  '/films-series': FilmsSeries,
  '/chaines-sports': ChainesSports,
  '/compatibilite': Compatibilite,
  '/faq': Faq,
  '/contact': Contact,
}

function currentPath() {
  const hash = window.location.hash.replace(/^#/, '')
  return hash in pages ? hash : '/'
}

export default function App() {
  const [path, setPath] = useState(currentPath)

  useEffect(() => {
    const onChange = () => {
      setPath(currentPath())
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  useEffect(() => {
    const label = ROUTES.find((r) => r.path === path)?.label
    document.title = path === '/' ? `${BRAND.name} — ${BRAND.tagline}` : `${label} · ${BRAND.name}`
  }, [path])

  const Page = pages[path]

  return (
    <>
      <Navbar current={path} />
      <main>
        <Page />
      </main>
      <Footer />
    </>
  )
}
