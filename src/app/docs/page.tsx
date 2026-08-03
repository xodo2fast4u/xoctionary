import { Logo } from '@/src/components/Logo';

const endpoints = [
  ['GET', '/xpi/v1/words/{word}', 'Exact word lookup', 'Returns all definitions for one word.'],
  [
    'GET',
    '/xpi/v1/words',
    'Search dictionary',
    'Search prefixes, filter by word type, sort, and paginate.',
  ],
  ['GET', '/xpi/v1/random', 'Random entry', 'Returns one randomly selected dictionary entry.'],
  [
    'GET',
    '/xpi/v1/stats',
    'Database statistics',
    'Returns counts for entries, unique words, and word types.',
  ],
  ['GET', '/xpi/v1/health', 'Service health', 'Returns a minimal readiness state.'],
  ['GET', '/xpi/v1/openapi', 'OpenAPI contract', 'Returns the machine readable API description.'],
];

const example = `curl https://xoctionary.vercel.app/xpi/v1/words/happiness`;

export default function DocsPage() {
  return (
    <main className="docs-page">
      <nav className="nav">
        <Logo />
        <div className="nav-links">
          <a href="/#features">Features</a>
          <a href="/#explorer">API</a>
          <a href="/#quickstart">Quick start</a>
          <a href="/docs">Docs</a>
          <a href="https://github.com/xodo2fast4u/xoctionary" target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
        </div>
        <a className="nav-button" href="/">
          Home
        </a>
      </nav>
      <div className="docs-wrap">
        <div className="docs-header">
          <span className="label">DOCUMENTATION · V1</span>
          <h1>
            Xoctionary API
            <br />
            <em>Reference.</em>
          </h1>
          <p>
            A developer-friendly English dictionary API with predictable resources, bounded queries
            and clean JSON responses.
          </p>
        </div>
        <section>
          <div className="docs-section-title">
            <span>01</span>
            <h2>Base URL</h2>
          </div>
          <div className="base-url">https://xoctionary.vercel.app/xpi/v1</div>
        </section>
        <section>
          <div className="docs-section-title">
            <span>02</span>
            <h2>Endpoints</h2>
          </div>
          <div className="endpoint-docs">
            {endpoints.map(([method, path, title, description]) => (
              <article key={path}>
                <div>
                  <span className="method">{method}</span>
                  <code>{path}</code>
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>
        <section>
          <div className="docs-section-title">
            <span>03</span>
            <h2>Example</h2>
          </div>
          <div className="docs-code">
            <pre>{example}</pre>
            <pre>{`{
  "data": [
    {
      "word": "happiness",
      "wordtype": "noun",
      "definition": "A fortunate accidental discovery."
    }
  ],
  "meta": { "count": 1 }
}`}</pre>
          </div>
        </section>
        <section>
          <div className="docs-section-title">
            <span>04</span>
            <h2>Search parameters</h2>
          </div>
          <div className="parameter-table">
            <div>
              <b>search</b>
              <span>string</span>
              <p>Prefix search against word.</p>
            </div>
            <div>
              <b>wordtype</b>
              <span>string</span>
              <p>Filter by dictionary word type.</p>
            </div>
            <div>
              <b>page</b>
              <span>integer</span>
              <p>Page number starting at 1.</p>
            </div>
            <div>
              <b>limit</b>
              <span>integer</span>
              <p>Number of results from 1 to 100.</p>
            </div>
            <div>
              <b>sort</b>
              <span>word | wordtype</span>
              <p>Sort field.</p>
            </div>
            <div>
              <b>order</b>
              <span>asc | desc</span>
              <p>Sort direction.</p>
            </div>
          </div>
        </section>
        <section>
          <div className="docs-section-title">
            <span>05</span>
            <h2>Errors</h2>
          </div>
          <div className="error-note">
            <p>
              Errors return an HTTP status plus an object containing a stable code, a generic
              message, a clear action and a request ID. Internal stack traces, SQL details,
              credentials and server logs never cross the API boundary.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
