import { StageView } from '../components/StageView'
import { getBlueprint, getBlueprints } from '../i18n/content'
import { t, useLang, p } from '../i18n/lang'
import { I } from '../icons'
import { go } from '../store'

export function BlueprintHub() {
  useLang()
  const blueprints = getBlueprints()
  document.title = t('bp.title') + ' · Bloko'
  return (
    <div className="page">
      <h1>{t('bp.title')}</h1>
      <p className="lead">{t('bp.lead')}</p>
      <div className="callsheet">
        {blueprints.map((b) => (
          <a key={b.id} className="cs-row bp-row" href={p(`/blueprints/${b.id}/1`)}>
            <span className="cs-main">
              <b>
                <I name={b.icon} size={18} /> {b.title}
              </b>
              <span>{b.desc}</span>
            </span>
            <span>{b.range}</span>
            <span>{t('bp.stages', { n: b.stages.length })}</span>
            <span>{b.tags.join(', ')}</span>
          </a>
        ))}
      </div>
    </div>
  )
}

export function BlueprintPage({ id, stage }: { id: string; stage: number }) {
  useLang()
  const bp = getBlueprint(id)
  if (!bp)
    return (
      <div className="page narrow">
        <h1>{t('bp.notfound')}</h1>
        <a href={p("/blueprints")}>{t('bp.back')}</a>
      </div>
    )
  const n = Math.min(Math.max(1, stage || 1), bp.stages.length)
  const s = bp.stages[n - 1]
  document.title = `${bp.title} · ${t('bp.title')} · Bloko`
  return (
    <div className="page">
      <div className="crumb">
        <a href={p("/blueprints")}>{t('bp.title')}</a>
      </div>
      <div className="row-between">
        <h1>
          {bp.title}
        </h1>
        <div className="pills">
          {bp.tags.map((tag) => (
            <span className="pill" key={tag}>
              {tag}
            </span>
          ))}
        </div>
      </div>
      <div className="metrics">
        {Object.entries(bp.metricLabels).map(([k, label]) => (
          <div className="metric" key={k}>
            <div className="m-label">{label}</div>
            <div className="m-value" key={s.metrics[k]}>
              {s.metrics[k]}
            </div>
          </div>
        ))}
      </div>
      <div className="lesson-grid">
        <div className="left">
          <StageView scene={bp.scene} state={s.state} />
          <div className="panel slider">
            <label htmlFor="scale">
              <b>{t('bp.budget')}</b> <span>{s.label}</span>
            </label>
            <input
              id="scale"
              type="range"
              min={1}
              max={bp.stages.length}
              step={1}
              value={n}
              onChange={(e) => go(`blueprints/${bp.id}/${e.target.value}`)}
              aria-valuetext={s.label}
            />
            <div className="ticks">
              {bp.stages.map((st, i) => (
                <a key={i} href={p(`/blueprints/${bp.id}/${i + 1}`)} className={i + 1 === n ? 'cur' : ''}>
                  {st.label}
                </a>
              ))}
            </div>
          </div>
        </div>
        <aside className="right">
          <section className="panel step-card">
            <div className="step-top">
              <span className="step-n">
                {t('bp.stage', { n, total: bp.stages.length, label: s.label })}
              </span>
            </div>
            <h2>{s.title}</h2>
            <p>{s.body}</p>
            <b className="mini">{t('bp.inuse')}</b>
            <div className="items">
              {s.items.map((it) => (
                <div className="item" key={it.name}>
                  <b>{it.name}</b>
                  <p>{it.text}</p>
                </div>
              ))}
            </div>
          </section>
          <div className="nav-btns">
            <button className="btn" disabled={n === 1} onClick={() => go(`blueprints/${bp.id}/${n - 1}`)}>
              <I name="ArrowLeft" size={16} className="flip" /> {t('bp.smaller')}
            </button>
            <button
              className="btn primary"
              disabled={n === bp.stages.length}
              onClick={() => go(`blueprints/${bp.id}/${n + 1}`)}
            >
              {t('bp.grow', { label: bp.stages[n]?.label ?? t('bp.max') })} <I name="ArrowRight" size={16} className="flip" />
            </button>
          </div>
        </aside>
      </div>
    </div>
  )
}
