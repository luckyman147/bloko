import { useEffect, useState } from 'react'
import { Rich } from '../components/Rich'
import { StageView } from '../components/StageView'
import { getExercise, getExercises } from '../i18n/content'
import { t, useLang, p } from '../i18n/lang'
import { I } from '../icons'
import { savePractice, useProgress } from '../store'

export function PracticeHub() {
  useLang()
  const exercises = getExercises()
  const progress = useProgress()
  const groups = [...new Set(exercises.map((e) => e.group))]
  const done = exercises.filter((e) => progress.practice[e.id]).length
  document.title = t('practice.title') + ' · Bloko'
  return (
    <div className="page">
      <h1>{t('practice.title')}</h1>
      <p className="lead">
        {t('practice.lead')} {t('practice.done', { done, total: exercises.length })}
      </p>
      <div className="callsheet">
        <div className="cs-head">
          <span>{t('practice.col.round')}</span>
          <span>{t('practice.col.lesson')}</span>
          <span>{t('practice.col.time')}</span>
          <span>{t('practice.col.status')}</span>
        </div>
        {groups.map((g) => (
          <section key={g}>
            <h2 className="band">{t('group.' + g)}</h2>
            {exercises
              .filter((e) => e.group === g)
              .map((e) => (
                <a key={e.id} className="cs-row" href={p(`/practice/${e.id}`)}>
                  <span className="cs-main">
                    <b>{e.title}</b>
                    <span>{e.teaser}</span>
                  </span>
                  <span>{e.lessonTitle}</span>
                  <span>{t('practice.min', { n: e.minutes })}</span>
                  <span className={progress.practice[e.id] === 'best' ? 'cs-done' : ''}>
                    {progress.practice[e.id] === 'best' ? <I name="Star" size={16} className="fill" /> : null}
                    {progress.practice[e.id] === 'best' ? t('practice.won') : progress.practice[e.id] ? t('practice.tried') : t('practice.open')}
                  </span>
                </a>
              ))}
          </section>
        ))}
      </div>
    </div>
  )
}

export function PracticePage({ id }: { id: string }) {
  useLang()
  const exercises = getExercises()
  const ex = getExercise(id)
  const [pick, setPick] = useState<number | null>(null)
  useEffect(() => setPick(null), [id])
  useEffect(() => {
    if (pick !== null)
      document.querySelector('.result')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }, [pick])
  if (!ex)
    return (
      <div className="page narrow">
        <h1>{t('practice.notfound')}</h1>
        <a href={p("/practice")}>{t('practice.backto')}</a>
      </div>
    )
  const opt = pick === null ? null : ex.options[pick]
  const state = opt ? opt.state : ex.start.state
  const metrics = opt ? opt.metrics : ex.start.metrics
  const idx = exercises.findIndex((e) => e.id === id)
  const next = exercises[(idx + 1) % exercises.length]
  document.title = `${ex.title} · ${t('practice.title')} · Bloko`

  const choose = (i: number) => {
    setPick(i)
    savePractice(ex.id, ex.options[i].verdict)
  }

  return (
    <div className="page">
      <div className="crumb">
        <a href={p("/practice")}>{t('practice.title')}</a> <span>/</span> {t('group.' + ex.group)}
      </div>
      <div className="row-between">
        <h1>{ex.title}</h1>
        <div className="pills">
          <span className="pill">{ex.lessonTitle}</span>
          <span className="pill">{t('level.' + ex.level)}</span>
          <span className="pill">{t('practice.min', { n: ex.minutes })}</span>
        </div>
      </div>
      <div className="metrics">
        {Object.entries(ex.metricLabels).map(([k, label]) => (
          <div className="metric" key={k}>
            <div className="m-label">{label}</div>
            <div className="m-value" key={metrics[k] ?? '—'}>
              {metrics[k] ?? '—'}
            </div>
          </div>
        ))}
      </div>
      <div className="lesson-grid">
        <div className="left">
          <StageView scene={ex.scene} state={state} />
        </div>
        <aside className="right">
          <section className="panel step-card">
            <div className="ws-head">
              <span className="score">{t('practice.score', { s: pick === null ? '' : opt?.verdict === 'best' ? '1' : '0' })}</span>
            </div>
            <div className="step-top">
              <span className="step-n">{t('practice.challenge')}</span>
            </div>
            <div className="prose">
              <Rich text={ex.situation} />
            </div>
            <h3 className="q">{ex.question}</h3>
            <div className="options" role="radiogroup">
              {ex.options.map((o, i) => (
                <button
                  key={i}
                  role="radio"
                  aria-checked={pick === i}
                  className={`option ${pick === i ? 'sel ' + o.verdict : ''}`}
                  onClick={() => choose(i)}
                >
                  <span className="letter">{'ABCD'[i]}</span>
                  {o.text}
                </button>
              ))}
            </div>
            {opt && (
              <div className={`result ${opt.verdict}`}>
                {opt.verdict === 'best' && (
                  <span className="sticker" aria-hidden>
                    <I name="Star" size={40} className="fill" />
                  </span>
                )}
                <b>
                  {t('practice.' + opt.verdict)}
                </b>
                <p>{opt.result}</p>
                <p className="take">
                  <b>{t('practice.remember')}</b> {ex.takeaway}
                </p>
                <a href={p(`/${ex.lesson}/1`)}>{t('practice.backlesson')}</a>
              </div>
            )}
            {pick === null && <p className="muted small">{t('practice.hint')}</p>}
          </section>
          <div className="nav-btns">
            <button className="btn" disabled={pick === null} onClick={() => setPick(null)}>
              <I name="Undo2" size={16} /> {t('practice.undo')}
            </button>
            <a className="btn primary" href={p(`/practice/${next.id}`)}>
              {t('practice.next')} <I name="ArrowRight" size={16} className="flip" />
            </a>
          </div>
        </aside>
      </div>
    </div>
  )
}
