import { useState } from 'react';
import { ArrowRight, Bookmark, Check, Compass, CornerDownRight, ExternalLink, Sparkles } from 'lucide-react';
import { CATEGORIES, DECISION_SCENARIOS } from '../data/categories';
import { ACCENT_STYLES, formatCategoryNumber } from '../lib/accents';
import { CategoryItem, ToolItem } from '../types/aiStack';

interface DecisionHelperProps {
  bookmarkedIds: Set<string>;
  onToggleBookmark: (tool: ToolItem, category: CategoryItem) => void;
  onJumpToCategory: (categoryId: string) => void;
  onOpenInsights: (category: CategoryItem, focusedToolId?: string) => void;
}

export function DecisionHelper({
  bookmarkedIds,
  onToggleBookmark,
  onJumpToCategory,
  onOpenInsights,
}: DecisionHelperProps) {
  const [selectedId, setSelectedId] = useState<string>(DECISION_SCENARIOS[0].id);

  const activeScenario =
    DECISION_SCENARIOS.find((s) => s.id === selectedId) ?? DECISION_SCENARIOS[0];
  const matchedCategory = CATEGORIES.find((c) => c.id === activeScenario.categoryId);
  const matchedTool = matchedCategory?.tools.find((t) => t.id === activeScenario.recommendedToolId);
  const accent = matchedCategory ? ACCENT_STYLES[matchedCategory.accent] : ACCENT_STYLES.blue;
  const isBookmarked = matchedTool ? bookmarkedIds.has(matchedTool.id) : false;
  const directUrl = activeScenario.recommendedToolUrl ?? matchedTool?.url;

  return (
    <section
      id="decision-helper"
      aria-labelledby="decision-helper-heading"
      className="border-t border-slate-200 dark:border-slate-800/80 bg-white dark:bg-[#0E1420]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400">
              <Compass className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Quick Decision Helper</span>
            </p>
            <h2
              id="decision-helper-heading"
              className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 text-balance"
            >
              Which Tool Should I Use?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400">
              Pick a real-world scenario below to see the winning tool, the trade-off behind it, and what to pair it with.
            </p>
          </div>
        </div>

        {/* Scenario buttons */}
        <div
          role="tablist"
          aria-label="Quick decision scenarios"
          className="flex flex-wrap gap-2 mb-6"
        >
          {DECISION_SCENARIOS.map((scenario) => {
            const isActive = scenario.id === activeScenario.id;
            return (
              <button
                key={scenario.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setSelectedId(scenario.id)}
                className={`px-3.5 py-2 rounded-lg border text-xs sm:text-sm font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                  isActive
                    ? 'bg-blue-600 border-blue-600 text-white dark:bg-blue-500 dark:border-blue-500 dark:text-white'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300 hover:text-slate-900 dark:bg-[#131B2C] dark:border-slate-800 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:text-white'
                }`}
              >
                {scenario.label}
              </button>
            );
          })}
        </div>

        {/* Recommendation Spotlight Panel */}
        <div
          role="tabpanel"
          key={activeScenario.id}
          className="animate-fade-in rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-[#111827] overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-slate-800">
            {/* Left: Primary Match */}
            <div className="lg:col-span-5 p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  “{activeScenario.question}”
                </p>

                <div className="mt-5">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>Best Match</span>
                    {matchedCategory && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className={`font-medium ${accent.subtleText}`}>
                          <span className="font-mono tabular-nums mr-1">
                            {formatCategoryNumber(matchedCategory.number)}
                          </span>
                          {matchedCategory.title}
                        </span>
                      </>
                    )}
                  </div>

                  <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
                    {activeScenario.recommendedToolName}
                  </h3>

                  <p className="mt-2 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300">
                    {activeScenario.pricingNote}
                  </p>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex flex-wrap items-center gap-2.5">
                {directUrl && (
                  <a
                    href={directUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 text-white hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    <span>Open Tool</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-85" aria-hidden="true" />
                  </a>
                )}

                {matchedTool && matchedCategory && (
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(matchedTool, matchedCategory)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                      isBookmarked
                        ? 'bg-emerald-600 text-white hover:bg-emerald-500'
                        : 'border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 hover:border-blue-500/60 dark:hover:border-blue-400/50'
                    }`}
                  >
                    {isBookmarked ? (
                      <>
                        <Check className="w-4 h-4" aria-hidden="true" />
                        <span>In My Stack</span>
                      </>
                    ) : (
                      <>
                        <Bookmark className="w-4 h-4" aria-hidden="true" />
                        <span>Add to Stack</span>
                      </>
                    )}
                  </button>
                )}

                {matchedCategory && (
                  <>
                    <button
                      type="button"
                      onClick={() => onOpenInsights(matchedCategory, matchedTool?.id)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 hover:border-blue-500/60 dark:hover:border-blue-400/50 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                    >
                      <span>View Insights</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onJumpToCategory(matchedCategory.id)}
                      className="inline-flex items-center gap-1 px-2 py-2 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
                    >
                      <span>Show in Grid</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Right: Reasoning, Alternative & Practical Tip */}
            <div className="lg:col-span-7 p-6 sm:p-7 flex flex-col justify-center gap-5 bg-white/60 dark:bg-slate-900/35">
              <div>
                <h4 className="text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
                  Why it wins
                </h4>
                <p className="mt-2 text-sm sm:text-[15px] text-slate-800 dark:text-slate-200 leading-relaxed max-w-2xl">
                  {activeScenario.reason}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-200/80 dark:border-slate-800">
                {activeScenario.alternativeTool && (
                  <div className="flex items-start gap-2.5">
                    <CornerDownRight
                      className="w-4 h-4 text-slate-400 dark:text-slate-500 mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                        Alternative / Pair with
                      </p>
                      <p className="mt-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-snug">
                        {activeScenario.alternativeTool}
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-2.5">
                  <Sparkles
                    className="w-4 h-4 text-amber-500 dark:text-amber-400 mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      Workflow Tip
                    </p>
                    <p className="mt-1 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-snug">
                      {activeScenario.tip}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
