// The rules open in a dialog from the panel header (the prices sit in the panel itself:
// see PriceLadder in panels.tsx), so the prose does not push the chart down the page.
//
// A modal has three duties the first version only partly met: focus goes into it, stays
// in it, and comes back to the button that opened it however it closes. Focus used to
// return only on Escape -- Done and a click on the backdrop left it on <body>, so a
// keyboard user was dropped at the top of a 191-row ledger -- and Tab walked straight out
// of the dialog into the page behind it.
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

const FOCUSABLE = 'a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])';

const PricesRules: React.FC<{ label?: string; children: React.ReactNode }> = ({ label = 'Rules', children }) => {
  const [open, setOpen] = useState(false);
  const card = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    // After the dialog unmounts, so focus does not land on something about to vanish.
    requestAnimationFrame(() => trigger.current?.focus());
  }, []);

  useEffect(() => {
    if (!open) return;
    card.current?.focus();
    const root = document.documentElement;
    const overflow = root.style.overflow;
    root.style.overflow = 'hidden';                 // the page behind does not scroll
    // Capture phase: Escape closes this dialog without also closing the row behind it.
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        close();
        return;
      }
      if (e.key !== 'Tab' || !card.current) return;
      const items = Array.from(card.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (!items.length) { e.preventDefault(); return; }
      const first = items[0], last = items[items.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || active === card.current)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && active === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey, true);
    return () => {
      document.removeEventListener('keydown', onKey, true);
      root.style.overflow = overflow;
    };
  }, [open, close]);

  // Into the .pbw root rather than <body>: the dialog keeps the page's theme
  // variables, and sits outside the ledger's clipped box.
  const host = typeof document === 'undefined' ? null : document.querySelector('.pbw');

  return (
    <>
      <button ref={trigger} type="button" className="pr-btn" aria-haspopup="dialog"
        onClick={e => { e.stopPropagation(); setOpen(true); }}>
        Rules
      </button>
      {open && host && createPortal(
        <div className="pr-modal" onClick={close}>
          <div ref={card} className="pr-card" role="dialog" aria-modal="true" aria-label={label} tabIndex={-1}
            onClick={e => e.stopPropagation()}>
            <div className="pr-top">
              <h2>{label}</h2>
              <button type="button" className="pr-done" onClick={close}>Done</button>
            </div>
            <div className="pr-grid">{children}</div>
          </div>
        </div>, host)}
    </>
  );
};

export default PricesRules;
