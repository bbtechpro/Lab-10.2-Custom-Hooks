import { useEffect, useState } from 'react'
import { useDebounce } from './UseDebounce'

const DEBOUNCE_MS = 500

export function DebounceSearchDemo() {
  const [searchTerm, setSearchTerm] = useState('')
  const debouncedValue = useDebounce(searchTerm, DEBOUNCE_MS)

  useEffect(() => {
    console.log(`Searching for: [${debouncedValue}]`)
  }, [debouncedValue])

  return (
    <section className="debounce-shell" aria-labelledby="debounce-demo-title">
      <h2 className="shell-title" id="debounce-demo-title">
        Debounce Search Demo
      </h2>

      <p className="debounce-shell__delay">Debounce Delay (ms): {DEBOUNCE_MS}</p>

      <label className="debounce-shell__input-label" htmlFor="debounce-search">
        <span className="sr-only">Search</span>
        <input
          id="debounce-search"
          className="debounce-shell__input"
          type="search"
          autoComplete="off"
          placeholder="Type to search..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </label>

      <p className="debounce-shell__line">
        <strong>Current Input:</strong> <span>{searchTerm || '\u2014'}</span>
      </p>
      <p className="debounce-shell__line debounce-shell__line--debounced">
        <strong>
          <em>Debounced Value (after {DEBOUNCE_MS}ms):</em>
        </strong>{' '}
        <span>{debouncedValue || '\u2014'}</span>
      </p>

      <div className="debounce-shell__results">
        <p className="debounce-shell__results-heading">Simulated Search Results:</p>
        <p className="debounce-shell__results-body">
          {debouncedValue === '' ? (
            <>Type to see results.</>
          ) : (
            <>Last debounced query: &quot;{debouncedValue}&quot;</>
          )}
        </p>
      </div>
    </section>
  )
}
