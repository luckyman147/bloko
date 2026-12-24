import { useEffect, useMemo } from 'react'
import { Rich } from '../components/Rich'
import { StageView } from '../components/StageView'
import { getLesson, trackOf } from '../i18n/content'
import { t, useLang, p } from '../i18n/lang'
import { I } from '../icons'
import { go, useProgress, visit } from '../store'

export function LessonPage({ slug, step: stepParam }: { slug: string; step: number }) {
  useLang()
  const lesson = getLesson(slug)
  const progress = useProgress()
  const total = lesson?.steps.length ?? 0
  const step = Math.min(Math.max(1, stepParam || 1), Math.max(1, total))

  useEffect(() => {
    if (lesson) visit(lesson.slug, step)
  }, [lesson, step])

  useEffect(() => {
    if (!lesson) return
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement
      if (el.closest('input,textarea,[role=dialog]') || e.metaKey || e.ctrlKey || e.altKey) return
      if (e.key === 'ArrowRight' && step < total) go(`${lesson.slug}/${step + 1}`)
      else if (e.key === 'ArrowLeft' && step > 1) go(`${lesson.slug}/${step - 1}`)
      else if (e.key.toLowerCase() === 'r') document.querySelector<HTMLButtonElement>('[aria-label=Replay]')?.click()
      else if (e.key === ' ' && el.tagName !== 'BUTTON' && el.tagName !== 'A') {
        e.preventDefault()
        document.querySelector<HTMLButtonElement>('.ctl .icon-btn:last-child')?.click()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lesson, step, total])

  const metrics = useMemo(() => {
    const m: Record<string, string> = {}
    lesson?.steps.slice(0, step).forEach((s) => Object.assign(m, s.metrics))
    return m
  }, [lesson, step])

  if (!lesson)
    return (
      <div className="page narrow">
        <h1>{t('lesson.notfound')}</h1>
        <a href={p("/")}>{t('lesson.backtopics')}</a>
      </div>
    )

  const s = lesson.steps[step - 1]
  const track = trackOf(lesson.track)
  const lecNo = track.lessons.findIndex((l) => l.slug === lesson.slug) + 1
  const max = Math.max(progress.max[lesson.slug] ?? 0, step)
  const next = lesson.steps[step]
  document.title = `${lesson.title} · Bloko`
  const kind = t('tag.' + s.tag.toLowerCase().replace(/[^a-z]/g, ''))
  const learned = lesson.learn.filter((l) => max >= l.step).length
  const frac = total > 1 ? (step - 1) / (total - 1) : 1

  return (
    <div className="page lecture" style={{ ['--track' as string]: track.color }}>
      <div className="crumb">
        <a href={p("/")}>{t('lesson.home')}</a>
        <span aria-hidden>/</span>
        <span>{track.name}</span>
      </div>

      <div className="lec-grid">
        <nav className="toc" aria-label={t('lesson.pagesAria')}>
          <h2>{t('lesson.pages')}</h2>
          <ol>
            {lesson.steps.map((st, i) => (
              <li key={i}>
                <a
                  href={p(`/${lesson.slug}/${i + 1}`)}
                  className={i + 1 === step ? 'cur' : i + 1 <= max ? 'seen' : ''}
                  aria-current={i + 1 === step ? 'step' : undefined}
                >
                  <span className="n">{i + 1}</span>
                  {st.title}
                </a>
              </li>
            ))}
          </ol>
          <h2>
            {t('lesson.learn')} <span className="count">{learned}/{lesson.learn.length}</span>
          </h2>
          <ul className="objectives">
            {lesson.learn.map((l) => (
              <li key={l.text} className={max >= l.step ? 'on' : ''}>
                <span className="check" aria-hidden>
                  {max >= l.step && <I name="Check" size={14} />}
                </span>
                {l.text}
              </li>
            ))}
          </ul>
        </nav>

        <article className="notes" aria-live="polite">
          <header className="l-banner">
            <span className="topic">
              {t('lesson.topic', { track: track.name, n: lecNo })}
            </span>
            <h1 className="lesson-title">{lesson.title}</h1>
            <p className="abstract">{lesson.hook}</p>
            <div
              className="meter"
              role="progressbar"
              aria-label={t('lesson.progressAria')}
              aria-valuemin={1}
              aria-valuemax={total}
              aria-valuenow={step}
              style={{ ['--f' as string]: frac }}
            >
              <span className="fill" />
              <span className="cap">
                {t('lesson.progress', { a: step, b: total, m: lesson.minutes })}
              </span>
            </div>
          </header>

          <section className="step">
            <h2 className="sec-title">
              <span className="sec-no">{step}</span>
              <span>{s.title}</span>
            </h2>
            <span className="kind">{kind}</span>

            <figure className="figure">
              <div className="tv">
                <span className="live">{t('home.live')}</span>
                <StageView scene={lesson.scene} state={s.state} />
              </div>
              <figcaption>{t('lesson.replayHint')}</figcaption>
            </figure>

            <table className="data">
              <caption>{t('lesson.scoreboard')}</caption>
              <thead>
                <tr>
                  {lesson.metrics.map((m) => (
                    <th key={m.id} scope="col">
                      {m.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  {lesson.metrics.map((m) => (
                    <td key={m.id}>
                      <span className="val" key={metrics[m.id] ?? '—'}>
                        {metrics[m.id] ?? '—'}
                      </span>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>

            <div className="prose">
              <Rich text={s.body} />
            </div>

            {s.example && (
              <section className="env">
                <h3>{s.example.label}</h3>
                <Rich text={s.example.text} />
              </section>
            )}

            {s.more && (
              <details className="more" open>
                <summary>{t('lesson.deeper')}</summary>
                <Rich text={s.more} />
              </details>
            )}

            {s.note && (
              <aside className="remark">
                <h3>{s.note.label}</h3>
                <Rich text={s.note.text} />
              </aside>
            )}
          </section>

          <div className="pager">
            {step > 1 ? (
              <button className="btn" onClick={() => go(`${lesson.slug}/${step - 1}`)}>
                <I name="ArrowLeft" size={18} className="flip" /> {t('lesson.back')}
              </button>
            ) : (
              <span />
            )}
            {next ? (
              <button className="btn primary" onClick={() => go(`${lesson.slug}/${step + 1}`)}>
                {t('lesson.next', { title: next.title })} <I name="ArrowRight" size={18} className="flip" />
              </button>
            ) : (
              <button className="btn primary" onClick={() => go('practice')}>
                {t('lesson.practise')} <I name="ArrowRight" size={18} className="flip" />
              </button>
            )}
          </div>
          <p className="hints">
            {t('lesson.keys')} <kbd>←</kbd> <kbd>→</kbd> {t('lesson.keys.change')}, <kbd>R</kbd> {t('lesson.keys.replay')}, <kbd>Space</kbd> {t('lesson.keys.pause')}
          </p>
        </article>
      </div>
    </div>
  )
}
