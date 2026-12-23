'use client';
import { useState } from 'react';
import { Check, Copy } from '@phosphor-icons/react/dist/ssr';

export function CopyEmail({ email }: { email: string }) {
  const [done, setDone] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setDone(true);
      setTimeout(() => setDone(false), 2500);
    } catch { /* The address is on the page as text, so it can still be selected. */ }
  }
  return (
    <button type="button" className="btn btn-ghost" onClick={copy}>
      {done ? <Check size={20} aria-hidden /> : <Copy size={20} aria-hidden />}
      <span aria-live="polite">{done ? 'Email copied' : 'Copy email'}</span>
    </button>
  );
}
