import {
  CheckCircle2,
  Circle,
  Bookmark,
  ExternalLink,
} from 'lucide-react';

const difficultyStyles = {
  Easy: 'bg-success-muted text-success',
  Medium: 'bg-warning-muted text-warning',
  Hard: 'bg-danger-muted text-danger',
};

export default function QuestionList({
  questions,
  progressMap,
  onToggleSolved,
  onToggleBookmark,
}) {
  if (questions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-text-muted">
        <Circle className="h-12 w-12 mb-3 opacity-40" />
        <p className="text-lg font-medium">No questions found</p>
        <p className="text-sm">Try changing your filter or check back later.</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border-default">
      {/* Table header */}
      <div className="grid grid-cols-[1fr_auto_auto_auto_auto] gap-4 border-b border-border-default bg-surface-elevated px-4 py-3 text-xs font-medium uppercase tracking-wider text-text-muted sm:px-6">
        <span>Question</span>
        <span className="hidden sm:block w-24 text-center">Topic</span>
        <span className="w-20 text-center">Difficulty</span>
        <span className="w-20 text-center">Status</span>
        <span className="w-10 text-center">Save</span>
      </div>

      {/* Question rows */}
      <div className="divide-y divide-border-subtle">
        {questions.map((question) => {
          const progress = progressMap[question._id];
          const isSolved = progress?.status === 'solved';
          const isBookmarked = progress?.isBookmarked ?? false;

          return (
            <div
              key={question._id}
              className={`group grid grid-cols-[1fr_auto_auto_auto_auto] gap-4 px-4 py-3.5 transition-colors hover:bg-surface-hover sm:px-6 ${
                isSolved ? 'bg-success-muted/30' : ''
              }`}
            >
              {/* Title + Link */}
              <div className="flex items-center gap-3 min-w-0">
                <a
                  href={question.leetcodeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 truncate text-sm font-medium text-text-primary transition-colors hover:text-primary group-hover:text-primary"
                >
                  <span className="truncate">{question.title}</span>
                  <ExternalLink className="hidden h-3.5 w-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100 sm:block" />
                </a>
              </div>

              {/* Topic badge */}
              <div className="hidden sm:flex w-24 items-center justify-center">
                <span className="rounded-md bg-primary-muted px-2 py-0.5 text-xs font-medium text-primary">
                  {question.topic}
                </span>
              </div>

              {/* Difficulty badge */}
              <div className="flex w-20 items-center justify-center">
                <span
                  className={`rounded-md px-2 py-0.5 text-xs font-medium ${
                    difficultyStyles[question.difficulty]
                  }`}
                >
                  {question.difficulty}
                </span>
              </div>

              {/* Solved toggle */}
              <div className="flex w-20 items-center justify-center">
                <button
                  onClick={() => onToggleSolved(question._id)}
                  className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all ${
                    isSolved
                      ? 'bg-success-muted text-success'
                      : 'bg-surface-elevated text-text-muted hover:bg-surface-hover hover:text-text-secondary'
                  }`}
                  title={isSolved ? 'Mark as unsolved' : 'Mark as solved'}
                >
                  {isSolved ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : (
                    <Circle className="h-4 w-4" />
                  )}
                  <span className="hidden sm:inline">
                    {isSolved ? 'Solved' : 'Solve'}
                  </span>
                </button>
              </div>

              {/* Bookmark toggle */}
              <div className="flex w-10 items-center justify-center">
                <button
                  onClick={() => onToggleBookmark(question._id)}
                  className={`rounded-lg p-1.5 transition-all ${
                    isBookmarked
                      ? 'text-bookmark'
                      : 'text-text-muted hover:text-bookmark/70'
                  }`}
                  title={isBookmarked ? 'Remove bookmark' : 'Bookmark'}
                >
                  <Bookmark
                    className={`h-4 w-4 ${isBookmarked ? 'fill-current' : ''}`}
                  />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
