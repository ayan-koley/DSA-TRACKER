import { Filter } from 'lucide-react';

export default function FilterDropdown({ topics, selectedTopic, onTopicChange }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-2 text-sm text-text-secondary">
        <Filter className="h-4 w-4" />
        <span>Filter by topic:</span>
      </div>
      <select
        value={selectedTopic}
        onChange={(e) => onTopicChange(e.target.value)}
        className="rounded-lg border border-border-default bg-surface px-3 py-2 text-sm text-text-primary outline-none transition-colors hover:border-primary/40 focus:border-primary focus:ring-1 focus:ring-primary/30"
      >
        <option value="">All Topics</option>
        {topics.map((topic) => (
          <option key={topic} value={topic}>
            {topic}
          </option>
        ))}
      </select>
    </div>
  );
}
