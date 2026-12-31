import { useEffect, useRef, useState } from 'react';
import { Bookmark, Check, Copy, ExternalLink, Star, Trash2, X } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { formatCategoryNumber } from '../lib/accents';
import { StackEntry } from '../types/aiStack';

const TOOL_URL_MAP = new Map<string, string>();
for (const cat of CATEGORIES) {
  for (const tool of cat.tools) {
    if (tool.url) {
      TOOL_URL_MAP.set(tool.id, tool.url);
    }
  }
}

interface StackDrawerProps {
  isOpen: boolean;
  entries: StackEntry[];
  onClose: () => void;
  onRemoveEntry: (toolId: string) => void;
  onClearAll: () => void;
  onLoadRecommended: () => void;
}

export function StackDrawer({
  isOpen,
  entries,
  onClose,
  onRemoveEntry,
  onClearAll,
  onLoadRecommended,
}: StackDrawerProps) {
  const [copied, setCopied] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) {
      setConfirmClear(false);
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Group entries by category order
  const sortedEntries = [...entries].sort(
    (a, b) => a.categoryNumber - b.categoryNumber || a.toolName.localeCompare(b.toolName)
  );

  const grouped = sortedEntries.reduce<Record<string, { title: string; number: number; items: StackEntry[] }>>(
    (acc, entry) => {
      if (!acc[entry.categoryId]) {
        acc[entry.categoryId] = {
          title: entry.categoryTitle,
          number: entry.categoryNumber,
          items: [],
        };
      }
      acc[entry.categoryId].items.push(entry);
      return acc;
    },
    {}
  );

  const handleCopyStack = async () => {
    if (sortedEntries.length === 0) return;

    const lines = [
      `My AI Tool Stack (${sortedEntries.length} tools)`,
      '========================================',
      '',
      ...Object.values(grouped)
        .sort((a, b) => a.number - b.number)
        .flatMap((group) => [
          `${formatCategoryNumber(group.number)}. ${group.title}`,
          ...group.items.map((item) => {
            const url = item.url ?? TOOL_URL_MAP.get(item.toolId);
            return `   - ${item.toolName}${item.isTopPick ? ' [Top Pick]' : ''} (${item.tierLabel})${url ? ` — ${url}` : ''}`;
          }),
          '',
        ]),
    ];

    const text = lines.join('\n').trim();

    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback for restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 dark:bg-black/70 backdrop-blur-xs animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="stack-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <aside className="animate-drawer-in w-full max-w-md h-full flex flex-col bg-white dark:bg-[#0F1522] border-l border-slate-200 dark:border-slate-800 shadow-2xl">
        {/* Drawer Header */}
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <Bookmark className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" aria-hidden="true" />
            <h2
              id="stack-drawer-title"
              className="font-display text-lg font-bold text-slate-900 dark:text-slate-50 truncate"
            >
              My AI Stack
            </h2>
            <span className="font-mono text-xs font-semibold tabular-nums text-slate-500 dark:text-slate-400">
              ({entries.length})
            </span>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close My AI Stack drawer"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {entries.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
              <div className="w-12 h-12 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 flex items-center justify-center mb-4">
                <Bookmark className="w-5 h-5 text-slate-400 dark:text-slate-500" aria-hidden="true" />
              </div>
              <h3 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                Your stack is empty
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 max-w-xs leading-relaxed">
                Bookmark tools from any category card, comparison table, or insights modal. Everything saves automatically in your browser.
              </p>
              <button
                type="button"
                onClick={onLoadRecommended}
                className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 text-white dark:bg-blue-600 dark:hover:bg-blue-500 hover:bg-slate-800 text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <Star className="w-4 h-4" aria-hidden="true" />
                <span>Load Team Top Picks</span>
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Saved locally in your browser. Copy a clean summary anytime to share with your team.
              </p>

              {Object.values(grouped)
                .sort((a, b) => a.number - b.number)
                .map((group) => (
                  <div key={group.title} className="space-y-2">
                    <div className="flex items-baseline gap-2 border-b border-slate-100 dark:border-slate-800/80 pb-1.5">
                      <span className="font-mono text-[11px] font-semibold tabular-nums text-slate-400 dark:text-slate-500">
                        {formatCategoryNumber(group.number)}
                      </span>
                      <h3 className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                        {group.title}
                      </h3>
                    </div>

                    <ul className="space-y-1.5">
                      {group.items.map((item) => (
                        <li
                          key={item.toolId}
                          className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5">
                              {item.isTopPick && (
                                <Star
                                  className="w-3 h-3 text-amber-500 dark:text-amber-400 fill-amber-500 dark:fill-amber-400 shrink-0"
                                  aria-label="Top Pick"
                                />
                              )}
                              <span className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                                {item.toolName}
                              </span>
                            </div>
                            <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400 truncate">
                              {item.tierLabel}
                              {item.isTopPick ? ' · Team Top Pick' : ''}
                            </p>
                          </div>

                          <div className="flex items-center gap-1 shrink-0">
                            {(item.url ?? TOOL_URL_MAP.get(item.toolId)) && (
                              <a
                                href={item.url ?? TOOL_URL_MAP.get(item.toolId)}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Open ${item.toolName} in browser`}
                                title={`Open ${item.toolName}`}
                                className="p-1.5 rounded-md text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-500/10 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                              >
                                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                              </a>
                            )}
                            <button
                              type="button"
                              onClick={() => onRemoveEntry(item.toolId)}
                              aria-label={`Remove ${item.toolName} from My AI Stack`}
                              className="p-1.5 rounded-md text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="px-5 py-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 space-y-2.5 shrink-0">
          <button
            type="button"
            disabled={entries.length === 0}
            onClick={handleCopyStack}
            className={`w-full inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
              entries.length === 0
                ? 'bg-slate-200 text-slate-400 dark:bg-slate-800 dark:text-slate-500 cursor-not-allowed'
                : copied
                  ? 'bg-emerald-600 text-white cursor-pointer'
                  : 'bg-slate-900 text-white hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 cursor-pointer'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>Copied My Stack to Clipboard</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" aria-hidden="true" />
                <span>Copy My Stack</span>
              </>
            )}
          </button>

          {entries.length > 0 && (
            <div className="flex items-center justify-between gap-2 pt-0.5">
              {confirmClear ? (
                <div className="flex items-center justify-between w-full gap-2 text-xs">
                  <span className="text-rose-600 dark:text-rose-400 font-medium">
                    Remove all {entries.length} tools?
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setConfirmClear(false)}
                      className="px-2.5 py-1 rounded border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onClearAll();
                        setConfirmClear(false);
                      }}
                      className="px-2.5 py-1 rounded bg-rose-600 text-white hover:bg-rose-500 font-medium cursor-pointer"
                    >
                      Clear All
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={onLoadRecommended}
                    className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                  >
                    + Add Top Picks
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmClear(true)}
                    className="text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 cursor-pointer"
                  >
                    Clear stack
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
