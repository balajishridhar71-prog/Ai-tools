import { useRef, useEffect } from 'react';
import {
  Bookmark,
  LayoutGrid,
  Moon,
  Search,
  Sun,
  Table2,
  X,
} from 'lucide-react';
import { FILTER_OPTIONS } from '../data/categories';
import { FilterKey, ViewMode } from '../types/aiStack';

interface ControlBarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  activeFilter: FilterKey;
  onFilterChange: (filter: FilterKey) => void;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  stackCount: number;
  onOpenStack: () => void;
}

export function ControlBar({
  searchQuery,
  onSearchChange,
  activeFilter,
  onFilterChange,
  viewMode,
  onViewModeChange,
  isDark,
  onToggleTheme,
  stackCount,
  onOpenStack,
}: ControlBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA' &&
        !(document.activeElement as HTMLElement | null)?.isContentEditable
      ) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="sticky top-0 z-30 border-b border-slate-200 dark:border-slate-800/90 bg-slate-50/92 dark:bg-[#0B0F17]/92 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 sm:py-3">
        <div className="flex flex-col gap-2.5">
          {/* Row 1: Search + View Switcher + Theme + Stack */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search input */}
            <div className="relative flex-1 min-w-0 max-w-md">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500"
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape' && searchQuery) {
                    e.stopPropagation();
                    onSearchChange('');
                  }
                }}
                placeholder="Search tools, categories, or use cases..."
                aria-label="Search tools, categories, or use cases"
                className="w-full h-9 sm:h-10 pl-9 pr-14 rounded-lg border border-slate-300 dark:border-slate-700/90 bg-white dark:bg-[#111827] text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-colors"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              ) : (
                <kbd
                  aria-hidden="true"
                  className="hidden sm:inline-flex items-center absolute right-2.5 top-1/2 -translate-y-1/2 px-1.5 py-0.5 text-[10px] font-mono font-medium text-slate-400 dark:text-slate-500 border border-slate-200 dark:border-slate-700 rounded bg-slate-50 dark:bg-slate-900"
                >
                  /
                </kbd>
              )}
            </div>

            {/* Right controls */}
            <div className="flex items-center gap-1.5 sm:gap-2 ml-auto shrink-0">
              {/* View switcher */}
              <div
                role="group"
                aria-label="View mode"
                className="inline-flex items-center p-0.5 rounded-lg border border-slate-200 dark:border-slate-700/90 bg-slate-200/60 dark:bg-slate-900"
              >
                <button
                  type="button"
                  onClick={() => onViewModeChange('grid')}
                  aria-pressed={viewMode === 'grid'}
                  title="Card Grid View"
                  className={`inline-flex items-center gap-1.5 h-8 sm:h-8 px-2.5 sm:px-3 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    viewMode === 'grid'
                      ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden lg:inline">Card Grid View</span>
                  <span className="hidden sm:inline lg:hidden">Grid</span>
                </button>
                <button
                  type="button"
                  onClick={() => onViewModeChange('table')}
                  aria-pressed={viewMode === 'table'}
                  title="Compact Table View"
                  className={`inline-flex items-center gap-1.5 h-8 sm:h-8 px-2.5 sm:px-3 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    viewMode === 'table'
                      ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  <Table2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden lg:inline">Compact Table View</span>
                  <span className="hidden sm:inline lg:hidden">Table</span>
                </button>
              </div>

              {/* Dark / Light theme toggle */}
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700/90 bg-white dark:bg-[#111827] text-slate-700 dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600 hover:text-slate-900 dark:hover:text-white transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              {/* My AI Stack drawer button */}
              <button
                type="button"
                onClick={onOpenStack}
                aria-label={`Open My AI Stack (${stackCount} saved)`}
                className="inline-flex items-center gap-1.5 h-9 px-2.5 sm:px-3 rounded-lg border border-blue-500/30 dark:border-blue-400/30 bg-blue-50 dark:bg-blue-500/10 text-blue-700 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-500/20 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">My AI Stack</span>
                <span className="font-mono tabular-nums text-[11px] px-1.5 py-0.5 rounded bg-blue-600/15 dark:bg-blue-400/20 leading-none">
                  {stackCount}
                </span>
              </button>
            </div>
          </div>

          {/* Row 2: Filter buttons (horizontally scrollable on mobile for compact sticky height) */}
          <div
            role="tablist"
            aria-label="Category filters"
            className="flex items-center gap-1.5 overflow-x-auto pb-0.5 -mx-4 px-4 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = activeFilter === option.key;
              return (
                <button
                  key={option.key}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => onFilterChange(option.key)}
                  className={`h-8 px-3 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    isActive
                      ? 'bg-slate-900 border-slate-900 text-white dark:bg-slate-100 dark:border-slate-100 dark:text-slate-900'
                      : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300 dark:bg-[#111827] dark:border-slate-800 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:border-slate-700'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
