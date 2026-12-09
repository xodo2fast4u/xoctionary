import Link from 'next/link';
import { Logo } from '@/src/components/Logo';
import { ThemeSwitch } from '@/src/components/ThemeSwitch';

const endpoints = [
  ['GET', '/xpi/v1/words/{word}', 'Exact word lookup', 'Returns all definitions for one word.'],
  [
    'GET',
    '/xpi/v1/words',
    'Search dictionary',
    'Search prefixes, filter by word type, sort and paginate.',
  ],
  ['GET', '/xpi/v1/random', 'Random entry', 'Returns one randomly selected dictionary entry.'],
  [
    'GET',
    '/xpi/v1/stats',
    'Database statistics',
    'Returns entry, unique word and word type counts.',
  ],
  ['GET', '/xpi/v1/health', 'Service health', 'Returns the service readiness state.'],
  ['GET', '/xpi/v1/openapi', 'OpenAPI contract', 'Returns the machine readable API description.'],
];

const example = `curl https://xoctionary.vercel.app/xpi/v1/words/happiness`;

export default function DocsPage() {
  return (
    <main className="docs-page">
      <nav className="nav">
        <Logo />
        <div className="nav-links">
          <Link href="/#features">Features</Link>
          <Link href="/#explorer">API</Link>
          <Link href="/#quickstart">Examples</Link>
          <Link href="/docs">Docs</Link>
          <a href="https://github.com/xodo2fast4u/xoctionary" target="_blank" rel="noreferrer">
            Source
          </a>
        </div>
        <ThemeSwitch />
        <Link className="nav-button" href="/">
          Home
        </Link>
      </nav>
      <div className="docs-wrap">
        <div className="docs-header">
          <p className="hero-kicker">API reference</p>
          <h1>
            Xoctionary API
            <br />
            <em>Reference.</em>
          </h1>
          <p>
            English dictionary lookup and search with versioned resources, bounded queries and JSON
            responses.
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
      "wordtype": "n.",
      "definition": "Good luck; good fortune; prosperity."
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
              <span>word or wordtype</span>
              <p>Field used to sort results.</p>
            </div>
            <div>
              <b>order</b>
              <span>asc or desc</span>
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
              Errors include an HTTP status and an object with a stable code, a short message, a
              clear action and a request ID. SQL details, credentials and stack traces stay on the
              server.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
