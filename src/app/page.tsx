import { CodeTabs } from '@/src/components/CodeTabs';
import { Explorer } from '@/src/components/Explorer';
import { Logo } from '@/src/components/Logo';

const features = [
  [
    '01',
    'Exact word lookup',
    'Resolve every definition for a word through a clean versioned endpoint.',
  ],
  [
    '02',
    'Search, filter & paginate',
    'Search prefixes, filter by word type, sort results and paginate safely.',
  ],
  [
    '03',
    'SQLite-backed data layer',
    'A compact open source dictionary database with 176,023 definitions.',
  ],
  [
    '04',
    'Built for production',
    'Validation, rate limits, security headers, structured errors and server only logs.',
  ],
  [
    '05',
    'Simple JSON',
    'Predictable resources, status codes, metadata and developer friendly responses.',
  ],
  [
    '06',
    'Open source',
    'Inspect the implementation, database lineage, API contract and deployment setup.',
  ],
];

const faq = [
  [
    'Is Xoctionary free?',
    'Yes. The API and application are released as an open source project. Hosting capacity and operational limits still apply to any deployed instance.',
  ],
  [
    'What is in the database?',
    'The supplied SQLite database contains 176,023 definitions in an entries table with word, wordtype and definition fields.',
  ],
  [
    'Does the API require an API key?',
    'No. Xoctionary is designed as a no authentication public dictionary API, protected with request validation and rate limiting instead.',
  ],
  [
    'Can I search and paginate?',
    'Yes. The collection endpoint supports search, word type filtering, sorting, page numbers and bounded page sizes.',
  ],
  [
    'Where are errors and logs handled?',
    'Clients receive concise actionable error objects with a request ID. Detailed structured logs stay on the server.',
  ],
  [
    'Can I self host it?',
    'Yes. The repository includes the Next.js application, API routes, SQLite integration, environment configuration and container setup.',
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
          <a href="#quickstart">Quick start</a>
          <a href="/docs">Docs</a>
          <a href="https://github.com/xodo2fast4u/xoctionary" target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
        </div>
        <a className="nav-button" href="/docs">
          Read docs <span>↗</span>
        </a>
      </nav>

      <section className="hero section">
        <h1>
          A dictionary API
          <br />
          <em>built for builders.</em>
        </h1>
        <p>
          176,023 definitions. One clean REST interface. Built for apps, prototypes and products
          that need reliable word data.
        </p>
        <div className="hero-actions">
          <a className="primary" href="/docs">
            Get started <span>↗</span>
          </a>
          <a
            className="secondary"
            href="https://github.com/xodo2fast4u/xoctionary"
            target="_blank"
            rel="noreferrer"
          >
            View source <span>↗</span>
          </a>
        </div>
        <div className="terminal">
          <div className="terminal-bar">
            <span></span>
            <span></span>
            <span></span>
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
            <span className="label">FEATURES</span>
            <h2>
              Everything you need.
              <br />
              <em>Nothing you don't.</em>
            </h2>
          </div>
          <p>
            A focused dictionary service designed around predictable REST resources, fast SQLite
            lookups and a developer experience that stays out of your way.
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
            <span className="label">API EXPLORER</span>
            <h2>
              Try an endpoint
              <br />
              <em>before you build.</em>
            </h2>
          </div>
          <p>
            Every endpoint is versioned, bounded, validated and documented. Use the explorer to make
            a real request against your local instance.
          </p>
        </div>
        <Explorer />
      </section>

      <section className="section response-section">
        <div className="section-intro">
          <div>
            <span className="label">EXAMPLE RESPONSE</span>
            <h2>
              JSON that reads
              <br />
              <em>like a contract.</em>
            </h2>
          </div>
          <p>
            No mystery fields. No leaking stack traces. Successful responses carry data and useful
            metadata while errors explain what happened and what to do next.
          </p>
        </div>
        <div className="response-layout">
          <div className="response-list">
            <div className="response-item active">
              <span>200</span>
              <div>
                <b>Successful lookup</b>
                <p>One or more definitions returned with count metadata.</p>
              </div>
            </div>
            <div className="response-item">
              <span>400</span>
              <div>
                <b>Invalid request</b>
                <p>Input failed validation before reaching the database.</p>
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
                <p>Too many requests were received in the current window.</p>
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
      "wordtype": "noun",
      "definition": "A fortunate accidental discovery."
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
            <span className="label">QUICK START</span>
            <h2>
              One endpoint.
              <br />
              <em>Every stack.</em>
            </h2>
          </div>
          <p>
            Use the same REST contract from Node.js, PHP, Python, Rust, serverless functions or a
            simple shell.
          </p>
        </div>
        <CodeTabs />
      </section>

      <section className="section why">
        <div className="why-grid">
          <div>
            <span className="label">WHY XOCTIONARY</span>
            <h2>
              Small API.
              <br />
              <em>Serious engineering.</em>
            </h2>
          </div>
          <div className="why-copy">
            <p className="large">
              The project keeps the surface area intentionally small so you can ship faster,
              understand it quickly, and operate it with confidence.
            </p>
            <div className="principles">
              <div>
                <b>01</b>
                <span>Predictable URLs</span>
                <p>Versioned and hierarchical resources make integrations stable.</p>
              </div>
              <div>
                <b>02</b>
                <span>Safe by default</span>
                <p>Queries are parameterized and inputs are validated before database access.</p>
              </div>
              <div>
                <b>03</b>
                <span>Actionable failures</span>
                <p>Every client error gives developers a reason, a next step and a request ID.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section stats">
        <div className="section-intro">
          <div>
            <span className="label">BY THE NUMBERS</span>
            <h2>
              Compact data.
              <br />
              <em>Useful reach.</em>
            </h2>
          </div>
          <p>
            The current dictionary dataset is built for fast lookup and straightforward integration
            rather than a sprawling language platform.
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
            <span>quick start examples</span>
          </div>
        </div>
      </section>

      <section className="section faq">
        <div className="section-intro">
          <div>
            <span className="label">FAQ</span>
            <h2>
              Questions worth
              <br />
              <em>answering.</em>
            </h2>
          </div>
          <p>Short answers for the things you need to know before shipping an integration.</p>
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
        <div className="cta-mark">x</div>
        <span className="label">DOCUMENTATION</span>
        <h2>
          Start with one
          <br />
          <em>GET request.</em>
        </h2>
        <p>
          Read the API reference, inspect the source or run Xoctionary locally with your own
          dictionary database.
        </p>
        <div className="hero-actions">
          <a className="primary" href="/docs">
            Open documentation <span>↗</span>
          </a>
          <a
            className="secondary"
            href="https://github.com/xodo2fast4u/xoctionary"
            target="_blank"
            rel="noreferrer"
          >
            GitHub <span>↗</span>
          </a>
        </div>
      </section>

      <footer className="footer">
        <div>
          <Logo />
          <p>
            Developer-friendly English dictionary API
            <br />
            Developed by Xodobyte.
          </p>
        </div>
        <div className="footer-links">
          <a href="/docs">Documentation</a>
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
