import { UserButton } from '@clerk/clerk-react';
import { Code2, BarChart3 } from 'lucide-react';

export default function Header({ solvedCount, totalQuestions=0 }) {
  return (
    <header className="sticky top-0 z-50 border-b border-border-default bg-surface/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-muted">
            <Code2 className="h-5 w-5 text-primary" />
          </div>
          <h1 className="text-lg font-semibold text-text-primary tracking-tight">
            DSA Tracker
          </h1>
        </div>

        {/* Stats + User */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 rounded-lg bg-surface-elevated px-3 py-1.5 text-sm">
            <BarChart3 className="h-4 w-4 text-primary" />
            <span className="text-text-secondary">
              <span className="font-semibold text-text-primary">
                {solvedCount}
              </span>{' '}
              / {totalQuestions} solved
            </span>
          </div>
          <UserButton
            appearance={{
              elements: {
                avatarBox: 'h-8 w-8',
              },
            }}
          />
        </div>
      </div>
    </header>
  );
}
