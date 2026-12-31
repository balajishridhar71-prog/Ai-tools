import { ArrowUpRight, Bookmark, Check, ExternalLink, Star } from 'lucide-react';
import { ACCENT_STYLES, formatCategoryNumber } from '../lib/accents';
import { CategoryItem, ToolItem } from '../types/aiStack';

interface ComparisonTableProps {
  categories: Array<{
    category: CategoryItem;
    visibleTools: ToolItem[];
  }>;
  bookmarkedIds: Set<string>;
  onToggleBookmark: (tool: ToolItem, category: CategoryItem) => void;
  onOpenInsights: (category: CategoryItem, focusedToolId?: string) => void;
}

export function ComparisonTable({
  categories,
  bookmarkedIds,
  onToggleBookmark,
  onOpenInsights,
}: ComparisonTableProps) {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 text-[11px] font-semibold tracking-wide text-slate-500 dark:text-slate-400">
              <th scope="col" className="py-3 pl-4 pr-2 w-12 font-mono">
                #
              </th>
              <th scope="col" className="py-3 px-3 w-44">
                Category
              </th>
              <th scope="col" className="py-3 px-3 w-52">
                Tool
              </th>
              <th scope="col" className="py-3 px-3 w-32">
                Pick &amp; Tier
              </th>
              <th scope="col" className="py-3 px-3">
                Role &amp; Production Fit
              </th>
              <th scope="col" className="py-3 px-2 w-24 text-center">
                Launch
              </th>
              <th scope="col" className="py-3 px-2 w-24 text-center">
                Stack
              </th>
              <th scope="col" className="py-3 pl-2 pr-4 w-24 text-right">
                Details
              </th>
            </tr>
          </thead>
          <tbody>
            {categories.map(({ category, visibleTools }, catIdx) => {
              const accent = ACCENT_STYLES[category.accent];
              return visibleTools.map((tool, toolIdx) => {
                const isFirstInCategory = toolIdx === 0;
                const isBookmarked = bookmarkedIds.has(tool.id);
                const needsGroupDivider = isFirstInCategory && catIdx > 0;

                return (
                  <tr
                    key={tool.id}
                    className={`transition-colors ${accent.rowTint} ${
                      needsGroupDivider
                        ? 'border-t-2 border-slate-200 dark:border-slate-700/80'
                        : 'border-t border-slate-200/50 dark:border-slate-800/60'
                    }`}
                  >
                    <td className="py-2.5 pl-4 pr-2 align-top">
                      {isFirstInCategory ? (
                        <span className={`font-mono text-xs font-semibold tabular-nums ${accent.numText}`}>
                          {formatCategoryNumber(category.number)}
                        </span>
                      ) : null}
                    </td>

                    <td className="py-2.5 px-3 align-top">
                      {isFirstInCategory ? (
                        <div>
                          <button
                            type="button"
                            onClick={() => onOpenInsights(category)}
                            className="font-display text-sm font-semibold text-slate-900 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 text-left transition-colors cursor-pointer"
                          >
                            {category.title}
                          </button>
                          <p className="text-xs text-slate-500 dark:text-slate-400 leading-snug mt-0.5 line-clamp-2">
                            {category.summary}
                          </p>
                        </div>
                      ) : (
                        <span className="sr-only">{category.title}</span>
                      )}
                    </td>

                    <td className="py-2.5 px-3 align-top">
                      <button
                        type="button"
                        onClick={() => onOpenInsights(category, tool.id)}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-900 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 text-left transition-colors cursor-pointer"
                      >
                        {tool.pipelineStep && (
                          <span className="font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                            {tool.pipelineStep}.
                          </span>
                        )}
                        <span>{tool.name}</span>
                      </button>
                    </td>

                    <td className="py-2.5 px-3 align-top">
                      <div className="flex flex-col gap-0.5 text-xs">
                        {tool.isTopPick ? (
                          <span className="inline-flex items-center gap-1 font-semibold text-amber-600 dark:text-amber-400 whitespace-nowrap">
                            <Star className="w-3 h-3 fill-amber-500 dark:fill-amber-400" aria-hidden="true" />
                            <span>Top Pick</span>
                          </span>
                        ) : (
                          <span className="text-slate-400 dark:text-slate-500">—</span>
                        )}
                        <span className="text-slate-500 dark:text-slate-400 whitespace-nowrap">
                          {tool.tierLabel}
                        </span>
                      </div>
                    </td>

                    <td className="py-2.5 px-3 align-top text-xs sm:text-[13px] text-slate-700 dark:text-slate-300 leading-relaxed max-w-md">
                      {tool.role}
                    </td>

                    <td className="py-2.5 px-2 align-top text-center">
                      {tool.url ? (
                        <a
                          href={tool.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${tool.name} in browser`}
                          className="inline-flex items-center justify-center gap-1 h-8 px-2.5 rounded-md border border-slate-300/80 dark:border-slate-700 bg-white/85 dark:bg-slate-900/85 text-xs font-medium text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-500/50 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                        >
                          <span>Open</span>
                          <ExternalLink className="w-3 h-3 opacity-75" aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="text-xs text-slate-400 dark:text-slate-500">Internal</span>
                      )}
                    </td>

                    <td className="py-2.5 px-2 align-top text-center">
                      <button
                        type="button"
                        onClick={() => onToggleBookmark(tool, category)}
                        aria-label={isBookmarked ? `Remove ${tool.name} from stack` : `Add ${tool.name} to stack`}
                        aria-pressed={isBookmarked}
                        className={`inline-flex items-center justify-center gap-1 h-8 px-2.5 rounded-md border text-xs font-medium transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                          isBookmarked
                            ? 'bg-blue-50 border-blue-500/40 text-blue-700 dark:bg-blue-500/15 dark:border-blue-400/40 dark:text-blue-300'
                            : 'bg-white/85 border-slate-300/80 text-slate-600 hover:text-slate-900 hover:border-slate-400 dark:bg-slate-900/85 dark:border-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
                        }`}
                      >
                        {isBookmarked ? (
                          <>
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Saved</span>
                          </>
                        ) : (
                          <>
                            <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Save</span>
                          </>
                        )}
                      </button>
                    </td>

                    <td className="py-2.5 pl-2 pr-4 align-top text-right">
                      <button
                        type="button"
                        onClick={() => onOpenInsights(category, tool.id)}
                        className="inline-flex items-center gap-1 h-8 px-2 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap cursor-pointer rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                      >
                        <span>Insights</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </td>
                  </tr>
                );
              });
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
