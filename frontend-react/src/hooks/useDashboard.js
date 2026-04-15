import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '@clerk/clerk-react';
import {
  fetchQuestions,
  fetchProgress,
  toggleSolved,
  toggleBookmark,
} from '../lib/api';

export function useDashboard() {
  const { getToken } = useAuth();

  const [questions, setQuestions] = useState([]);
  const [progressMap, setProgressMap] = useState({});
  const [totalQuestions, setTotalQuestions] = useState(0);
  const [solvedCount, setSolvedCount] = useState(0);
  const [selectedTopic, setSelectedTopic] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Derive unique topics from all questions
  const [allTopics, setAllTopics] = useState([]);

  const getAuthToken = useCallback(async () => {
    // Skip cache first to avoid expired token edge-cases.
    return (await getToken({ skipCache: true })) || (await getToken());
  }, [getToken]);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const token = await getAuthToken();
      if (!token) {
        throw new Error('Unauthorized: Please sign in again');
      }

      // Fetch questions and progress in parallel
      const [questionsData, progressData] = await Promise.all([
        fetchQuestions(),
        fetchProgress(token),
      ]);

      setQuestions(questionsData);
      setTotalQuestions(progressData.totalQuestions);
      setSolvedCount(progressData.solvedCount);

      // Build topics list from all questions
      const topics = [...new Set(questionsData.map((q) => q.topic))].sort();
      setAllTopics(topics);
      // Build progress map keyed by questionId
      const map = {};
      for (const p of progressData.progress) {
        const qId = p.questionId._id;
        map[qId] = p;
      }
      setProgressMap(map);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load data');
    } finally {
      setLoading(false);
    }
  }, [getAuthToken]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Filtered questions based on selected topic
  const filteredQuestions = selectedTopic
    ? questions.filter((q) => q.topic === selectedTopic)
    : questions;

  const handleToggleSolved = useCallback(
    async (questionId) => {
      try {
        const token = await getAuthToken();
        if (!token) {
          throw new Error('Unauthorized: Please sign in again');
        }

        const updated = await toggleSolved(token, questionId);
        setProgressMap((prev) => ({ ...prev, [questionId]: updated }));

        // Update solved count
        const wasSolved = progressMap[questionId]?.status === 'solved';
        setSolvedCount((prev) => (wasSolved ? prev - 1 : prev + 1));
      } catch (err) {
        console.error('Toggle solved failed:', err);
      }
    },
    [getAuthToken, progressMap]
  );

  const handleToggleBookmark = useCallback(
    async (questionId) => {
      try {
        const token = await getAuthToken();
        if (!token) {
          throw new Error('Unauthorized: Please sign in again');
        }

        const updated = await toggleBookmark(token, questionId);
        setProgressMap((prev) => ({ ...prev, [questionId]: updated }));
      } catch (err) {
        console.error('Toggle bookmark failed:', err);
      }
    },
    [getAuthToken]
  );

  return {
    questions: filteredQuestions,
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
    reload: loadData,
  };
}
