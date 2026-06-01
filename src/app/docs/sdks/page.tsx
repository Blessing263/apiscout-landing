
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "SDKs & Code Examples",
  description: "Language guides and code examples for the APIScout API. cURL, Node.js, Python, and more — copy-paste ready for every endpoint.",
  alternates: { canonical: `https://apiscout.net/docs/sdks` },
};
export default function SdksPage() {
  return (
    <div className="prose max-w-none">
      <h1>SDKs & Libraries</h1>
      <p className="lead">First-party and community-maintained libraries for the APIScout API.</p>

      <h2>REST API</h2>
      <p>
        All product functionality is available through the REST API. The base URL is:
      </p>
      <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-200">
https://api.apiscout.net
      </pre>

      <h2>OpenAPI specification</h2>
      <p>
        The full API is documented with an OpenAPI 3.0 specification. You can:
      </p>
      <ul>
        <li>Browse the interactive docs at <code>/docs</code> (non-production environments)</li>
        <li>Use the <a href="/playground">API Playground</a> for live testing</li>
        <li>Generate client code using <a href="https://openapi-generator.tech" target="_blank" rel="noopener noreferrer">OpenAPI Generator</a></li>
      </ul>

      <h2>Node.js / TypeScript</h2>
      <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-200">
{`const API_BASE = 'https://api.apiscout.net';
const API_KEY = process.env.APISCOUT_API_KEY;

async function getTranscript(url: string) {
  const res = await fetch(API_BASE + '/v1/youtube/transcript', {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer ' + API_KEY,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ url, organize: true }),
  });
  return res.json();
}`}
      </pre>

      <h2>Python</h2>
      <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-200">
{`import os
import requests

API_BASE = "https://api.apiscout.net"
API_KEY = os.environ["APISCOUT_API_KEY"]

def get_transcript(url: str) -> dict:
    res = requests.post(
        f"{API_BASE}/v1/youtube/transcript",
        headers={"Authorization": f"Bearer {API_KEY}"},
        json={"url": url, "organize": True},
    )
    res.raise_for_status()
    return res.json()`}
      </pre>

      <h2>PHP</h2>
      <pre className="overflow-x-auto rounded-lg bg-zinc-900 p-4 text-sm text-zinc-200">
{`$API_BASE = 'https://api.apiscout.net';
$API_KEY = getenv('APISCOUT_API_KEY');

function getTranscript(string $url): array {
    global $API_BASE, $API_KEY;
    $ch = curl_init("$API_BASE/v1/youtube/transcript");
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_HTTPHEADER => [
            "Authorization: Bearer $API_KEY",
            "Content-Type: application/json",
        ],
        CURLOPT_POSTFIELDS => json_encode([
            'url' => $url,
            'organize' => true,
        ]),
    ]);
    $body = curl_exec($ch);
    curl_close($ch);
    return json_decode($body, true);
}`}
      </pre>

      <h2>Community libraries</h2>
      <p>No community libraries yet. If you build one, reach out and we will list it here.</p>
    </div>
  );
}
