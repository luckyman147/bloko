import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Drawer, Palette, TopBar } from './components/Chrome'
import { BlueprintHub, BlueprintPage } from './pages/Blueprints'
import { CheatsheetsPage, HomePage } from './pages/Home'
import { LessonPage } from './pages/Lesson'
import { PracticeHub, PracticePage } from './pages/Practice'
import { ReportPage } from './pages/Report'
import { initLang, t, useLang } from './i18n/lang'
import { updateSeo } from './seo'
import { interceptLinks, upgradeHashLink, useRoute } from './store'
import './styles.css'

upgradeHashLink()
interceptLinks()
initLang()

function App() {
  useLang()
  const route = useRoute()
  const [menu, setMenu] = useState(false)
  const [search, setSearch] = useState(false)

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearch((s) => !s)
      }
    }
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [])

  const [a, b, c] = route
  let page
  if (!a) page = <HomePage />
  else if (a === 'practice') page = b ? <PracticePage id={b} /> : <PracticeHub />
  else if (a === 'blueprints') page = b ? <BlueprintPage id={b} stage={Number(c) || 1} /> : <BlueprintHub />
  else if (a === 'cheatsheets') page = <CheatsheetsPage />
  else if (a === 'report') page = <ReportPage />
  else page = <LessonPage slug={a} step={Number(b) || 1} />

  const lang = useLang()
  useEffect(() => {
    const id = setTimeout(() => updateSeo(route), 0)
    return () => clearTimeout(id)
  }, [route.join('/'), lang])

  return (
    <>
      <TopBar route={route} onMenu={() => setMenu(true)} onSearch={() => setSearch(true)} />
      <Drawer open={menu} onClose={() => setMenu(false)} current={a ?? ''} />
      <Palette open={search} onClose={() => setSearch(false)} />
      <main>{page}</main>
      <footer className="foot">{t('foot')}</footer>
    </>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
