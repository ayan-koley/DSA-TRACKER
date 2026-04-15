import { useAuth } from '@clerk/clerk-react';
import { Navigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { Code2, ArrowRight, CheckCircle2, BarChart3, Bookmark } from 'lucide-react';

export default function Home() {
  const { isLoaded, isSignedIn } = useAuth();

  // If already signed in, redirect to dashboard
  if (isLoaded && isSignedIn) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="flex flex-1 flex-col bg-background">
      {/* Hero */}
      <main className="flex flex-1 flex-col items-center justify-center px-4 text-center">
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-muted">
          <Code2 className="h-8 w-8 text-primary" />
        </div>

        <h1 className="mb-4 text-4xl font-bold tracking-tight text-text-primary sm:text-5xl">
          DSA Tracker
        </h1>

        <p className="mb-8 max-w-lg text-lg text-text-secondary leading-relaxed">
          Track your Data Structures & Algorithms journey. Solve problems,
          track progress, and stay consistent.
        </p>

        {/* Feature highlights */}
        <div className="mb-10 grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="flex flex-col items-center gap-2 rounded-xl border border-border-default bg-surface p-5">
            <CheckCircle2 className="h-6 w-6 text-success" />
            <span className="text-sm font-medium text-text-primary">
              Mark Solved
            </span>
            <span className="text-xs text-text-muted">
              Track every question
            </span>
          </div>
          <div className="flex flex-col items-center gap-2 rounded-xl border border-border-default bg-surface p-5">
            <BarChart3 className="h-6 w-6 text-primary" />
            <span className="text-sm font-medium text-text-primary">
              Progress Stats
            </span>
            <span className="text-xs text-text-muted">
              See how far you've come
            </span>
          </div>
          <div className="flex flex-col items-center gap-2 rounded-xl border border-border-default bg-surface p-5">
            <Bookmark className="h-6 w-6 text-bookmark" />
            <span className="text-sm font-medium text-text-primary">
              Bookmark
            </span>
            <span className="text-xs text-text-muted">
              Save for later review
            </span>
          </div>
        </div>

        {/* CTA */}
        <div className="flex gap-4">
          <Link
            to="/sign-up"
            className="flex items-center gap-2 rounded-lg px-6 py-3 text-sm font-semibold text-text-primary transition-all hover:brightness-110"
            style={{ background: "var(--gradient-primary)" }}
          >
            Get Started
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/sign-in"
            className="flex items-center gap-2 rounded-lg border border-border-default bg-surface px-6 py-3 text-sm font-medium text-text-secondary transition-colors hover:bg-surface-hover hover:text-text-primary"
          >
            Sign In
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border-default py-6 text-center text-xs text-text-muted">
        Built to ace your next coding interview.
      </footer>
    </div>
  );
}
