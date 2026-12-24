import { useEffect, useRef, useState } from 'react'
import { Stage } from '../engine/stage'
import { t, useLang } from '../i18n/lang'
import { I } from '../icons'
import type { Kind, SceneDef, StageState } from '../types'

const LEGEND: Record<Kind, string> = {
  visit: 'leg.visit',
  lead: 'leg.lead',
  sale: 'leg.sale',
  view: 'leg.view',
  msg: 'leg.msg',
  cash: 'leg.cash',
}

export function StageView({ scene, state }: { scene: SceneDef; state: StageState }) {
  useLang()
  const ref = useRef<SVGSVGElement>(null)
  const scroller = useRef<HTMLDivElement>(null)
  const stage = useRef<Stage | null>(null)
  const [paused, setPaused] = useState(false)
  const [wipe, setWipe] = useState(0)
  const latest = useRef(state)
  latest.current = state

  useEffect(() => {
    const s = new Stage(ref.current!, scene)
    s.applyState(latest.current)
    stage.current = s
    setPaused(false)
    const sc = scroller.current
    // phones: start with the board centred (after layout, and again once fonts have loaded)
    const centre = () => { if (sc) sc.scrollLeft = Math.max(0, (sc.scrollWidth - sc.clientWidth) / 2) }
    requestAnimationFrame(() => requestAnimationFrame(centre))
    document.fonts?.ready.then(centre)
    return () => {
      s.destroy()
      stage.current = null
    }
  }, [scene])

  useEffect(() => {
    stage.current?.applyState(state)
    setWipe((w) => w + 1)
  }, [state])

  const kinds = [...new Set((state.flows ?? []).map((f) => f.kind))]
  return (
    <div className="stage">
      <div className="eraser" key={wipe} aria-hidden />
      <div className="stage-scroll" ref={scroller}>
        <svg
          ref={ref}
          style={{ aspectRatio: `800 / ${scene.h ?? 440}` }}
          role="img"
          aria-label={t('stage.aria')}
        />
      </div>
      <p className="swipe-hint">{t('stage.swipe')}</p>
      {state.calc && (
        <div className="calc" aria-live="polite">
          {state.calc.map((l) => (
            <div key={l}>{l}</div>
          ))}
        </div>
      )}
      <div className="stage-bar">
        <div className="legend">
          {kinds.map((k) => (
            <span key={k}>
              <i className={`dot pkt--${k}`} />
              {t(LEGEND[k])}
            </span>
          ))}
          {state.counts && (
            <span>
              <i className="dot x" />
              {t('leg.leaves')}
            </span>
          )}
        </div>
        <div className="ctl">
          <button className="icon-btn" title={t('stage.replayTitle')} aria-label="Replay" onClick={() => stage.current?.replay()}>
            <I name="RotateCcw" size={15} />
          </button>
          <button
            className="icon-btn"
            title={t('stage.pauseTitle')}
            aria-label={paused ? t('stage.play') : t('stage.pause')}
            onClick={() => setPaused(stage.current?.togglePause() ?? false)}
          >
            <I name={paused ? 'Play' : 'Pause'} size={15} />
          </button>
        </div>
      </div>
    </div>
  )
}
