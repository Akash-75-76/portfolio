'use client';
import { useRef, useState } from 'react';
import { ArrowSquareOut, FilePdf, MagnifyingGlassPlus, X } from '@phosphor-icons/react';
import type { About } from '@/lib/types';

/** Certificates and letters as papers on the wall. Choosing one opens it large. */
export function Papers({ papers }: { papers: About['certificates'] }) {
  const box = useRef<HTMLDialogElement>(null);
  const [at, choose] = useState(0);
  const paper = papers[at];
  return (
    <>
      <ul className="papers" data-see="">
        {papers.map((p, i) => (
          <li key={p.name} className="paper">
            {p.image && (
              <button type="button" onClick={() => { choose(i); box.current?.showModal(); }} aria-label={`Open ${p.name}`}>
                <img src={p.image} alt="" loading="lazy" />
                <span className="paper-look"><MagnifyingGlassPlus size={22} weight="bold" aria-hidden />View</span>
              </button>
            )}
            <h3>{p.name}</h3>
            <p>{p.detail}</p>
          </li>
        ))}
      </ul>
      <dialog ref={box} className="viewer" aria-label={paper?.name} onClick={(e) => { if (e.target === e.currentTarget) box.current?.close(); }}>
        {paper && (
          <div className="viewer-in">
            <div className="viewer-bar">
              <h3>{paper.name}</h3>
              <button type="button" className="viewer-close" onClick={() => box.current?.close()} aria-label="Close"><X size={24} weight="bold" aria-hidden /></button>
            </div>
            {paper.image && <div className="viewer-page"><img src={paper.image} alt={`${paper.name}. ${paper.detail}`} /></div>}
            <p className="viewer-links">
              {paper.file && <a className="btn btn-yellow btn-small" href={paper.file} target="_blank" rel="noopener"><FilePdf size={20} weight="fill" aria-hidden />Open PDF</a>}
              {paper.url && <a className="link" href={paper.url} target="_blank" rel="noopener"><ArrowSquareOut size={19} weight="bold" aria-hidden />Check it at the source</a>}
            </p>
          </div>
        )}
      </dialog>
    </>
  );
}
