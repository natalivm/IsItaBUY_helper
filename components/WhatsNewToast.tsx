// The "What's New" notice, split from the drawer it opens.
//
// A first-time visitor sees this on the landing page, so whatever module it lives in is
// fetched on first paint. In ReleaseNotesPanel.tsx that meant the drawer's `cn` import and
// with it tailwind-merge — 27 KB for a notice that uses neither.
//
// One line, not a card. The card version held the whole summary paragraph and a full-width
// button, and on a phone it covered about a third of the screen — the landing page's
// "Hottest setups" heading and the ledger's first rows — on the first visit, which is the
// worst moment to hide them. The summary is still there on hover and in the drawer.
import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { X, Sparkles } from 'lucide-react';
import { LATEST_SUMMARY } from './releaseNotes';

interface ToastProps {
  onView: () => void;
  onDismiss: () => void;
}

export const WhatsNewToast: React.FC<ToastProps> = ({ onView, onDismiss }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <motion.div
      role="status"
      initial={{ y: 40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', damping: 25, stiffness: 300 }}
      className="fixed bottom-3 left-3 right-3 z-50 max-w-sm mx-auto"
    >
      <div className="flex items-center gap-2 bg-surface-deep/95 backdrop-blur-lg border border-slate-700/60 rounded-full pl-3 pr-1.5 py-1.5 shadow-lg">
        <Sparkles className="w-4 h-4 text-amber-400 flex-shrink-0" aria-hidden="true" />
        <button
          onClick={onView}
          title={LATEST_SUMMARY}
          className="flex-1 min-w-0 text-left text-sm text-slate-100 truncate"
        >
          <span className="font-semibold">What's new</span>
          <span className="text-slate-400"> · {LATEST_SUMMARY}</span>
        </button>
        <button
          onClick={onView}
          className="flex-shrink-0 px-3 py-1 rounded-full bg-amber-500 hover:bg-amber-500/90 text-slate-950 text-xs font-bold"
        >
          See
        </button>
        <button
          onClick={onDismiss}
          className="flex-shrink-0 p-1.5 text-slate-500 hover:text-slate-300 transition-colors"
          aria-label="Dismiss what's new"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
};
