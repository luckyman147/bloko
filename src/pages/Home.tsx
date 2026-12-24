import { StageView } from '../components/StageView'
import { fl, funnelScene } from '../content/scenes'
import { getLessons, getScene, getTracks } from '../i18n/content'
import { t, useLang, p } from '../i18n/lang'
import { I } from '../icons'
import { useProgress } from '../store'
import type { StageState } from '../types'

const heroState: StageState = {
  show: ['visit', 'engaged', 'signup', 'buy'],
  hl: 'signup',
  counts: true,
  unit: 10,
  flows: [fl(['l1', 'l2', 'l3'], 6, 'visit', [0.4, 0.25, 0.3])],
}

/** Poster look for each topic: two colours and a pattern. */
const POSTER: Record<string, { a: string; b: string; pat: string; ink: string }> = {
  fundamentals: { a: '#56b8ff', b: '#ffffff', pat: 'stripes', ink: '#0b0b0f' },
  selling: { a: '#ffe27a', b: '#0b0b0f', pat: 'dots', ink: '#0b0b0f' },
  online: { a: '#b6ff3b', b: '#ffffff', pat: 'checker', ink: '#0b0b0f' },
  persuasion: { a: '#ff9bc8', b: '#0b0b0f', pat: 'zig', ink: '#0b0b0f' },
  promotion: { a: '#ffa24d', b: '#ffffff', pat: 'stripes', ink: '#0b0b0f' },
  script: { a: '#b99cff', b: '#ffffff', pat: 'checker', ink: '#0b0b0f' },
  production: { a: '#4fe0cf', b: '#0b0b0f', pat: 'dots', ink: '#0b0b0f' },
  big: { a: '#ff6b6b', b: '#0b0b0f', pat: 'zig', ink: '#0b0b0f' },
}

export function HomePage() {
  useLang()
  const lessons = getLessons()
  const tracks = getTracks()
  const progress = useProgress()
  const stepsOf = (slug: string) => lessons.find((l) => l.slug === slug)?.steps.length ?? 99
  const isDone = (slug: string) => (progress.max[slug] ?? 0) >= stepsOf(slug)
  const order = tracks.flatMap((x) => x.lessons.filter((l) => l.slug).map((l) => l.slug as string))
  // continue where you stopped; once that lesson is finished, move on to the next unfinished one
  let resume = progress.last || `${lessons[0].slug}/1`
  const lastSlug = resume.split('/')[0]
  if (progress.last && isDone(lastSlug)) {
    const after = order.slice(order.indexOf(lastSlug) + 1).find((s) => !isDone(s)) ?? order.find((s) => !isDone(s))
    if (after) resume = `${after}/${Math.max(1, Math.min(progress.max[after] ?? 1, stepsOf(after)))}`
  }
  const [slug] = resume.split('/')
  const cur = lessons.find((l) => l.slug === slug) ?? lessons[0]
  const curTrack = tracks.find((x) => x.id === cur.track)!
  const curNo = curTrack.lessons.findIndex((l) => l.slug === cur.slug) + 1
  document.title = t('doc.home')
  return (
    <div className="page">
      <section className="hero">
        <i className="deco d1" aria-hidden />
        <i className="deco d2" aria-hidden />
        <i className="deco d3" aria-hidden />
        <i className="deco d4" aria-hidden />
        <div className="hero-copy">
          <h1>
            <span className="w w1">{t('home.h1.1')}</span> <span className="w w2">{t('home.h1.2')}</span> <span className="w w3">{t('home.h1.3')}</span>
          </h1>
          <p className="lead">{t('home.lead')}</p>
          <div className="cta-row">
            <a className="btn primary big" href={p(`/${resume}`)}>
              {t('home.cta', { verb: progress.last ? t('home.continue') : t('home.start'), n: curNo, title: cur.title })} <I name="ArrowRight" size={20} className="flip" />
            </a>
            <a className="btn big" href={p("/practice")}>
              {t('home.try')}
            </a>
          </div>
        </div>
        <figure className="hero-demo">
          <span className="sticker s-new" aria-hidden>
            {t('home.new')}
          </span>
          <span className="sticker s-free" aria-hidden>
            {t('home.free1')}
            <br />
            {t('home.free2')}
          </span>
          <div className="tv">
            <span className="live">{t('home.live')}</span>
            <StageView scene={getScene(funnelScene)} state={heroState} />
          </div>
          <figcaption>{t('home.caption')}</figcaption>
        </figure>
      </section>

      <h2 className="section-h">
        <span>{t('home.pick')}</span>
      </h2>
      <div className="posters">
        {tracks.map((tk, idx) => {
          const built = tk.lessons.map((l, i) => ({ ...l, no: i + 1 })).filter((l) => l.slug)
          const pst = POSTER[tk.id]
          return (
            <section
              key={tk.id}
              className={`poster pat-${pst.pat}`}
              style={{ ['--a' as string]: pst.a, ['--b' as string]: pst.b, ['--ink' as string]: pst.ink, ['--tilt' as string]: `${idx % 2 ? 1 : -1}deg` }}
            >
              <span className="code">{tk.code}</span>
              <h3>{tk.name}</h3>
              <p>{tk.blurb}</p>
              <div className="plate">
                <b>
                  {t('home.ready', { n: built.length, total: tk.lessons.length })}
                </b>
                <span className="pbar" style={{ ['--p' as string]: built.filter((l) => isDone(l.slug as string)).length / Math.max(1, tk.lessons.length) }}>
                  <i />
                </span>
                <span className="ptxt">{t('home.done', { n: built.filter((l) => isDone(l.slug as string)).length, total: tk.lessons.length })}</span>
                {built.length ? (
                  built.map((l) => (
                    <a key={l.slug} className="open" href={p(`/${l.slug}/1`)}>
                      <I name="Play" size={14} className="fill" /> {l.title}
                    </a>
                  ))
                ) : (
                  <span className="open off">{t('home.soon')}</span>
                )}
              </div>
            </section>
          )
        })}
      </div>

      <h2 className="section-h">
        <span>{t('home.ways')}</span>
      </h2>
      <div className="ways">
        {[
          { cls: 'w-a', icon: 'BookOpen', name: t('nav.lessons'), text: t('way.lessons.text'), href: p(`/${lessons[0].slug}/1`) },
          { cls: 'w-b', icon: 'ClipboardCheck', name: t('nav.practice'), text: t('way.practice.text'), href: p('/practice') },
          { cls: 'w-c', icon: 'Library', name: t('nav.blueprints'), text: t('way.blueprints.text'), href: p('/blueprints') },
          { cls: 'w-d', icon: 'NotebookText', name: t('nav.cheatsheets'), text: t('way.cheatsheets.text'), href: p('/cheatsheets') },
        ].map((m) => (
          <a key={m.name} className={`way ${m.cls}`} href={m.href}>
            <span className="badge-ico">
              <I name={m.icon} size={26} />
            </span>
            <b>{m.name}</b>
            <span>{m.text}</span>
          </a>
        ))}
      </div>
    </div>
  )
}

export function CheatsheetsPage() {
  useLang()
  const lessons = getLessons()
  const tracks = getTracks()
  document.title = t('nav.cheatsheets') + ' · Bloko'
  return (
    <div className="page">
      <h1>{t('cheat.title')}</h1>
      <p className="lead">{t('cheat.lead')}</p>
      {tracks.map((tk) => {
        const ls = lessons.filter((l) => l.track === tk.id)
        if (!ls.length) return null
        return (
          <section key={tk.id} className="group">
            <h2 className="band">{tk.name}</h2>
            <div className="sheets">
              {ls.map((l) => {
                const no = tk.lessons.findIndex((x) => x.slug === l.slug) + 1
                return (
                  <div key={l.slug} className="sheet">
                    <h3>{t('cheat.lesson', { n: no, title: l.title })}</h3>
                    <ul className="cheat">
                      {l.cheat.map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                    <a className="lec-link" href={p(`/${l.slug}/1`)}>
                      {t('cheat.again')}
                    </a>
                  </div>
                )
              })}
            </div>
          </section>
        )
      })}
    </div>
  )
}
