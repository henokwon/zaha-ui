'use client';
import { useEffect, useState } from 'react';

export default function CopyCode({ code }: { code: string }) {
  const [status, setStatus] = useState('Copy code');
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  async function copy() {
    try {
      if (!navigator.clipboard) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(code);
      setStatus('Copied');
    } catch {
      setStatus('Select code to copy');
    }
  }
  return <div className="docs-code"><div className="docs-code-top"><span>EXAMPLE / TSX</span><button type="button" disabled={!ready} onClick={copy} aria-label="Copy example code">{status}</button></div><pre><code>{code}</code></pre><span className="docs-copy-status" role="status" aria-live="polite">{status === 'Copy code' ? '' : status}</span></div>;
}