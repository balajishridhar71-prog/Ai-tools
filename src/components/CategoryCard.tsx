import { ArrowRight, Bookmark, Check, ExternalLink, Star } from 'lucide-react';
import { ACCENT_STYLES, CATEGORY_ICONS, formatCategoryNumber } from '../lib/accents';
import { CategoryItem, ToolItem } from '../types/aiStack';
import { StudyFlowDiagram } from './StudyFlowDiagram';

interface CategoryCardProps {
  category: CategoryItem;
  highlighted?: boolean;
  bookmarkedIds: Set<string>;
  matchedToolIds?: Set<string> | null;
  onToggleBookmark: (tool: ToolItem, category: CategoryItem) => void;
  onOpenInsights: (category: CategoryItem, focusedToolId?: string) => void;
}

export function CategoryCard({
  category,
  highlighted = false,
  bookmarkedIds,
  matchedToolIds,
  onToggleBookmark,
  onOpenInsights,
}: CategoryCardProps) {
  const Icon = CATEGORY_ICONS[category.icon];
  const accent = ACCENT_STYLES[category.accent];
  const savedInCategory = category.tools.filter((t) => bookmarkedIds.has(t.id)).length;

  return (
    <article
      id={`category-${category.id}`}
      className={`group flex flex-col h-full rounded-xl border bg-white dark:bg-[#111827] border-slate-200 dark:border-slate-800/90 transition-colors duration-200 ${accent.borderHover} ${
        highlighted ? 'animate-card-highlight border-blue-500 dark:border-blue-400' : ''
      }`}
    >
      {/* Top Content */}
      <div className="p-5 flex-1 flex flex-col">
        {/* Category Header */}
        <div className="flex items-start gap-3.5">
          <div
            className={`w-10 h-10 rounded-lg border flex items-center justify-center shrink-0 ${accent.iconBox}`}
            aria-hidden="true"
          >
            <Icon className="w-5 h-5" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline gap-2">
              <span className={`font-mono text-xs font-semibold tabular-nums ${accent.numText}`}>
                {formatCategoryNumber(category.number)}
              </span>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100 leading-snug truncate">
                {category.title}
              </h2>
            </div>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 leading-snug">
              {category.summary}
            </p>
          </div>
        </div>

        {/* Pipeline subtle note for Category 14 */}
        {category.isPipeline && (
          <p className="mt-3 text-xs font-medium text-slate-500 dark:text-slate-400">
            Sequential 4-step workflow — all 4 tools form one pipeline
          </p>
        )}

        {/* 4 Clickable Tool Rows with Direct Browser Link & Bookmark */}
        <div className="mt-4 grid grid-cols-1 gap-2" role="list" aria-label={`${category.title} tools`}>
          {category.tools.map((tool) => {
            const isBookmarked = bookmarkedIds.has(tool.id);
            const isDimmed = matchedToolIds !== null && matchedToolIds !== undefined && !matchedToolIds.has(tool.id);
            const innerBorder = tool.isTopPick
              ? 'border-amber-500/20 dark:border-amber-400/15'
              : 'border-slate-200 dark:border-slate-800';

            return (
              <div
                key={tool.id}
                role="listitem"
                className={`flex items-center rounded-lg border transition-colors ${
                  tool.isTopPick
                    ? 'border-amber-500/35 bg-amber-50/50 dark:border-amber-400/25 dark:bg-amber-400/[0.06] hover:border-amber-500/60 dark:hover:border-amber-400/45'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 hover:border-slate-300 dark:hover:border-slate-700'
                } ${isDimmed ? 'opacity-45' : ''}`}
              >
                <button
                  type="button"
                  onClick={() => onOpenInsights(category, tool.id)}
                  className="flex-1 min-w-0 flex items-center gap-2 px-3 py-2 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-l-lg"
                >
                  {tool.pipelineStep && (
                    <span className="font-mono text-[11px] font-semibold tabular-nums text-slate-500 dark:text-slate-400 shrink-0">
                      {tool.pipelineStep}.
                    </span>
                  )}

                  {tool.isTopPick && (
                    <Star
                      className="w-3.5 h-3.5 text-amber-500 dark:text-amber-400 fill-amber-500 dark:fill-amber-400 shrink-0"
                      aria-label="Top Pick"
                    />
                  )}

                  <span className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                    {tool.shortName ?? tool.name}
                  </span>

                  <span className="ml-auto pl-1.5 text-[11px] text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
                    {tool.isTopPick
                      ? 'Top Pick'
                      : tool.isFreeOrOpenSource
                        ? tool.tierLabel
                        : tool.tierLabel === 'Internal'
                          ? 'Internal'
                          : ''}
                  </span>
                </button>

                {/* Direct browser opening link */}
                {tool.url && (
                  <a
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${tool.name} in browser`}
                    title={`Open ${tool.name}`}
                    className={`h-full px-2.5 py-2 border-l ${innerBorder} text-slate-400 dark:text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-500/10 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500`}
                  >
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => onToggleBookmark(tool, category)}
                  aria-label={isBookmarked ? `Remove ${tool.name} from My AI Stack` : `Add ${tool.name} to My AI Stack`}
                  aria-pressed={isBookmarked}
                  title={isBookmarked ? 'Saved in My AI Stack' : 'Add to My AI Stack'}
                  className={`h-full px-2.5 py-2 border-l ${innerBorder} transition-colors cursor-pointer rounded-r-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    isBookmarked
                      ? 'text-blue-600 dark:text-blue-400 bg-blue-500/10 dark:bg-blue-400/10'
                      : 'text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200/40 dark:hover:bg-slate-800/60'
                  }`}
                >
                  {isBookmarked ? (
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                </button>
              </div>
            );
          })}
        </div>

        {/* Inline Color-Coded Study Flow Chart & Purpose */}
        <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800/80">
          <div className="flex items-center justify-between gap-2 mb-2">
            <p className="text-[11px] font-semibold tracking-wide text-slate-500 dark:text-slate-400">
              Study Flow Chart
            </p>
            <a
              href="#study-flow"
              className="text-[11px] font-medium text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              Overall table
            </a>
          </div>
          <StudyFlowDiagram
            studyFlow={category.studyFlow}
            accent={category.accent}
            mode="compact"
          />
        </div>
      </div>

      {/* Production Verdict + Action Footer */}
      <div className="mt-auto border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-50/75 dark:bg-slate-900/45 rounded-b-xl px-5 py-4 flex flex-col gap-3.5">
        <div>
          <p className="text-[11px] font-semibold tracking-wide text-slate-500 dark:text-slate-400">
            Production Verdict
          </p>
          <p className="mt-1 text-xs sm:text-[13px] text-slate-700 dark:text-slate-300 leading-relaxed line-clamp-3">
            {category.productionVerdict}
          </p>
        </div>

        <div className="flex items-center justify-between gap-3 pt-1">
          <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            {category.tools.length} tools
            {savedInCategory > 0 ? (
              <>
                <span aria-hidden="true"> · </span>
                <span className="text-blue-600 dark:text-blue-400 font-medium">
                  {savedInCategory} saved
                </span>
              </>
            ) : null}
          </span>

          <button
            type="button"
            onClick={() => onOpenInsights(category)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded"
          >
            <span>View Insights</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
