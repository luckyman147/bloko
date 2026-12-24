import { useEffect, useMemo, useRef, useState } from 'react'
import { I } from '../icons'
import { Logo } from './Logo'
import { getExercises, getLessons, getTracks } from '../i18n/content'
import { LANGS, getVer, t, useLang, p } from '../i18n/lang'
import { go, switchLang, useProgress, useTheme } from '../store'

const TICKER = [1, 2, 3, 4, 5, 6, 7].map((n) => 'tick.' + n)

export function TopBar({ route, onMenu, onSearch }: { route: string[]; onMenu: () => void; onSearch: () => void }) {
  const lang = useLang()
  const lessons = getLessons()
  const [theme, toggle] = useTheme()
  const progress = useProgress()
  const stars = Object.values(progress.practice).filter((v) => v === 'best').length
  const first = route[0] ?? ''
  const mode = first === 'practice' ? 'practice' : first === 'blueprints' ? 'blueprints' : first === 'cheatsheets' ? 'cheatsheets' : first === 'report' ? 'report' : first ? 'learn' : 'home'
  const learnHref = p(`/${lessons[0].slug}/1`)
  return (
    <>
    <div className="marquee" aria-hidden>
      <div className="track">
        {[0, 1].map((k) => (
          <span key={k}>
            {TICKER.map((k) => (
              <span key={k}>
                {t(k)} <i>★</i>
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
    <header className="top">
      <button className="icon-btn" aria-label={t('menu.open')} onClick={onMenu}>
        <I name="Menu" size={18} />
      </button>
      <a className="brand" href={p("/")}>
        <span className="mark" aria-hidden>
          <Logo size={38} />
        </span>
        Bloko
      </a>
      <nav className="modes">
        <a href={learnHref} className={mode === 'learn' ? 'on' : ''}>
          {t('nav.lessons')}
        </a>
        <a href={p("/practice")} className={mode === 'practice' ? 'on' : ''}>
          {t('nav.practice')}
        </a>
        <a href={p("/blueprints")} className={mode === 'blueprints' ? 'on' : ''}>
          {t('nav.blueprints')}
        </a>
        <a href={p("/cheatsheets")} className={mode === 'cheatsheets' ? 'on' : ''}>
          {t('nav.cheatsheets')}
        </a>
        <a href={p("/report")} className={mode === 'report' ? 'on' : ''}>
          {t('nav.progress')}
        </a>
      </nav>
      <span className="spacer" />
      <a className="starcount" href={p("/report")} aria-label={t('stars.aria', { n: stars })} title={t('stars.title')}>
        <I name="Star" size={18} className="fill" /> {stars}
      </a>
      <button className="search-btn" onClick={onSearch} aria-label={t('search.aria')}>
        <I name="Search" size={16} />
        <span className="s-text">{t('search.button')}</span>
        <kbd>Ctrl K</kbd>
      </button>
      <div className="lang" role="group" aria-label={t('lang.label')}>
        {LANGS.map((l) => (
          <button key={l.id} className={l.id === lang ? 'on' : ''} title={l.name} lang={l.id} onClick={() => void switchLang(l.id)}>
            {l.label}
          </button>
        ))}
      </div>
      <button className="icon-btn" aria-label={t('theme.toggle')} onClick={toggle}>
        <I name={theme === 'dark' ? 'Sun' : 'Moon'} size={18} />
      </button>
    </header>
    </>
  )
}

/** One icon and one colour per course, so each is easy to spot in the menu. */
const TRACK_MARK: Record<string, [string, string]> = {
  fundamentals: ['GraduationCap', '#56b8ff'],
  selling: ['Handshake', '#ffe27a'],
  online: ['Globe', '#b6ff3b'],
  persuasion: ['Sparkles', '#ff9bc8'],
  promotion: ['Megaphone', '#ffa24d'],
  script: ['FileText', '#b99cff'],
  production: ['Camera', '#4fe0cf'],
  big: ['Clapperboard', '#ff6b6b'],
}

export function Drawer({ open, onClose, current }: { open: boolean; onClose: () => void; current: string }) {
  const lang = useLang()
  const [theme, toggleTheme] = useTheme()
  const lessons = getLessons()
  const tracks = getTracks()
  const progress = useProgress()
  const done = lessons.filter((l) => (progress.max[l.slug] ?? 0) >= l.steps.length).length
  useEffect(() => {
    if (!open) return
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [open, onClose])
  return (
    <>
      <div className={`scrim ${open ? 'on' : ''}`} onClick={onClose} />
      <aside className={`drawer ${open ? 'open' : ''}`} aria-hidden={!open} aria-label={t('menu.aria')}>
        <div className="drawer-head">
          <b>{t('menu.title')}</b>
          <span className="muted">
            {t('menu.counts', { ready: lessons.length, planned: tracks.reduce((n, x) => n + x.lessons.filter((l) => !l.slug).length, 0) })}
          </span>
          <button className="icon-btn" aria-label={t('menu.close')} onClick={onClose}>
            <I name="X" size={18} />
          </button>
        </div>
        <div className="drawer-tools">
          <div className="lang" role="group" aria-label={t('lang.label')}>
            {LANGS.map((l) => (
              <button key={l.id} className={l.id === lang ? 'on' : ''} title={l.name} lang={l.id} onClick={() => void switchLang(l.id)}>
                {l.label}
              </button>
            ))}
          </div>
          <button className="icon-btn" aria-label={t('theme.toggle')} onClick={toggleTheme}>
            <I name={theme === 'dark' ? 'Sun' : 'Moon'} size={18} />
          </button>
        </div>
        <div className="drawer-body">
          <div className="drawer-modes">
            <a href={p("/practice")} onClick={onClose}><I name="ClipboardCheck" size={14} /> {t('nav.practice')}</a>
            <a href={p("/blueprints")} onClick={onClose}><I name="Library" size={14} /> {t('nav.blueprints')}</a>
            <a href={p("/cheatsheets")} onClick={onClose}><I name="NotebookText" size={14} /> {t('nav.cheatsheets')}</a>
          </div>
          {tracks.map((tk, ti) => (
            <details key={tk.id} open={tk.lessons.some((l) => l.slug === current) || ti === 0} style={{ ['--track' as string]: tk.color }}>
              <summary>
                <span className="trk-ico" style={{ ['--hue' as string]: (TRACK_MARK[tk.id] ?? ['Star', '#56b8ff'])[1] }}><I name={(TRACK_MARK[tk.id] ?? ['Star'])[0]} size={16} /></span> {tk.name}
                {(() => {
                  const n = tk.lessons.filter((l) => l.slug && (progress.max[l.slug] ?? 0) >= (lessons.find((x) => x.slug === l.slug)?.steps.length ?? 99)).length
                  return (
                    <span className={`count ${n === tk.lessons.length ? 'all' : ''}`} title={t('home.done', { n, total: tk.lessons.length })}>
                      {n}/{tk.lessons.length}
                    </span>
                  )
                })()}
              </summary>
              <ul>
                {tk.lessons.map((l) =>
                  l.slug ? (
                    <li key={l.title}>
                      <a
                        href={p(`/${l.slug}/1`)}
                        className={l.slug === current ? 'cur' : ''}
                        onClick={onClose}
                      >
                        {(progress.max[l.slug] ?? 0) >= (lessons.find((x) => x.slug === l.slug)?.steps.length ?? 99) && <I name="Check" size={14} />}
                        {l.title}
                      </a>
                    </li>
                  ) : (
                    <li key={l.title} className="soon">
                      {l.title} <em>{t('menu.soon')}</em>
                    </li>
                  ),
                )}
              </ul>
            </details>
          ))}
        </div>
        <div className="drawer-foot">
          {t('menu.progress', { done, total: lessons.length })}
        </div>
      </aside>
    </>
  )
}

interface Hit {
  kind: string
  title: string
  sub: string
  href: string
}
export function Palette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const lang = useLang()
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const input = useRef<HTMLInputElement>(null)
  const all = useMemo<Hit[]>(() => {
    const lessons = getLessons()
    const exercises = getExercises()
    const tracks = getTracks()
    const h: Hit[] = []
    for (const l of lessons) {
      h.push({ kind: 'lesson', title: l.title, sub: l.hook, href: `${l.slug}/1` })
      l.steps.forEach((s, i) => h.push({ kind: 'page', title: s.title, sub: l.title, href: `${l.slug}/${i + 1}` }))
      l.learn.forEach((c) => h.push({ kind: 'topic', title: c.text, sub: l.title, href: `${l.slug}/${c.step}` }))
    }
    for (const e of exercises) h.push({ kind: 'practice', title: e.title, sub: e.teaser, href: `practice/${e.id}` })
    for (const tk of tracks)
      for (const l of tk.lessons) if (!l.slug) h.push({ kind: 'planned', title: l.title, sub: tk.name + ' · ' + t('home.soon'), href: '' })
    return h
  }, [lang, getVer()])
  const hits = useMemo(() => {
    const s = q.trim().toLowerCase()
    const list = s ? all.filter((x) => (x.title + ' ' + x.sub).toLowerCase().includes(s)) : all.filter((x) => x.kind === 'lesson' || x.kind === 'practice')
    return list.slice(0, 40)
  }, [q, all])
  useEffect(() => {
    if (open) {
      setQ('')
      setSel(0)
      setTimeout(() => input.current?.focus(), 30)
    }
  }, [open])
  useEffect(() => setSel(0), [q])
  if (!open) return null
  const choose = (h?: Hit) => {
    if (!h || !h.href) return
    onClose()
    go(h.href)
  }
  return (
    <div className="scrim on" onClick={onClose}>
      <div
        className="palette"
        role="dialog"
        aria-modal="true"
        aria-label={t('search.aria')}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => {
          if (e.key === 'Escape') onClose()
          else if (e.key === 'ArrowDown') {
            e.preventDefault()
            setSel((s) => Math.min(hits.length - 1, s + 1))
          } else if (e.key === 'ArrowUp') {
            e.preventDefault()
            setSel((s) => Math.max(0, s - 1))
          } else if (e.key === 'Enter') choose(hits[sel])
        }}
      >
        <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('search.placeholder')} aria-label={t('search.aria')} />
        <ul>
          {hits.map((h, i) => (
            <li key={i} className={i === sel ? 'sel' : ''} onMouseEnter={() => setSel(i)} onClick={() => choose(h)}>
              <span className="k">{t('kind.' + h.kind)}</span>
              <span className="t">{h.title}</span>
              <span className="s">{h.sub}</span>
            </li>
          ))}
          {!hits.length && <li className="empty">{t('search.none')}</li>}
        </ul>
        <div className="p-foot">
          <span>{t('search.keys')}</span>
          <span>{t('search.count', { lessons: getLessons().length, steps: getLessons().reduce((n, l) => n + l.steps.length, 0) })}</span>
        </div>
      </div>
    </div>
  )
}
