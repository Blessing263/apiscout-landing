'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Film, Copy, Check, Loader2, FileText, Sparkles, Download, ArrowRight, Zap, ChevronDown } from 'lucide-react';
import { classify429, type ErrorCta } from './cta-message';

function toSrt(text: string): string {
  const lines = text.split('\n').filter((l) => l.trim());
  let srt = '';
  let seconds = 0;
  const duration = 5;

  for (let i = 0; i < lines.length; i++) {
    const start = new Date(seconds * 1000).toISOString().slice(11, 23).replace('.', ',');
    const end = new Date((seconds + duration) * 1000).toISOString().slice(11, 23).replace('.', ',');
    srt += `${i + 1}\n${start} --> ${end}\n${lines[i]}\n\n`;
    seconds += duration;
  }

  return srt.trim();
}

function toVtt(text: string): string {
  const lines = text.split('\n').filter((l) => l.trim());
  let vtt = 'WEBVTT\n\n';
  let seconds = 0;
  const duration = 5;

  for (let i = 0; i < lines.length; i++) {
    const start = new Date(seconds * 1000).toISOString().slice(11, 23).replace(',', '.');
    const end = new Date((seconds + duration) * 1000).toISOString().slice(11, 23).replace(',', '.');
    vtt += `${start} --> ${end}\n${lines[i]}\n\n`;
    seconds += duration;
  }

  return vtt.trim();
}

function saveBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function stripMarkdown(md: string): string {
  return md
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/\*(.+?)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/^[-*+]\s+/gm, '• ')
    .replace(/^>\s+/gm, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
}

interface MdBlock {
  type: 'h1' | 'h2' | 'h3' | 'p' | 'li' | 'quote';
  text: string;
}

function parseMarkdownBlocks(md: string): MdBlock[] {
  const lines = md.split('\n');
  const out: MdBlock[] = [];
  let para: string[] = [];

  const flush = () => {
    if (para.length) {
      out.push({ type: 'p', text: para.join(' ').trim() });
      para = [];
    }
  };

  for (const raw of lines) {
    const line = raw.trimEnd();
    if (!line.trim()) { flush(); continue; }
    let m = /^#\s+(.+)$/.exec(line);
    if (m) { flush(); out.push({ type: 'h1', text: m[1] }); continue; }
    m = /^##\s+(.+)$/.exec(line);
    if (m) { flush(); out.push({ type: 'h2', text: m[1] }); continue; }
    m = /^###\s+(.+)$/.exec(line);
    if (m) { flush(); out.push({ type: 'h3', text: m[1] }); continue; }
    m = /^[-*+]\s+(.+)$/.exec(line);
    if (m) { flush(); out.push({ type: 'li', text: m[1] }); continue; }
    m = /^>\s+(.+)$/.exec(line);
    if (m) { flush(); out.push({ type: 'quote', text: m[1] }); continue; }
    para.push(line);
  }
  flush();

  return out.map((b) => ({ ...b, text: stripMarkdown(b.text) }));
}

async function downloadDocx(blocks: MdBlock[], title: string, filename: string) {
  const { Document, Packer, Paragraph, HeadingLevel, TextRun } = await import('docx');

  const children: InstanceType<typeof Paragraph>[] = [];
  children.push(new Paragraph({
    heading: HeadingLevel.TITLE,
    children: [new TextRun({ text: title || 'YouTube Transcript', bold: true })],
  }));

  for (const b of blocks) {
    if (b.type === 'h1') {
      children.push(new Paragraph({ heading: HeadingLevel.HEADING_1, children: [new TextRun({ text: b.text, bold: true })] }));
    } else if (b.type === 'h2') {
      children.push(new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun({ text: b.text, bold: true })] }));
    } else if (b.type === 'h3') {
      children.push(new Paragraph({ heading: HeadingLevel.HEADING_3, children: [new TextRun({ text: b.text, bold: true })] }));
    } else if (b.type === 'li') {
      children.push(new Paragraph({ bullet: { level: 0 }, children: [new TextRun(b.text)] }));
    } else if (b.type === 'quote') {
      children.push(new Paragraph({ children: [new TextRun({ text: b.text, italics: true })] }));
    } else {
      children.push(new Paragraph({ children: [new TextRun(b.text)] }));
    }
  }

  const doc = new Document({ sections: [{ children }] });
  const blob = await Packer.toBlob(doc);
  saveBlob(blob, filename);
}

async function downloadPdf(blocks: MdBlock[], title: string, filename: string) {
  const { jsPDF } = await import('jspdf');
  const pdf = new jsPDF({ unit: 'pt', format: 'letter' });
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 56;
  const maxWidth = pageWidth - margin * 2;
  let y = margin;

  const writeLines = (text: string, size: number, bold: boolean, indent = 0) => {
    pdf.setFontSize(size);
    pdf.setFont('helvetica', bold ? 'bold' : 'normal');
    const wrapped = pdf.splitTextToSize(text, maxWidth - indent);
    for (const line of wrapped) {
      if (y + size > pageHeight - margin) {
        pdf.addPage();
        y = margin;
      }
      pdf.text(line, margin + indent, y);
      y += size * 1.3;
    }
    y += size * 0.4;
  };

  if (title) writeLines(title, 22, true);

  for (const b of blocks) {
    if (b.type === 'h1') writeLines(b.text, 18, true);
    else if (b.type === 'h2') writeLines(b.text, 15, true);
    else if (b.type === 'h3') writeLines(b.text, 13, true);
    else if (b.type === 'li') writeLines('• ' + b.text, 11, false, 14);
    else if (b.type === 'quote') writeLines(b.text, 11, false, 20);
    else writeLines(b.text, 11, false);
  }

  pdf.save(filename);
}

type DownloadFormat = 'txt' | 'md' | 'srt' | 'vtt' | 'docx' | 'pdf';

const RAW_FORMATS: { label: string; format: DownloadFormat }[] = [
  { label: 'Plain Text (.txt)', format: 'txt' },
  { label: 'Markdown (.md)', format: 'md' },
  { label: 'Word (.docx)', format: 'docx' },
  { label: 'PDF (.pdf)', format: 'pdf' },
  { label: 'SubRip (.srt)', format: 'srt' },
  { label: 'WebVTT (.vtt)', format: 'vtt' },
];

const ORGANIZED_FORMATS: { label: string; format: DownloadFormat }[] = [
  { label: 'Markdown (.md)', format: 'md' },
  { label: 'Word (.docx)', format: 'docx' },
  { label: 'PDF (.pdf)', format: 'pdf' },
  { label: 'Plain Text (.txt)', format: 'txt' },
];

export default function YouTubeTranscriptToolPage() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ transcript: string; title: string | null; video_id: string } | null>(null);
  const [organized, setOrganized] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [errorCta, setErrorCta] = useState<ErrorCta>(null);
  // null = auth state not yet determined; true/false once /api/auth/me responds.
  const [signedIn, setSignedIn] = useState<boolean | null>(null);
  // null = unknown or token billing not yet enabled; number = available tokens.
  const [walletAvailable, setWalletAvailable] = useState<number | null>(null);
  const [tab, setTab] = useState<'raw' | 'organized'>('raw');
  const [copied, setCopied] = useState('');
  const [generatingOrg, setGeneratingOrg] = useState(false);
  const [showFormats, setShowFormats] = useState(false);
  const [downloading, setDownloading] = useState(false);
  // Transient announcement shown after a successful extract/organize so the user
  // sees their token count move. Auto-clears after a few seconds.
  const [justSpent, setJustSpent] = useState<{ remaining: number } | null>(null);

  // Record auth state on load. The transcript proxy authenticates via the same
  // httpOnly `session` cookie that /api/auth/me reads, so this is a reliable
  // baseline for detecting a session that later expires while the page is open.
  useEffect(() => {
    let cancelled = false;
    fetch('/api/auth/me', { credentials: 'include' })
      .then((res) => res.json())
      .then((data) => { if (!cancelled) setSignedIn(data?.authenticated === true); })
      .catch(() => { if (!cancelled) setSignedIn(false); });
    fetch('/api/wallet', { credentials: 'include' })
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled) setWalletAvailable(data?.enabled && data?.balance ? data.balance.available : null);
      })
      .catch(() => {});
    return () => { cancelled = true; };
  }, []);

  // Re-read the balance after a spend so the pill stays accurate.
  async function refreshWallet() {
    try {
      const res = await fetch('/api/wallet', { credentials: 'include' });
      const data = await res.json();
      setWalletAvailable(data?.enabled && data?.balance ? data.balance.available : null);
    } catch { /* non-fatal */ }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    setErrorCta(null);
    setResult(null);
    setOrganized(null);
    setTab('raw');

    // Pre-submit auth check. If the user appeared signed in when the page loaded
    // but their session has since expired or been revoked, the request would
    // silently fall back to the anonymous 5/day limit and surface a confusing
    // "5 free transcripts" error. Detect that here and prompt a fresh sign-in
    // instead of consuming an anonymous slot. Genuine anonymous users (never
    // signed in) are unaffected and proceed normally.
    const wasSignedIn = signedIn === true;
    let authedNow = wasSignedIn;
    try {
      const meRes = await fetch('/api/auth/me', { credentials: 'include' });
      const me = await meRes.json();
      authedNow = me?.authenticated === true;
      setSignedIn(authedNow);
    } catch {
      // Auth check failed (network/transient) — fail open so an unrelated
      // failure never blocks the tool; let the request proceed as before.
      authedNow = wasSignedIn;
    }

    if (wasSignedIn && !authedNow) {
      setError('Your session has expired. Please sign in again to use your account quota.');
      setErrorCta('signin');
      setLoading(false);
      return;
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 95000); // Under Cloudflare's 100s edge limit
    try {
      const res = await fetch('/api/playground/proxy', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          method: 'POST',
          path: '/v1/youtube/transcript/public',
          body: { url },
        }),
        signal: controller.signal,
      });
      clearTimeout(timeoutId);

      // Server may return non-JSON for gateway timeouts (524) or errors — handle that.
      let data: { error?: { code?: string; message?: string }; transcript?: string; title?: string | null; video_id?: string; organized?: string | null } | null = null;
      try {
        data = await res.json();
      } catch {
        if (res.status === 504 || res.status === 524 || res.status === 408) {
          setError('This video is taking longer than expected. Very long videos can take 1–2 minutes — please try again, the second attempt is much faster because we cache the result.');
        } else {
          setError(`Server returned an unexpected response (${res.status}). Please try again.`);
        }
        setLoading(false);
        return;
      }

      if (!res.ok) {
        if (res.status === 402) {
          const available = (data?.error as { details?: { available?: number } } | undefined)?.details?.available;
          setError(
            typeof available === 'number'
              ? `You're out of tokens (${available} left). Top up to keep extracting.`
              : "You're out of tokens. Top up to keep extracting."
          );
          setErrorCta('buy');
        } else if (res.status === 429) {
          const { message, cta } = classify429(data?.error?.code, signedIn === true);
          setError(message);
          setErrorCta(cta);
        } else if (data?.error?.code === 'transcript_unavailable') {
          setError('No transcript available for this video. Make sure captions are enabled on YouTube.');
        } else if (data?.error?.code === 'invalid_video') {
          setError('That doesn\'t look like a valid YouTube URL.');
        } else if (data?.error?.code === 'upstream_unavailable') {
          setError('YouTube is temporarily blocking transcript access for this video. Please try again in a moment.');
        } else {
          setError(data?.error?.message ?? 'Failed to extract transcript. Make sure the video has captions available.');
        }
        setLoading(false);
        return;
      }

      setResult(data as { transcript: string; title: string | null; video_id: string });
      void refreshWallet().then(() => {
        // Announce the new balance so the user sees their token spend register.
        fetch('/api/wallet', { credentials: 'include' })
          .then((r) => r.json())
          .then((d) => {
            const remaining = d?.balance?.available;
            if (typeof remaining === 'number') {
              setJustSpent({ remaining });
              setTimeout(() => setJustSpent(null), 4000);
            }
          })
          .catch(() => { /* non-fatal */ });
      });
    } catch (err) {
      clearTimeout(timeoutId);
      const msg = err instanceof Error ? err.message : String(err);
      if (/abort|timeout/i.test(msg)) {
        setError('The request took too long (over 90 seconds). Very long videos may exceed our gateway limit. Try again — most retries are instant because we cache results.');
      } else {
        setError('Could not reach the server. Check your connection and try again.');
      }
    } finally {
      setLoading(false);
    }
  }

  async function generateOrganized() {
    if (!result) return;
    setGeneratingOrg(true);
    try {
      const res = await fetch('/api/playground/proxy', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          method: 'POST',
          path: '/v1/youtube/transcript/public/organize',
          body: { url },
        }),
      });

      const data = await res.json();

      if (res.status === 402) {
        const available = (data?.error as { details?: { available?: number } } | undefined)?.details?.available;
        setError(
          typeof available === 'number'
            ? `You're out of tokens (${available} left). Top up to organize this transcript.`
            : "You're out of tokens. Top up to organize this transcript."
        );
        setErrorCta('buy');
        setGeneratingOrg(false);
        return;
      }

      if (res.status === 429) {
        const { message, cta } = classify429(data?.error?.code, signedIn === true);
        setError(message);
        setErrorCta(cta);
        setGeneratingOrg(false);
        return;
      }

      if (res.ok && data.organized) {
        setOrganized(data.organized);
        setTab('organized');
        void refreshWallet().then(() => {
          fetch('/api/wallet', { credentials: 'include' })
            .then((r) => r.json())
            .then((d) => {
              const remaining = d?.balance?.available;
              if (typeof remaining === 'number') {
                setJustSpent({ remaining });
                setTimeout(() => setJustSpent(null), 4000);
              }
            })
            .catch(() => { /* non-fatal */ });
        });
      } else if (res.ok && !data.organized) {
        setError('AI organization is temporarily unavailable. Please try again later.');
        setErrorCta(null);
      } else if (data?.error?.message) {
        setError(data.error.message);
        setErrorCta(null);
      }
    } catch {
      setError('Failed to organize transcript. Please try again.');
      setErrorCta(null);
    } finally {
      setGeneratingOrg(false);
    }
  }

  function copy(text: string) {
    navigator.clipboard.writeText(text);
    setCopied(text.slice(0, 20));
    setTimeout(() => setCopied(''), 2000);
  }

  async function handleDownload(format: DownloadFormat) {
    if (!result) return;
    setShowFormats(false);
    setDownloading(true);

    const isOrganized = tab === 'organized' && organized;
    const text = isOrganized ? organized! : result.transcript;
    const title = result.title ?? 'YouTube Transcript';
    const safeName = (result.title ?? result.video_id ?? 'transcript')
      .replace(/[^\w\s-]/g, '').replace(/\s+/g, '_').slice(0, 60) || 'transcript';
    const base = isOrganized ? `${safeName}-organized` : safeName;

    try {
      if (format === 'txt') {
        const content = isOrganized ? stripMarkdown(text) : text;
        saveBlob(new Blob([content], { type: 'text/plain;charset=utf-8' }), `${base}.txt`);
      } else if (format === 'md') {
        const content = isOrganized ? text : `# ${title}\n\n${text}`;
        saveBlob(new Blob([content], { type: 'text/markdown;charset=utf-8' }), `${base}.md`);
      } else if (format === 'srt') {
        saveBlob(new Blob([toSrt(result.transcript)], { type: 'text/plain;charset=utf-8' }), `${safeName}.srt`);
      } else if (format === 'vtt') {
        saveBlob(new Blob([toVtt(result.transcript)], { type: 'text/vtt;charset=utf-8' }), `${safeName}.vtt`);
      } else if (format === 'docx') {
        const blocks = isOrganized
          ? parseMarkdownBlocks(text)
          : [{ type: 'p' as const, text }];
        await downloadDocx(blocks, title, `${base}.docx`);
      } else if (format === 'pdf') {
        const blocks = isOrganized
          ? parseMarkdownBlocks(text)
          : [{ type: 'p' as const, text }];
        await downloadPdf(blocks, title, `${base}.pdf`);
      }
    } finally {
      setDownloading(false);
    }
  }

  const formats = tab === 'organized' && organized ? ORGANIZED_FORMATS : RAW_FORMATS;
  const rawForCopy = tab === 'organized' && organized ? organized : result?.transcript ?? '';

  return (
    <div className="min-h-screen bg-white">
      <section className="relative overflow-hidden px-6 py-20 md:py-28">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-50 via-white to-white" />
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex rounded-xl bg-red-50 p-3 text-red-600">
            <Film className="h-6 w-6" />
          </div>
          <h1 className="mt-6 text-balance text-4xl font-bold tracking-tight text-zinc-900 md:text-5xl lg:text-6xl">
            YouTube Transcript Extractor
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-balance text-lg text-zinc-600">
            Paste a YouTube link and get the full transcript instantly. Organize it with AI, then export
            to Markdown, Word, PDF, SRT, or VTT — no sign-up, no API key.
          </p>
          {walletAvailable === null ? (
            // Auth/wallet still loading or token enforcement is disabled — show the
            // anonymous marketing line so the page isn't empty.
            <p className="mt-3 text-sm text-zinc-400">
              <Zap className="inline h-3.5 w-3.5" /> 5 free transcripts per day. No account needed.
            </p>
          ) : (
            <p
              className={`mt-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium transition-colors ${
                justSpent ? 'bg-amber-50 text-amber-800' : 'bg-emerald-50 text-emerald-700'
              }`}
            >
              <Zap className="h-3.5 w-3.5" />
              {(justSpent?.remaining ?? walletAvailable).toLocaleString()} token{(justSpent?.remaining ?? walletAvailable) === 1 ? '' : 's'} available
              <span className={`ml-1 text-xs font-normal ${justSpent ? 'text-amber-700/70' : 'text-emerald-600/70'}`}>
                {justSpent ? '· just spent 1 token' : '· refreshes monthly'}
              </span>
            </p>
          )}
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="mx-auto max-w-3xl">
          <form onSubmit={handleSubmit} className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="url"
                required
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
                className="flex-1 rounded-xl border border-zinc-300 px-4 py-3.5 text-sm focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-100"
              />
              <button
                type="submit"
                disabled={loading || !url}
                className="flex items-center justify-center gap-2 rounded-xl bg-red-600 px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-red-700 disabled:opacity-50 sm:shrink-0"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Film className="h-4 w-4" />}
                {loading ? 'Extracting...' : 'Get Transcript'}
              </button>
            </div>
            {error && (
              <div className="mt-4 rounded-xl border border-red-100 bg-red-50 p-4">
                <p className="text-sm text-red-700">{error}</p>
                {errorCta === 'signup' && (
                  <Link
                    href="/signup?next=/tools/youtube-transcript"
                    className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-red-700 hover:text-red-800"
                  >
                    Create free account <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
                {errorCta === 'upgrade' && (
                  <Link
                    href="/pricing"
                    className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-red-700 hover:text-red-800"
                  >
                    Upgrade your plan <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
                {errorCta === 'signin' && (
                  <Link
                    href="/login?next=/tools/youtube-transcript"
                    className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-red-700 hover:text-red-800"
                  >
                    Sign in again <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
                {errorCta === 'buy' && (
                  <Link
                    href="/pricing"
                    className="mt-2 inline-flex items-center gap-1.5 text-sm font-medium text-red-700 hover:text-red-800"
                  >
                    Buy tokens <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            )}
          </form>

          {result && (
            <div className="mt-8 rounded-2xl border border-zinc-200 bg-white shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 px-6 py-4">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setTab('raw')}
                    className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                      tab === 'raw' ? 'bg-zinc-100 text-zinc-900' : 'text-zinc-500 hover:text-zinc-700'
                    }`}
                  >
                    <FileText className="h-4 w-4" /> Raw
                  </button>
                  <button
                    onClick={organized ? () => setTab('organized') : generateOrganized}
                    disabled={generatingOrg}
                    className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                      tab === 'organized'
                        ? 'bg-zinc-100 text-zinc-900'
                        : organized
                          ? 'text-zinc-500 hover:text-zinc-700'
                          : 'text-zinc-400 hover:text-zinc-600'
                    }`}
                  >
                    {generatingOrg ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Sparkles className="h-4 w-4" />
                    )}
                    {organized ? 'AI Organized' : generatingOrg ? 'Organizing…' : 'Organize with AI'}
                  </button>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => copy(rawForCopy)}
                    className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-zinc-500 transition-colors hover:bg-zinc-100"
                  >
                    {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                    Copy
                  </button>

                  <div className="relative">
                    <button
                      onClick={() => setShowFormats(!showFormats)}
                      disabled={downloading}
                      className="flex items-center gap-1 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-zinc-800 disabled:opacity-50"
                    >
                      {downloading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Download className="h-3.5 w-3.5" />}
                      Download
                      <ChevronDown className={`h-3 w-3 transition-transform ${showFormats ? 'rotate-180' : ''}`} />
                    </button>
                    {showFormats && (
                      <div className="absolute right-0 top-full z-10 mt-1 w-44 rounded-lg border border-zinc-200 bg-white py-1 shadow-lg">
                        {formats.map((f) => (
                          <button
                            key={f.format}
                            onClick={() => handleDownload(f.format)}
                            className="w-full px-3 py-1.5 text-left text-xs text-zinc-600 transition-colors hover:bg-zinc-50 hover:text-zinc-900"
                          >
                            {f.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {result.title && (
                <div className="border-b border-zinc-100 px-6 py-3">
                  <p className="text-sm font-medium text-zinc-700">{result.title}</p>
                </div>
              )}

              <div className="max-h-[600px] overflow-y-auto p-6">
                {tab === 'organized' && organized ? (
                  <article className="md-output">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>{organized}</ReactMarkdown>
                  </article>
                ) : (
                  <pre className="whitespace-pre-wrap font-mono text-sm leading-relaxed text-zinc-700">
                    {result.transcript}
                  </pre>
                )}
              </div>
            </div>
          )}

          {result && (
            <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-xs text-zinc-400">
              <span>MD — keep formatting in Obsidian, Notion, GitHub</span>
              <span className="text-zinc-300">|</span>
              <span>DOCX — open in Word, Google Docs, Pages</span>
              <span className="text-zinc-300">|</span>
              <span>PDF — share or print</span>
              <span className="text-zinc-300">|</span>
              <span>SRT / VTT — video player subtitles</span>
            </div>
          )}

          {signedIn ? (
            // Signed-in user ran out of tokens (or wants more) — point them at the
            // top-up packs and account page, not at signup they don't need.
            <div className="mt-12 rounded-2xl border border-zinc-200 bg-gradient-to-br from-zinc-50 to-white p-8 text-center">
              <h2 className="text-xl font-bold text-zinc-900">Need more tokens?</h2>
              <p className="mt-2 text-zinc-600">
                Top up with a one-time pack, or upgrade to a higher plan for a bigger monthly allowance.
              </p>
              <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
                <Link
                  href="/pricing"
                  className="rounded-xl bg-zinc-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-800"
                >
                  Buy tokens or upgrade
                </Link>
                <Link
                  href="/account"
                  className="rounded-xl border border-zinc-300 px-6 py-3 text-sm font-semibold text-zinc-700 transition-colors hover:border-zinc-400 hover:text-zinc-900"
                >
                  View account
                </Link>
              </div>
            </div>
          ) : (
            <div className="mt-12 rounded-2xl border border-zinc-200 bg-gradient-to-br from-zinc-50 to-white p-8 text-center">
              <h2 className="text-xl font-bold text-zinc-900">Need more than 5 transcripts per day?</h2>
              <p className="mt-2 text-zinc-600">
                Create a free account and get 25 transcripts per month, SRT/VTT export, AI organization, and full API access.
              </p>
              <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
                <Link
                  href="/signup?next=/tools/youtube-transcript"
                  className="rounded-xl bg-zinc-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-zinc-800"
                >
                  Create Free Account
                </Link>
                <Link
                  href="/products/youtube"
                  className="rounded-xl border border-zinc-300 px-6 py-3 text-sm font-semibold text-zinc-700 transition-colors hover:border-zinc-400 hover:text-zinc-900"
                >
                  View API Docs
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
