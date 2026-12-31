import { useEffect, useRef } from 'react';
import {
  ArrowRight,
  Bookmark,
  Check,
  ExternalLink,
  Minus,
  Plus,
  Star,
  X,
} from 'lucide-react';
import { ACCENT_STYLES, CATEGORY_ICONS, formatCategoryNumber } from '../lib/accents';
import { CategoryItem, ToolItem } from '../types/aiStack';
import { StudyFlowDiagram } from './StudyFlowDiagram';

interface InsightsModalProps {
  category: CategoryItem | null;
  focusedToolId?: string;
  bookmarkedIds: Set<string>;
  onToggleBookmark: (tool: ToolItem, category: CategoryItem) => void;
  onClose: () => void;
}

export function InsightsModal({
  category,
  focusedToolId,
  bookmarkedIds,
  onToggleBookmark,
  onClose,
}: InsightsModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const focusedToolRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!category) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    // Move focus to close button for keyboard accessibility
    closeButtonRef.current?.focus();

    // Scroll focused tool into view if one was clicked
    if (focusedToolId) {
      requestAnimationFrame(() => {
        focusedToolRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    }

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [category, focusedToolId, onClose]);

  if (!category) return null;

  const Icon = CATEGORY_ICONS[category.icon];
  const accent = ACCENT_STYLES[category.accent];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/65 dark:bg-black/75 backdrop-blur-xs animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="insights-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="animate-modal-in relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1522] shadow-2xl overflow-hidden">
        {/* Sticky Modal Header */}
        <div className="flex items-start gap-4 px-5 sm:px-7 py-5 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1522] shrink-0">
          <div
            className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 ${accent.iconBox}`}
            aria-hidden="true"
          >
            <Icon className="w-5 h-5" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline gap-2.5 flex-wrap">
              <span className={`font-mono text-xs font-semibold tabular-nums ${accent.numText}`}>
                Category {formatCategoryNumber(category.number)}
              </span>
              <span aria-hidden="true" className="text-slate-300 dark:text-slate-700 text-xs">
                ·
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                4 tools reviewed
              </span>
            </div>
            <h2
              id="insights-modal-title"
              className="mt-1 font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-50 tracking-tight"
            >
              {category.title}
            </h2>
            <p className="mt-0.5 text-sm text-slate-600 dark:text-slate-400">
              {category.summary}
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close insights modal"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-6 space-y-6">
          {/* Production Verdict & Workflow Advice */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pb-6 border-b border-slate-200 dark:border-slate-800">
            <div>
              <h3 className="text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
                Production Verdict
              </h3>
              <p className="mt-2 text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                {category.productionVerdict}
              </p>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
                Team Workflow Advice
              </h3>
              <p className="mt-2 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {category.workflowAdvice}
              </p>
            </div>
          </div>

          {/* Color-coded Study Flow Chart (How it works & For what purpose) */}
          <div className="pb-6 border-b border-slate-200 dark:border-slate-800">
            <h3 className="text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400 mb-3">
              Study Flow Chart — How It Works &amp; Purpose
            </h3>
            <StudyFlowDiagram
              studyFlow={category.studyFlow}
              accent={category.accent}
              mode="full"
            />
          </div>

          {/* Pipeline strip for Local LLMs */}
          {category.isPipeline && (
            <div className="pb-6 border-b border-slate-200 dark:border-slate-800">
              <h3 className="text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400 mb-3">
                4-Step Open-Source Pipeline
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                {category.tools.map((stepTool, idx) => (
                  <div
                    key={stepTool.id}
                    className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60"
                  >
                    <span className="font-mono text-xs font-semibold tabular-nums text-blue-600 dark:text-blue-400 shrink-0">
                      0{idx + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
                        {stepTool.name}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        {idx === 0
                          ? 'Discover & download'
                          : idx === 1
                            ? 'Local CLI run'
                            : idx === 2
                              ? 'Visual model test'
                              : 'GPU prod serving'}
                      </p>
                    </div>
                    {idx < category.tools.length - 1 && (
                      <ArrowRight
                        className="hidden lg:block w-3.5 h-3.5 text-slate-300 dark:text-slate-600 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Extra notes callouts if any */}
          {category.extraNotes && category.extraNotes.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
              {category.extraNotes.map((note) => (
                <div
                  key={note.label}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-800"
                >
                  <p className="text-xs font-semibold text-amber-700 dark:text-amber-400">
                    {note.label}
                  </p>
                  <p className="mt-1 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {note.text}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Detailed Tool Breakdown */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
              Tool-by-Tool Breakdown
            </h3>

            <div className="divide-y divide-slate-200 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
              {category.tools.map((tool) => {
                const isBookmarked = bookmarkedIds.has(tool.id);
                const isFocused = tool.id === focusedToolId;

                return (
                  <div
                    key={tool.id}
                    ref={isFocused ? focusedToolRef : undefined}
                    className={`p-5 transition-colors ${
                      isFocused
                        ? 'bg-blue-50/70 dark:bg-blue-500/[0.08]'
                        : 'bg-white dark:bg-[#111827]'
                    }`}
                  >
                    {/* Tool Row Header */}
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                          {tool.pipelineStep && (
                            <span className="font-mono text-xs font-semibold tabular-nums text-slate-500 dark:text-slate-400">
                              Step {tool.pipelineStep}
                            </span>
                          )}
                          <h4 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                            {tool.name}
                          </h4>
                          {tool.isTopPick && (
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600 dark:text-amber-400">
                              <Star className="w-3.5 h-3.5 fill-amber-500 dark:fill-amber-400" aria-hidden="true" />
                              <span>{tool.topPickTag ?? 'Top Pick'}</span>
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                          {tool.role}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        {tool.url && (
                          <a
                            href={tool.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 h-9 px-3.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:border-blue-500/60 hover:text-blue-600 dark:hover:border-blue-400/50 dark:hover:text-blue-300 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                          >
                            <span>Open Site</span>
                            <ExternalLink className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
                          </a>
                        )}

                        <button
                          type="button"
                          onClick={() => onToggleBookmark(tool, category)}
                          aria-pressed={isBookmarked}
                          className={`inline-flex items-center justify-center gap-1.5 h-9 px-3.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                            isBookmarked
                              ? 'bg-blue-600 text-white hover:bg-blue-500'
                              : 'bg-slate-900 text-white hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500'
                          }`}
                        >
                          {isBookmarked ? (
                            <>
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>In My Stack</span>
                            </>
                          ) : (
                            <>
                              <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Add to My Stack</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Pricing / Hosting line */}
                    <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600 dark:text-slate-400">
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        {tool.tierLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{tool.pricingHosting}</span>
                    </div>

                    {/* Pros & Cons two-column split */}
                    <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-slate-100 dark:border-slate-800/80">
                      <div>
                        <p className="text-[11px] font-semibold tracking-wide text-emerald-700 dark:text-emerald-400 mb-1.5">
                          Pros
                        </p>
                        <ul className="space-y-1.5">
                          {tool.pros.map((pro) => (
                            <li
                              key={pro}
                              className="flex items-start gap-2 text-xs sm:text-[13px] text-slate-700 dark:text-slate-300 leading-snug"
                            >
                              <Plus
                                className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0"
                                aria-hidden="true"
                              />
                              <span>{pro}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <p className="text-[11px] font-semibold tracking-wide text-rose-700 dark:text-rose-400 mb-1.5">
                          Cons &amp; Trade-offs
                        </p>
                        <ul className="space-y-1.5">
                          {tool.cons.map((con) => (
                            <li
                              key={con}
                              className="flex items-start gap-2 text-xs sm:text-[13px] text-slate-700 dark:text-slate-300 leading-snug"
                            >
                              <Minus
                                className="w-3.5 h-3.5 text-rose-500 dark:text-rose-400 mt-0.5 shrink-0"
                                aria-hidden="true"
                              />
                              <span>{con}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Best For plain typographic metadata */}
                    <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-medium text-slate-700 dark:text-slate-300">Best for: </span>
                      {tool.useCases.join(' · ')}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 sm:px-7 py-3.5 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 flex items-center justify-between gap-4 shrink-0">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Press <kbd className="font-mono px-1.5 py-0.5 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-[10px]">ESC</kbd> to close
          </p>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
