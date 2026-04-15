import { useDashboard } from '../hooks/useDashboard';
import Header from '../components/Header';
import ProgressBar from '../components/ProgressBar';
import FilterDropdown from '../components/FilterDropdown';
import QuestionList from '../components/QuestionList';
import { Loader2, RefreshCw } from 'lucide-react';

export default function Dashboard() {
  const {
    questions,
    progressMap,
    totalQuestions,
    solvedCount,
    allTopics,
    selectedTopic,
    setSelectedTopic,
    loading,
    error,
    handleToggleSolved,
    handleToggleBookmark,
    reload,
  } = useDashboard();

  if (loading) {
    return (
      <div className="flex flex-1 items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-sm text-text-secondary">
            Loading your progress...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-1 items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="text-lg font-medium text-danger">
            Something went wrong
          </p>
          <p className="text-sm text-text-secondary max-w-md">{error}</p>
          <button
            onClick={reload}
            className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-text-primary transition-colors hover:bg-primary-hover"
          >
            <RefreshCw className="h-4 w-4" />
            Try again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header solvedCount={solvedCount} totalQuestions={totalQuestions} />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Progress section */}
        <div className="mb-8">
          <ProgressBar
            solvedCount={solvedCount}
            totalQuestions={totalQuestions}
          />
        </div>

        {/* Filter + count row */}
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <FilterDropdown
            topics={allTopics}
            selectedTopic={selectedTopic}
            onTopicChange={setSelectedTopic}
          />
          <p className="text-sm text-text-muted">
            Showing{' '}
            <span className="font-medium text-text-secondary">
              {questions.length}
            </span>{' '}
            question{questions.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Questions table */}
        <QuestionList
          questions={questions}
          progressMap={progressMap}
          onToggleSolved={handleToggleSolved}
          onToggleBookmark={handleToggleBookmark}
        />
      </main>
    </div>
  );
}
