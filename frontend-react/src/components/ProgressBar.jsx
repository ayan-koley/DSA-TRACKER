import { Trophy } from 'lucide-react';

export default function ProgressBar({ solvedCount, totalQuestions=0 }) {
  const percentage =
    totalQuestions > 0 ? Math.round((solvedCount / totalQuestions) * 100) : 0;

  return (
    <div className="rounded-xl border border-border-default bg-surface p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-muted">
            <Trophy className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h2 className="text-sm font-medium text-text-secondary">
              Your Progress
            </h2>
            <p className="text-2xl font-bold text-text-primary tracking-tight">
              {solvedCount}{' '}
              <span className="text-base font-normal text-text-muted">
                / {totalQuestions} solved
              </span>
            </p>
          </div>
        </div>
        <div className="text-right">
          <span className="text-3xl font-bold text-primary">{percentage}%</span>
        </div>
      </div>

      {/* Progress bar track */}
      <div className="h-3 w-full overflow-hidden rounded-full bg-surface-elevated">
        <div
          className="animate-progress h-full rounded-full transition-all duration-500"
          style={{
            width: `${percentage}%`,
            background: "var(--gradient-primary)",
          }}
        />
      </div>

      {/* Stats row */}
      <div className="mt-4 flex gap-6 text-sm">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-success" />
          <span className="text-text-secondary">
            Easy:{' '}
            <span className="font-medium text-text-primary">
              {solvedCount > 0 ? '—' : '0'}
            </span>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-warning" />
          <span className="text-text-secondary">
            Medium:{' '}
            <span className="font-medium text-text-primary">
              {solvedCount > 0 ? '—' : '0'}
            </span>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-danger" />
          <span className="text-text-secondary">
            Hard:{' '}
            <span className="font-medium text-text-primary">
              {solvedCount > 0 ? '—' : '0'}
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}
