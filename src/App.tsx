import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUp, ExternalLink, SearchX } from 'lucide-react';
import { CategoryCard } from './components/CategoryCard';
import { ComparisonTable } from './components/ComparisonTable';
import { ControlBar } from './components/ControlBar';
import { DecisionHelper } from './components/DecisionHelper';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InsightsModal } from './components/InsightsModal';
import { StackDrawer } from './components/StackDrawer';
import { StudyFlowTable } from './components/StudyFlowTable';
import { CATEGORIES, SOURCE_VIDEO_URL } from './data/categories';
import { useLocalStorage } from './hooks/useLocalStorage';
import { CategoryItem, FilterKey, StackEntry, ToolItem, ViewMode } from './types/aiStack';

interface ActiveModalState {
  category: CategoryItem;
  focusedToolId?: string;
}

export default function App() {
  const [theme, setTheme] = useLocalStorage<'dark' | 'light'>('ai-stack-theme', 'dark');
  const [savedStack, setSavedStack] = useLocalStorage<StackEntry[]>('my-ai-stack-v1', []);

  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [activeModal, setActiveModal] = useState<ActiveModalState | null>(null);
  const [isStackOpen, setIsStackOpen] = useState(false);
  const [highlightedCategoryId, setHighlightedCategoryId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const highlightTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const isDark = theme === 'dark';

  // Sync Tailwind v4 `.dark` class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  // Clean up timers on unmount
  useEffect(() => {
    return () => {
      if (highlightTimerRef.current) window.clearTimeout(highlightTimerRef.current);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2200);
  }, []);

  const bookmarkedIds = useMemo(
    () => new Set(savedStack.map((entry) => entry.toolId)),
    [savedStack]
  );

  const handleToggleBookmark = useCallback(
    (tool: ToolItem, category: CategoryItem) => {
      setSavedStack((prev) => {
        const exists = prev.some((item) => item.toolId === tool.id);
        if (exists) {
          showToast(`Removed ${tool.name} from My AI Stack`);
          return prev.filter((item) => item.toolId !== tool.id);
        }
        showToast(`Added ${tool.name} to My AI Stack`);
        return [
          ...prev,
          {
            toolId: tool.id,
            toolName: tool.name,
            url: tool.url,
            categoryId: category.id,
            categoryTitle: category.title,
            categoryNumber: category.number,
            isTopPick: tool.isTopPick,
            tierLabel: tool.tierLabel,
            pricingHosting: tool.pricingHosting,
          },
        ];
      });
    },
    [setSavedStack, showToast]
  );

  const handleRemoveEntry = useCallback(
    (toolId: string) => {
      setSavedStack((prev) => prev.filter((item) => item.toolId !== toolId));
    },
    [setSavedStack]
  );

  const handleClearStack = useCallback(() => {
    setSavedStack([]);
    showToast('Cleared My AI Stack');
  }, [setSavedStack, showToast]);

  const handleLoadRecommended = useCallback(() => {
    setSavedStack((prev) => {
      const existing = new Set(prev.map((e) => e.toolId));
      const additions: StackEntry[] = [];
      for (const category of CATEGORIES) {
        for (const tool of category.tools) {
          if (tool.isTopPick && !existing.has(tool.id)) {
            additions.push({
              toolId: tool.id,
              toolName: tool.name,
              url: tool.url,
              categoryId: category.id,
              categoryTitle: category.title,
              categoryNumber: category.number,
              isTopPick: tool.isTopPick,
              tierLabel: tool.tierLabel,
              pricingHosting: tool.pricingHosting,
            });
          }
        }
      }
      if (additions.length === 0) {
        showToast('All Team Top Picks are already in your stack');
        return prev;
      }
      showToast(`Added ${additions.length} Team Top Picks`);
      return [...prev, ...additions];
    });
  }, [setSavedStack, showToast]);

  const handleOpenInsights = useCallback((category: CategoryItem, focusedToolId?: string) => {
    setActiveModal({ category, focusedToolId });
  }, []);

  const handleJumpToView = useCallback((sectionId: string, nextView?: ViewMode) => {
    if (nextView) {
      setViewMode(nextView);
    }
    requestAnimationFrame(() => {
      const el = document.getElementById(sectionId);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }, []);

  const handleJumpToCategory = useCallback((categoryId: string) => {
    setActiveFilter('all');
    setSearchQuery('');
    setViewMode('grid');
    setHighlightedCategoryId(categoryId);

    if (highlightTimerRef.current) window.clearTimeout(highlightTimerRef.current);
    highlightTimerRef.current = window.setTimeout(() => {
      setHighlightedCategoryId(null);
    }, 1800);

    window.setTimeout(() => {
      const card = document.getElementById(`category-${categoryId}`);
      card?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 60);
  }, []);

  const handleResetFilters = useCallback(() => {
    setSearchQuery('');
    setActiveFilter('all');
  }, []);

  // Compute filtered categories and matched tools
  const filteredResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return CATEGORIES.map((category) => {
      // Group filter check
      if (activeFilter === 'creative-media' && !category.groups.includes('creative-media')) {
        return null;
      }
      if (activeFilter === 'dev-automation' && !category.groups.includes('dev-automation')) {
        return null;
      }

      const categoryTextMatches =
        query.length > 0 &&
        (category.title.toLowerCase().includes(query) ||
          category.summary.toLowerCase().includes(query) ||
          category.productionVerdict.toLowerCase().includes(query) ||
          category.workflowAdvice.toLowerCase().includes(query) ||
          (category.extraNotes?.some((n) => n.text.toLowerCase().includes(query)) ?? false));

      const matchingTools = category.tools.filter((tool) => {
        if (activeFilter === 'top-picks' && !tool.isTopPick) {
          return false;
        }
        if (activeFilter === 'free-oss' && !tool.isFreeOrOpenSource) {
          return false;
        }
        if (query.length === 0) {
          return true;
        }
        if (categoryTextMatches) {
          return true;
        }
        return (
          tool.name.toLowerCase().includes(query) ||
          (tool.shortName?.toLowerCase().includes(query) ?? false) ||
          tool.role.toLowerCase().includes(query) ||
          tool.pricingHosting.toLowerCase().includes(query) ||
          tool.tierLabel.toLowerCase().includes(query) ||
          tool.useCases.some((u) => u.toLowerCase().includes(query))
        );
      });

      if (matchingTools.length === 0) {
        return null;
      }

      return {
        category,
        visibleTools: matchingTools,
        matchedToolIds:
          activeFilter === 'top-picks' || activeFilter === 'free-oss' || query.length > 0
            ? new Set(matchingTools.map((t) => t.id))
            : null,
      };
    }).filter((item): item is NonNullable<typeof item> => item !== null);
  }, [searchQuery, activeFilter]);

  const matchingToolCount = useMemo(
    () => filteredResults.reduce((acc, item) => acc + item.visibleTools.length, 0),
    [filteredResults]
  );

  const isFiltered = activeFilter !== 'all' || searchQuery.trim().length > 0;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-[#0B0F17] dark:text-slate-100 transition-colors duration-200">
      <Header
        stackCount={savedStack.length}
        onOpenStack={() => setIsStackOpen(true)}
        onJumpToView={handleJumpToView}
      />

      <main className="flex-1 flex flex-col">
        <Hero
          matchingCategories={filteredResults.length}
          matchingTools={matchingToolCount}
          isFiltered={isFiltered}
        />

        <ControlBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          isDark={isDark}
          onToggleTheme={() => setTheme(isDark ? 'light' : 'dark')}
          stackCount={savedStack.length}
          onOpenStack={() => setIsStackOpen(true)}
        />

        {/* Catalog Grid / Compact Table */}
        <section
          id="catalog"
          aria-label="AI tool categories catalog"
          className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10"
        >
          {/* Active filter status line */}
          {isFiltered && (
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6 text-sm text-slate-600 dark:text-slate-400">
              <p>
                Showing{' '}
                <span className="font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                  {filteredResults.length}
                </span>{' '}
                {filteredResults.length === 1 ? 'category' : 'categories'}
                <span aria-hidden="true"> · </span>
                <span className="font-mono font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                  {matchingToolCount}
                </span>{' '}
                matching {matchingToolCount === 1 ? 'tool' : 'tools'}
                {searchQuery.trim() ? (
                  <>
                    {' '}
                    for “<span className="font-medium text-slate-900 dark:text-slate-100">{searchQuery.trim()}</span>”
                  </>
                ) : null}
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          )}

          {filteredResults.length === 0 ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] py-16 px-6 text-center">
              <div className="w-12 h-12 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 flex items-center justify-center mx-auto mb-4">
                <SearchX className="w-5 h-5 text-slate-400 dark:text-slate-500" aria-hidden="true" />
              </div>
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                No matching tools found
              </h2>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
                Try searching for a tool like “Cartesia”, “n8n”, or “NotebookLM”, or switch back to all categories.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-5 px-4 py-2 rounded-lg bg-slate-900 text-white dark:bg-blue-600 dark:hover:bg-blue-500 text-sm font-semibold hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
              {filteredResults.map(({ category, matchedToolIds }) => (
                <CategoryCard
                  key={category.id}
                  category={category}
                  highlighted={highlightedCategoryId === category.id}
                  bookmarkedIds={bookmarkedIds}
                  matchedToolIds={matchedToolIds}
                  onToggleBookmark={handleToggleBookmark}
                  onOpenInsights={handleOpenInsights}
                />
              ))}
            </div>
          ) : (
            <ComparisonTable
              categories={filteredResults.map(({ category, visibleTools }) => ({
                category,
                visibleTools,
              }))}
              bookmarkedIds={bookmarkedIds}
              onToggleBookmark={handleToggleBookmark}
              onOpenInsights={handleOpenInsights}
            />
          )}
        </section>

        <StudyFlowTable onOpenInsights={handleOpenInsights} />

        <DecisionHelper
          bookmarkedIds={bookmarkedIds}
          onToggleBookmark={handleToggleBookmark}
          onJumpToCategory={handleJumpToCategory}
          onOpenInsights={handleOpenInsights}
        />
      </main>

      {/* Clean quiet footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800/80 bg-slate-50 dark:bg-[#0B0F17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          <p>
            The 14 AI Tool Categories — 56 Tools &amp; Real-World Stack
            <span aria-hidden="true"> · </span>
            Bookmarks stored locally in your browser
          </p>

          <div className="flex flex-wrap items-center gap-5 shrink-0">
            <a
              href={SOURCE_VIDEO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-slate-100 transition-colors whitespace-nowrap"
            >
              <span>Source video</span>
              <ExternalLink className="w-3 h-3 opacity-70" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => setIsStackOpen(true)}
              className="hover:text-slate-900 dark:hover:text-slate-100 transition-colors whitespace-nowrap cursor-pointer"
            >
              My AI Stack ({savedStack.length})
            </button>
            <a
              href="#top"
              className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-slate-100 transition-colors whitespace-nowrap"
            >
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Top</span>
            </a>
          </div>
        </div>
      </footer>

      {/* Category & Tool Detail Modal */}
      <InsightsModal
        category={activeModal?.category ?? null}
        focusedToolId={activeModal?.focusedToolId}
        bookmarkedIds={bookmarkedIds}
        onToggleBookmark={handleToggleBookmark}
        onClose={() => setActiveModal(null)}
      />

      {/* Slide-over My AI Stack Drawer */}
      <StackDrawer
        isOpen={isStackOpen}
        entries={savedStack}
        onClose={() => setIsStackOpen(false)}
        onRemoveEntry={handleRemoveEntry}
        onClearAll={handleClearStack}
        onLoadRecommended={handleLoadRecommended}
      />

      {/* Subtle Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-lg bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 text-xs font-medium shadow-lg animate-fade-in whitespace-nowrap pointer-events-none"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
