'use client';

import { useState } from 'react';

const tabs = [
  [
    'Node.js',
    `const response = await fetch("https://xoctionary.vercel.app/xpi/v1/words/happiness");\nconst data = await response.json();\nreturn data;`,
  ],
  [
    'JavaScript (fetch)',
    `fetch("https://xoctionary.vercel.app/xpi/v1/words/happiness")\n  .then(response => response.json())\n  .then(data => data);`,
  ],
  [
    'TypeScript',
    `const response = await fetch("https://xoctionary.vercel.app/xpi/v1/words/happiness");\nconst data: { data: Entry[] } = await response.json();`,
  ],
  [
    'PHP',
    `$response = file_get_contents(\n  "https://xoctionary.vercel.app/xpi/v1/words/happiness"\n);\n$data = json_decode($response, true);`,
  ],
  [
    'Python',
    `import requests\n\nresponse = requests.get(\n    "https://xoctionary.vercel.app/xpi/v1/words/happiness"\n)\ndata = response.json()`,
  ],
  [
    'Ruby',
    `require "net/http"\n\nuri = URI("https://xoctionary.vercel.app/xpi/v1/words/happiness")\nresponse = Net::HTTP.get_response(uri)`,
  ],
  [
    'Go',
    `resp, err := http.Get(\n  "https://xoctionary.vercel.app/xpi/v1/words/happiness",\n)\nif err != nil { panic(err) }`,
  ],
  [
    'Java',
    `HttpRequest request = HttpRequest.newBuilder()\n    .uri(URI.create("https://xoctionary.vercel.app/xpi/v1/words/happiness"))\n    .GET().build();`,
  ],
  [
    'C#',
    `using var client = new HttpClient();\nvar response = await client.GetStringAsync(\n  "https://xoctionary.vercel.app/xpi/v1/words/happiness"\n);`,
  ],
  [
    'Rust',
    `let response = reqwest::get(\n    "https://xoctionary.vercel.app/xpi/v1/words/happiness"\n).await?;\nlet body = response.text().await?;`,
  ],
  [
    'Serverless',
    `export async function GET() {\n  const response = await fetch(\n    "https://xoctionary.vercel.app/xpi/v1/words/happiness"\n  );\n  return Response.json(await response.json());\n}`,
  ],
  ['cURL', `curl https://xoctionary.vercel.app/xpi/v1/words/happiness`],
] as const;

export function CodeTabs() {
  const [active, setActive] = useState(0);
  const activeTab = tabs[active] ?? tabs[0];

  return (
    <div className="code-shell">
      <div className="code-tabs">
        {tabs.map(([name], index) => (
          <button
            key={name}
            className={active === index ? 'active' : ''}
            onClick={() => setActive(index)}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="code-body">
        <div className="code-meta">
          <span>GET</span>
          <span>/xpi/v1/words/happiness</span>
          <button
            aria-label="Copy example"
            onClick={() => navigator.clipboard?.writeText(activeTab[1])}
          >
            Copy
          </button>
        </div>
        <pre>
          <code>{activeTab[1]}</code>
        </pre>
      </div>
    </div>
  );
}
