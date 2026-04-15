import { Question } from "../models/Question.js";
import { ApiResponse } from "../utils/ApiResponse.js";  

// GET /api/questions — return all questions, optionally filtered by topic
const getQuestions = async (req, res) => {
  const { topic } = req.query;
  const filter = topic ? { topic } : {};
  const questions = await Question.find(filter).sort({ topic: 1, difficultyLevel: 1 });
  return res.status(200)
  .json(
    new ApiResponse(200, { questions }, "Questions retrieved successfully")
  )
};

export { getQuestions };
