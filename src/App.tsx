import { useMemo, useState } from 'react'
import './App.css'

type TextTransform = {
  id: string
  label: string
  apply: (value: string) => string
}

function sentenceCase(value: string): string {
  const trimmed = value.trim()

  if (trimmed.length === 0) {
    return ''
  }

  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1).toLowerCase()
}

function titleCase(value: string): string {
  return value
    .toLowerCase()
    .split(/(\s+)/)
    .map((part) => {
      if (/^\s+$/.test(part)) {
        return part
      }

      return part.charAt(0).toUpperCase() + part.slice(1)
    })
    .join('')
}

function slugify(value: string): string {
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

const transforms: TextTransform[] = [
  { id: 'uppercase', label: 'UPPERCASE', apply: (value) => value.toUpperCase() },
  { id: 'lowercase', label: 'lowercase', apply: (value) => value.toLowerCase() },
  { id: 'titlecase', label: 'Title Case', apply: titleCase },
  { id: 'sentencecase', label: 'Sentence case', apply: sentenceCase },
  { id: 'slug', label: 'slug-case', apply: slugify },
]

function App() {
  const [input, setInput] = useState('The quick brown fox jumps over the lazy dog.')

  const results = useMemo(() => {
    return transforms.map((transform) => ({
      ...transform,
      value: transform.apply(input),
    }))
  }, [input])

  async function copy(text: string): Promise<void> {
    if (text.length === 0) {
      return
    }

    await navigator.clipboard.writeText(text)
  }

  return (
    <main className="app">
      <section className="panel">
        <h1>TextCase</h1>
        <p>Convert text between common writing styles instantly.</p>
        <label htmlFor="input">Input</label>
        <textarea
          id="input"
          rows={6}
          value={input}
          onChange={(event) => {
            setInput(event.target.value)
          }}
        />
      </section>

      <section className="panel outputs">
        {results.map((result) => {
          return (
            <article key={result.id} className="output-card">
              <header>
                <h2>{result.label}</h2>
                <button
                  type="button"
                  onClick={() => {
                    void copy(result.value)
                  }}
                >
                  Copy
                </button>
              </header>
              <pre>{result.value || '—'}</pre>
            </article>
          )
        })}
      </section>
    </main>
  )
}

export default App
