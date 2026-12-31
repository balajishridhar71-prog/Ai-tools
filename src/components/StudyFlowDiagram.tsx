import { ArrowRight } from 'lucide-react';
import { ACCENT_STYLES } from '../lib/accents';
import { AccentColorKey, CategoryStudyFlow } from '../types/aiStack';

interface StudyFlowDiagramProps {
  studyFlow: CategoryStudyFlow;
  accent: AccentColorKey;
  mode?: 'compact' | 'table' | 'full';
}

export function StudyFlowDiagram({
  studyFlow,
  accent,
  mode = 'compact',
}: StudyFlowDiagramProps) {
  const style = ACCENT_STYLES[accent];

  if (mode === 'table') {
    return (
      <div className="flex flex-wrap xl:flex-nowrap items-center gap-1.5">
        {studyFlow.steps.map((step, idx) => (
          <div key={step.stage} className="flex items-center gap-1.5 min-w-0">
            <div
              className={`px-2 py-1.5 rounded-md border text-left min-w-[106px] xl:min-w-[116px] ${style.flowNode}`}
              title={`${step.stage}: ${step.detail}`}
            >
              <span className={`block font-mono text-[10px] font-semibold leading-none ${style.flowStage}`}>
                {step.stage}
              </span>
              <span className="block text-[11px] font-medium leading-tight mt-1 whitespace-nowrap">
                {step.title}
              </span>
            </div>
            {idx < studyFlow.steps.length - 1 && (
              <ArrowRight
                className={`w-3.5 h-3.5 shrink-0 ${style.flowArrow}`}
                aria-hidden="true"
              />
            )}
          </div>
        ))}
      </div>
    );
  }

  if (mode === 'full') {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/50">
            <p className={`text-[11px] font-semibold tracking-wide ${style.flowStage}`}>
              For What Purpose
            </p>
            <p className="mt-1.5 text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
              {studyFlow.purpose}
            </p>
          </div>

          <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/50">
            <p className={`text-[11px] font-semibold tracking-wide ${style.flowStage}`}>
              How It Works
            </p>
            <p className="mt-1.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {studyFlow.howItWorks}
            </p>
          </div>
        </div>

        {/* Connected 4-step visual flow chart */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {studyFlow.steps.map((step, idx) => (
            <div key={step.stage} className="relative flex items-stretch gap-2">
              <div
                className={`flex-1 flex flex-col justify-start p-3.5 rounded-xl border ${style.flowNode}`}
              >
                <span className={`font-mono text-[11px] font-semibold ${style.flowStage}`}>
                  {step.stage}
                </span>
                <p className="mt-1 font-display text-sm font-bold leading-snug">
                  {step.title}
                </p>
                <p className="mt-1.5 text-xs opacity-85 leading-relaxed">
                  {step.detail}
                </p>
              </div>
              {idx < studyFlow.steps.length - 1 && (
                <ArrowRight
                  className={`hidden lg:block w-4 h-4 self-center shrink-0 -mr-1 ${style.flowArrow}`}
                  aria-hidden="true"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Compact mode for inside each CategoryCard
  return (
    <div className="space-y-2">
      <p className="text-xs text-slate-600 dark:text-slate-300 leading-snug">
        <span className={`font-semibold ${style.flowStage}`}>Purpose: </span>
        {studyFlow.purpose}
      </p>

      <div className="grid grid-cols-2 gap-1.5">
        {studyFlow.steps.map((step, idx) => (
          <div
            key={step.stage}
            title={`${step.stage} — ${step.title}: ${step.detail}`}
            className={`flex items-center gap-1.5 px-2 py-1.5 rounded-md border ${style.flowNode}`}
          >
            <span className={`font-mono text-[10px] font-semibold tabular-nums shrink-0 ${style.flowStage}`}>
              {idx + 1}
            </span>
            <span className="text-[11px] font-medium truncate leading-tight flex-1">
              {step.title}
            </span>
            {idx < studyFlow.steps.length - 1 && (
              <ArrowRight
                className={`w-3 h-3 shrink-0 opacity-75 ${style.flowArrow}`}
                aria-hidden="true"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
