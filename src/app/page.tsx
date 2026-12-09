import Link from 'next/link';
import { CodeTabs } from '@/src/components/CodeTabs';
import { Explorer } from '@/src/components/Explorer';
import { Logo } from '@/src/components/Logo';
import { ThemeSwitch } from '@/src/components/ThemeSwitch';

const features = [
  ['01', 'Exact word lookup', 'Get every definition for a word through one versioned endpoint.'],
  [
    '02',
    'Search and paginate',
    'Search word prefixes, filter by word type, choose a sort and set a page size.',
  ],
  ['03', 'SQLite database', 'Query a compact dictionary database containing 176,023 definitions.'],
  [
    '04',
    'Ready for applications',
    'Validation, rate limits, security headers, structured errors and server logs are included.',
  ],
  ['05', 'Plain JSON', 'Responses use predictable fields, status codes and request metadata.'],
  ['06', 'Open source', 'Read the code, database details, API contract and deployment setup.'],
];

const faq = [
  [
    'Is Xoctionary free?',
    'Yes. The API and application are open source. Hosting capacity and operational limits apply to any deployed instance.',
  ],
  [
    'What is in the database?',
    'The SQLite database contains 176,023 definitions in an entries table with word, wordtype and definition fields.',
  ],
  [
    'Does the API require an API key?',
    'No. Xoctionary is a public dictionary API. Request validation and rate limiting protect the service instead of API keys.',
  ],
  [
    'Can I search and paginate?',
    'Yes. The collection endpoint supports prefix search, word type filters, sorting, page numbers and page sizes from 1 to 100.',
  ],
  [
    'How are errors and logs handled?',
    'Clients receive an HTTP status and an error object with a code, message, action and request ID. Stack traces and server logs stay on the server.',
  ],
  [
    'Can I self host it?',
    'Yes. The repository includes the Next.js application, API routes, SQLite setup, environment configuration and container setup.',
  ],
];

export default function Home() {
  return (
    <main id="top">
      <nav className="nav">
        <Logo />
        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#explorer">API</a>
          <a href="#quickstart">Examples</a>
          <Link href="/docs">Docs</Link>
          <a href="https://github.com/xodo2fast4u/xoctionary" target="_blank" rel="noreferrer">
            Source
          </a>
        </div>
        <ThemeSwitch />
        <Link className="nav-button" href="/docs">
          Read docs
        </Link>
      </nav>

      <section className="hero section">
        <h1>
          One endpoint.
          <br />
          <em>Every word.</em>
        </h1>
        <p>
          Search 176,023 definitions through one small REST API. It works with apps, prototypes and
          products that need word data.
        </p>
        <div className="hero-actions">
          <Link className="primary" href="/docs">
            Read the API docs
          </Link>
          <a
            className="secondary"
            href="https://github.com/xodo2fast4u/xoctionary"
            target="_blank"
            rel="noreferrer"
          >
            View source
          </a>
        </div>
        <div className="terminal">
          <div className="terminal-bar">
            <b>request</b>
          </div>
          <div>
            <i>GET</i> <strong>https://xoctionary.vercel.app</strong>
            <span>/xpi/v1/words/happiness</span>
          </div>
          <div className="terminal-result">
            200 <span>application/json</span>
          </div>
        </div>
      </section>

      <section className="section features" id="features">
        <div className="section-intro">
          <div>
            <span className="label">Features</span>
            <h2>
              The parts you need.
              <br />
              <em>Nothing extra.</em>
            </h2>
          </div>
          <p>
            A small dictionary service with predictable endpoints, fast SQLite lookups and a clear
            JSON contract.
          </p>
        </div>
        <div className="feature-grid">
          {features.map(([number, title, text]) => (
            <article className="feature-card" key={number}>
              <span className="feature-number">{number}</span>
              <div className="feature-icon">
                {number === '01'
                  ? 'Aa'
                  : number === '02'
                    ? '⌕'
                    : number === '03'
                      ? '▦'
                      : number === '04'
                        ? '◈'
                        : number === '05'
                          ? '{}'
                          : '↗'}
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section explorer-section" id="explorer">
        <div className="section-intro">
          <div>
            <h2>
              Try the API
              <br />
              <em>in the browser.</em>
            </h2>
          </div>
          <p>
            Enter a word and send a real request to this instance. The response shows the JSON that
            your application receives.
          </p>
        </div>
        <Explorer />
      </section>

      <section className="section response-section">
        <div className="section-intro">
          <div>
            <h2>
              A response you can
              <br />
              <em>read and use.</em>
            </h2>
          </div>
          <p>
            Successful responses contain data and count metadata. Errors contain the status, a code,
            a short message and a next step.
          </p>
        </div>
        <div className="response-layout">
          <div className="response-list">
            <div className="response-item active">
              <span>200</span>
              <div>
                <b>Word found</b>
                <p>One or more definitions with count metadata.</p>
              </div>
            </div>
            <div className="response-item">
              <span>400</span>
              <div>
                <b>Invalid request</b>
                <p>The input failed validation before database access.</p>
              </div>
            </div>
            <div className="response-item">
              <span>404</span>
              <div>
                <b>Word not found</b>
                <p>The requested dictionary resource does not exist.</p>
              </div>
            </div>
            <div className="response-item">
              <span>429</span>
              <div>
                <b>Rate limited</b>
                <p>The request limit for the current window was reached.</p>
              </div>
            </div>
          </div>
          <div className="json-window">
            <div className="window-top">
              <span>application/json</span>
              <span>200</span>
            </div>
            <pre>{`{
  "data": [
    {
      "word": "happiness",
      "wordtype": "n.",
      "definition": "Good luck; good fortune; prosperity."
    }
  ],
  "meta": {
    "count": 1
  }
}`}</pre>
          </div>
        </div>
      </section>

      <section className="section quickstart" id="quickstart">
        <div className="section-intro">
          <div>
            <h2>
              One request.
              <br />
              <em>Many languages.</em>
            </h2>
          </div>
          <p>Call the same endpoint from JavaScript, PHP, Python, Go, Rust or a shell.</p>
        </div>
        <CodeTabs />
      </section>

      <section className="section why">
        <div className="why-grid">
          <div>
            <h2>
              Small surface.
              <br />
              <em>Clear behavior.</em>
            </h2>
          </div>
          <div className="why-copy">
            <p className="large">
              Xoctionary limits the API surface so its endpoints are quick to understand and
              straightforward to operate.
            </p>
            <div className="principles">
              <div>
                <b>01</b>
                <span>Stable URLs</span>
                <p>Versioned paths keep resources consistent.</p>
              </div>
              <div>
                <b>02</b>
                <span>Safe database access</span>
                <p>Queries use parameters and inputs are validated first.</p>
              </div>
              <div>
                <b>03</b>
                <span>Useful failures</span>
                <p>Errors include a reason, a request ID and a next step.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section stats">
        <div className="section-intro">
          <div>
            <h2>
              One database.
              <br />
              <em>Useful data.</em>
            </h2>
          </div>
          <p>
            The supplied dictionary dataset is sized for lookup and integration without moving into
            a broad language platform.
          </p>
        </div>
        <div className="stats-grid">
          <div>
            <strong>176,023</strong>
            <span>definitions</span>
          </div>
          <div>
            <strong>1</strong>
            <span>SQLite database</span>
          </div>
          <div>
            <strong>6</strong>
            <span>security layers</span>
          </div>
          <div>
            <strong>12</strong>
            <span>code examples</span>
          </div>
        </div>
      </section>

      <section className="section faq">
        <div className="section-intro">
          <div>
            <h2>
              Common questions
              <br />
              <em>and plain answers.</em>
            </h2>
          </div>
          <p>What to know before adding Xoctionary to a project.</p>
        </div>
        <div className="faq-list">
          {faq.map(([question, answer], index) => (
            <details key={question} open={index === 0}>
              <summary>
                <span>0{index + 1}</span>
                {question}
                <b>+</b>
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="section docs-cta">
        <h2>
          Make a GET
          <br />
          <em>request.</em>
        </h2>
        <p>Read the API reference or run Xoctionary locally with its own dictionary database.</p>
        <div className="hero-actions">
          <Link className="primary" href="/docs">
            Open documentation
          </Link>
          <a
            className="secondary"
            href="https://github.com/xodo2fast4u/xoctionary"
            target="_blank"
            rel="noreferrer"
          >
            View source
          </a>
        </div>
      </section>

      <footer className="footer">
        <div>
          <Logo />
          <p>
            English dictionary REST API
            <br />
            Built by Xodobyte.
          </p>
        </div>
        <div className="footer-links">
          <Link href="/docs">Documentation</Link>
          <a href="https://github.com/xodo2fast4u/xoctionary" target="_blank" rel="noreferrer">
            Source
          </a>
          <a
            href="https://github.com/CloudBytes-Academy/English-Dictionary-Open-Source"
            target="_blank"
            rel="noreferrer"
          >
            Database credit
          </a>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Xoctionary</span>
        </div>
      </footer>
    </main>
  );
}
