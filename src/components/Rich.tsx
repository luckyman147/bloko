import { Fragment, type ReactNode } from 'react'

/** Tiny formatter: paragraphs, "- " lists, "> " quote lines, **bold**, `code`. No raw HTML. */
function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((part, i) => {
    if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>
    if (part.startsWith('`')) return <code key={i}>{part.slice(1, -1)}</code>
    return <Fragment key={i}>{part}</Fragment>
  })
}

export function Rich({ text }: { text: string }) {
  const blocks = text.split(/\n\n+/)
  return (
    <>
      {blocks.map((b, i) => {
        const lines = b.split('\n')
        if (lines.every((l) => l.startsWith('- ')))
          return (
            <ul key={i}>
              {lines.map((l, j) => (
                <li key={j}>{inline(l.slice(2))}</li>
              ))}
            </ul>
          )
        if (lines.every((l) => l.startsWith('> ')))
          return (
            <blockquote key={i}>
              {lines.map((l, j) => (
                <div key={j}>{inline(l.slice(2))}</div>
              ))}
            </blockquote>
          )
        return (
          <p key={i}>
            {lines.map((l, j) => (
              <Fragment key={j}>
                {j > 0 && <br />}
                {l.startsWith('> ') ? <em>{inline(l.slice(2))}</em> : inline(l)}
              </Fragment>
            ))}
          </p>
        )
      })}
    </>
  )
}
