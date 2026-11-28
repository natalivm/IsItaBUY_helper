// Shown when a new build is waiting (see pwa.ts): new prices or setups are published, and
// the page stays as it is until the reader chooses to reload.
import React, { useState } from 'react';
import { RefreshCw, X } from 'lucide-react';
import { useUpdateWaiting, reloadIntoUpdate } from '../pwa';

const RefreshPrompt: React.FC = () => {
  const waiting = useUpdateWaiting();
  const [dismissed, setDismissed] = useState(false);
  if (!waiting || dismissed) return null;
  return (
    <div role="status" className="fixed top-3 left-3 right-3 z-[70] max-w-sm mx-auto">
      <div className="flex items-center gap-2 bg-surface-deep/95 backdrop-blur-lg border border-slate-700/60 rounded-full pl-3 pr-1.5 py-1.5 shadow-lg text-sm text-slate-100">
        <RefreshCw className="w-4 h-4 text-emerald-400 flex-shrink-0" aria-hidden="true" />
        <span className="flex-1 min-w-0 truncate">New prices are available</span>
        <button
          onClick={reloadIntoUpdate}
          className="flex-shrink-0 px-3 py-1 rounded-full bg-emerald-500 hover:bg-emerald-500/90 text-slate-950 text-xs font-bold"
        >
          Refresh
        </button>
        <button
          onClick={() => setDismissed(true)}
          className="flex-shrink-0 p-1.5 text-slate-500 hover:text-slate-300"
          aria-label="Not now"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default RefreshPrompt;
