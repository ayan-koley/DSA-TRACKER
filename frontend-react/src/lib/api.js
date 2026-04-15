import axios from "axios";
const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const apiClient = axios.create({
  baseURL: API_BASE,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true
});

// Attach auth token to requests
function authHeaders(token) {
  return { Authorization: `Bearer ${token}` };
}

// --- API functions ---
export async function fetchQuestions(topic) {
  const query = topic ? `?topic=${encodeURIComponent(topic)}` : "";
  return await apiClient.get(`/questions${query}`).then((res) => res.data).then(res => res.data.questions);
}

export async function fetchProgress(token) {
  return await apiClient.get("/progress", { headers: authHeaders(token) }).then((res) => res.data).then(res => res.data);
}

export async function toggleSolved(token, questionId) {
  return await apiClient
    .post(
      "/progress/toggle-solved",
      { questionId },
      { headers: authHeaders(token) }
    )
    .then((res) => res.data).then(res => res.data);
}

export async function toggleBookmark(token, questionId) {
  return await apiClient
    .post(
      "/progress/toggle-bookmark",
      { questionId },
      { headers: authHeaders(token) }
    )
    .then((res) => res.data).then(res => res.data);
}
