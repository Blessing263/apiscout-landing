'use client';

import { useState } from 'react';
import { Play, Copy, Check, Clock } from 'lucide-react';

const endpoints = [
  {
    group: 'YouTube Transcript',
    items: [
      { method: 'POST', path: '/v1/youtube/transcript', label: 'Extract transcript (auth)',
        body: '{\n  "url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",\n  "organize": true\n}' },
      { method: 'POST', path: '/v1/youtube/transcript/public', label: 'Extract transcript (public)',
        body: '{\n  "url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ"\n}' },
    ],
  },
  {
    group: 'Content Extraction',
    items: [
      { method: 'POST', path: '/v1/content/extract', label: 'Extract page as Markdown',
        body: '{\n  "url": "https://example.com/article",\n  "extract_mode": "article",\n  "organize": false\n}' },
    ],
  },
  {
    group: 'Signup Risk',
    items: [
      { method: 'POST', path: '/v1/signup-risk/check', label: 'Check signup risk',
        body: '{\n  "email": "user@example.com",\n  "ip": "203.0.113.1"\n}' },
    ],
  },
  {
    group: 'Rendering',
    items: [
      { method: 'POST', path: '/v1/render/screenshot', label: 'Screenshot URL',
        body: '{\n  "url": "https://example.com",\n  "format": "png",\n  "full_page": true\n}' },
      { method: 'POST', path: '/v1/render/pdf', label: 'Generate PDF',
        body: '{\n  "url": "https://example.com",\n  "paper": "A4"\n}' },
    ],
  },
  {
    group: 'Site Audit',
    items: [
      { method: 'POST', path: '/v1/site-audit/check', label: 'Audit site',
        body: '{\n  "url": "https://example.com"\n}' },
    ],
  },
];

export default function PlaygroundPage() {
  const [selectedEndpoint, setSelectedEndpoint] = useState(endpoints[0]?.items[0] ?? null);
  const [apiKey, setApiKey] = useState('');
  const [body, setBody] = useState(selectedEndpoint?.body ?? '{}');
  const [response, setResponse] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  function selectEndpoint(item: (typeof endpoints)[0]['items'][0]) {
    setSelectedEndpoint(item);
    setBody(item.body);
    setResponse('');
    setStatus('');
  }

  async function sendRequest() {
    if (!selectedEndpoint) return;
    setLoading(true);
    setStatus('');
    setResponse('');

    try {
      const start = Date.now();
      const res = await fetch(`/api/playground/proxy`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          method: selectedEndpoint.method,
          path: selectedEndpoint.path,
          body: JSON.parse(body),
          apiKey,
        }),
      });
      const elapsed = Date.now() - start;
      const data = await res.json();

      setStatus(`${res.status} ${res.statusText}`);
      setResponse(JSON.stringify(data, null, 2));
      (window as unknown as Record<string, number>).__playgroundTime = elapsed;
    } catch (err) {
      setStatus('Error');
      setResponse(String(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex h-[calc(100vh-65px)]">
      {/* Left: Endpoint Selector */}
      <div className="w-64 shrink-0 overflow-y-auto border-r border-zinc-200 bg-white p-4">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">Endpoints</h2>
        {endpoints.map((group) => (
          <div key={group.group} className="mt-4">
            <h3 className="text-sm font-medium text-zinc-900">{group.group}</h3>
            <ul className="mt-2 space-y-1">
              {group.items.map((item) => (
                <li key={item.path}>
                  <button
                    onClick={() => selectEndpoint(item)}
                    className={`w-full rounded-md px-3 py-1.5 text-left text-xs transition-colors ${
                      selectedEndpoint?.path === item.path
                        ? 'bg-zinc-100 font-medium text-zinc-900'
                        : 'text-zinc-600 hover:bg-zinc-50'
                    }`}
                  >
                    <span className="mr-1.5 rounded bg-zinc-200 px-1 py-0.5 text-[10px] font-bold text-zinc-600">
                      {item.method}
                    </span>
                    {item.path}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Center: Request Builder */}
      <div className="flex w-96 shrink-0 flex-col border-r border-zinc-200 bg-zinc-50">
        <div className="border-b border-zinc-200 p-4">
          <div className="mb-3 flex items-center gap-2">
            <span className="rounded bg-zinc-200 px-2 py-0.5 text-xs font-bold text-zinc-600">
              {selectedEndpoint?.method ?? 'POST'}
            </span>
            <span className="font-mono text-sm text-zinc-700">{selectedEndpoint?.path}</span>
          </div>

          <label className="mb-1 block text-xs font-medium text-zinc-500">API Key</label>
          <input
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="sk_test_your_key..."
            className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 font-mono text-sm focus:border-zinc-900 focus:outline-none"
          />
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          <label className="mb-1 block text-xs font-medium text-zinc-500">Request Body</label>
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="h-full min-h-[200px] w-full resize-none rounded-lg border border-zinc-300 bg-white p-3 font-mono text-sm leading-relaxed focus:border-zinc-900 focus:outline-none"
            spellCheck={false}
          />
        </div>

        <div className="border-t border-zinc-200 p-4">
          <button
            onClick={sendRequest}
            disabled={loading || !apiKey}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-zinc-900 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 disabled:opacity-40"
          >
            <Play className="h-4 w-4" />
            {loading ? 'Sending...' : 'Send Request'}
          </button>
        </div>
      </div>

      {/* Right: Response Viewer */}
      <div className="flex flex-1 flex-col bg-white">
        <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4">
          <h2 className="text-sm font-semibold text-zinc-900">Response</h2>
          <div className="flex items-center gap-3">
            {status && (
              <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                status.startsWith('2') ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
              }`}>
                {status}
              </span>
            )}
            {status && (
              <span className="flex items-center gap-1 text-xs text-zinc-400">
                <Clock className="h-3 w-3" />
                {(window as unknown as Record<string, number>).__playgroundTime ?? '—'}ms
              </span>
            )}
            {response && (
              <button
                onClick={() => { navigator.clipboard.writeText(response); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
                className="text-zinc-400 hover:text-zinc-600"
              >
                {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
              </button>
            )}
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-6">
          {response ? (
            <pre className="font-mono text-sm leading-relaxed text-zinc-700">{response}</pre>
          ) : (
            <div className="flex h-full items-center justify-center text-center">
              <div>
                <Play className="mx-auto h-8 w-8 text-zinc-200" />
                <p className="mt-3 text-sm text-zinc-400">
                  Select an endpoint, enter your API key, and send a request.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
