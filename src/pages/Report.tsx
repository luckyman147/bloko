import { getExercises, getLessons, getTracks } from '../i18n/content'
import { t, useLang } from '../i18n/lang'
import { I } from '../icons'
import { useProgress } from '../store'

function grade(score: number, read: number, stars: number): { letter: string; comment: string } {
  const letter = score >= 90 ? 'A' : score >= 75 ? 'B' : score >= 60 ? 'C' : score >= 35 ? 'D' : 'E'
  // finished lessons but no gold star yet: say so, instead of "just begun"
  if (read > 0 && stars === 0 && letter === 'E') return { letter, comment: t('rep.g.practice') }
  return { letter, comment: t('rep.g.' + letter) }
}

export function ReportPage() {
  useLang()
  const lessons = getLessons()
  const exercises = getExercises()
  const tracks = getTracks()
  const progress = useProgress()
  document.title = t('nav.progress') + ' · Bloko'
  let totalStars = 0
  let totalRead = 0
  const rows = tracks.map((t) => {
    const mine = lessons.filter((l) => l.track === t.id)
    const read = mine.filter((l) => (progress.max[l.slug] ?? 0) >= l.steps.length).length
    const slugs = new Set(mine.map((l) => l.slug))
    const ws = exercises.filter((e) => slugs.has(e.lesson))
    const stars = ws.filter((e) => progress.practice[e.id] === 'best').length
    totalStars += stars
    totalRead += read
    if (!mine.length) return { t, taught: false as const }
    const score = (read / mine.length) * 50 + (ws.length ? (stars / ws.length) * 50 : 50 * (read / mine.length))
    const started = read > 0 || stars > 0 || mine.some((l) => (progress.max[l.slug] ?? 0) > 0)
    return { t, taught: true as const, mine, read, ws, stars, g: started ? grade(score, read, stars) : null }
  })
  return (
    <div className="page">
      <section className="report">
                <h1 className="lesson-title">{t('rep.title')}</h1>
        <p className="facts">{t('rep.summary', { lessons: totalRead, stars: totalStars })}</p>
        <table className="grades">
          <thead>
            <tr>
              <th scope="col">{t('rep.col.topic')}</th>
              <th scope="col">{t('rep.col.lessons')}</th>
              <th scope="col">{t('rep.col.stars')}</th>
              <th scope="col">{t('rep.col.level')}</th>
              <th scope="col">{t('rep.col.note')}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.t.id}>
                <th scope="row">
                  {r.t.name}
                  <small>{r.t.code}</small>
                </th>
                {r.taught ? (
                  <>
                    <td data-label={t('rep.col.lessons')}>
                      {t('rep.of', { a: r.read, b: r.mine.length })}
                    </td>
                    <td className="starcell" data-label={t('rep.col.stars')}>
                      {r.ws.length
                        ? r.ws.map((e) => (
                            <I key={e.id} name="Star" size={20} className={progress.practice[e.id] === 'best' ? 'fill gold' : 'empty'} />
                          ))
                        : '—'}
                    </td>
                    <td data-label={t('rep.col.level')}>{r.g ? <span className="grade">{r.g.letter}</span> : <span className="muted">—</span>}</td>
                    <td className="comment" data-label={t('rep.col.note')}>{r.g ? r.g.comment : t('rep.notstarted')}</td>
                  </>
                ) : (
                  <>
                    <td data-label={t('rep.col.lessons')}>0</td>
                    <td data-label={t('rep.col.stars')}>—</td>
                    <td data-label={t('rep.col.level')}>
                      <span className="muted">—</span>
                    </td>
                    <td className="comment muted" data-label={t('rep.col.note')}>{t('rep.coming')}</td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
              </section>
    </div>
  )
}
