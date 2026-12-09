'use client';

import { useState } from 'react';

export function Explorer() {
  const [word, setWord] = useState('happiness');
  const [response, setResponse] = useState(
    `{\n  "data": [\n    {\n      "word": "happiness",\n      "wordtype": "n.",\n      "definition": "Good luck; good fortune; prosperity."\n    }\n  ],\n  "meta": { "count": 1 }\n}`,
  );
  const [status, setStatus] = useState('Sample');
  const [loading, setLoading] = useState(false);

  async function run() {
    setLoading(true);
    try {
      const result = await fetch(`/xpi/v1/words/${encodeURIComponent(word)}`);
      setStatus(`${result.status} ${result.statusText}`.trim());
      const body = await result.json();
      setResponse(JSON.stringify(body, null, 2));
    } catch {
      setStatus('Failed');
      setResponse(
        JSON.stringify(
          {
            error: {
              code: 'REQUEST_FAILED',
              message: 'The request could not be completed.',
              action: 'Check the service and try again.',
            },
          },
          null,
          2,
        ),
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="explorer">
      <div className="explorer-top">
        <div>
          <span className="method">GET</span>
          <span className="endpoint">/xpi/v1/words/{word || 'word'}</span>
        </div>
        <button className="run" onClick={run} disabled={loading || !word.trim()}>
          {loading ? 'Sending...' : 'Send request'}
        </button>
      </div>
      <div className="explorer-grid">
        <div className="explorer-form">
          <label>
            Word
            <input
              value={word}
              onChange={(event) => setWord(event.target.value)}
              maxLength={64}
              onKeyDown={(event) => {
                if (event.key === 'Enter' && word.trim()) void run();
              }}
            />
          </label>
          <div className="param-row">
            <span>PATH</span>
            <span>word</span>
            <span>string</span>
            <b>required</b>
          </div>
          <p>Returns every definition stored for an exact word.</p>
        </div>
        <div className="explorer-response">
          <div className="response-head">
            <span>Response</span>
            <span>{status}</span>
          </div>
          <pre>{response}</pre>
        </div>
      </div>
    </div>
  );
}
