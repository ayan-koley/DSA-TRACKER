import { UserProgress } from '../models/UserProgress.js';
import { Question } from '../models/Question.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

// POST /api/progress/toggle-solved — toggle solved status for a question
const toggleSolved = asyncHandler( async (req, res) => {
  const { questionId } = req.body;
  const userId = req.user._id;

  if (!questionId) {
    throw new ApiError(400, "QuestionId is required");
  }

  let progress = await UserProgress.findOne({ userId, questionId });

  if (progress) {
    progress.status = progress.status === "solved" ? "unsolved" : "solved";
    await progress.save();
  } else {
    progress = await UserProgress.create({
      userId,
      questionId,
      status: "solved",
    });
  }

  if(!progress) {
    throw new ApiError(500, "Failed to toggle progress");
  }

  return res.status(200)
  .json(
    new ApiResponse(200, progress, "Toggle Successfully")
  )
});

// POST /api/progress/toggle-bookmark — toggle bookmark for a question
const toggleBookmark = asyncHandler(async (req, res) => {
  const { questionId } = req.body;
  const userId = req.user._id;

  if (!questionId) {
    throw new ApiError(400, "questionId is required");
  }

  let progress = await UserProgress.findOne({ userId, questionId });

  if (progress) {
    progress.isBookmarked = !progress.isBookmarked;
    await progress.save();
  } else {
    progress = await UserProgress.create({
      userId,
      questionId,
      isBookmarked: true,
    });
  }

  if(!progress) {
    throw new ApiError(500, "Failed to find progress")
  }

  return res.status(200)
  .json(
    new ApiResponse(200, progress, "Successfully toggle bookmark")
  )
})

// GET /api/progress — get all progress records for the authenticated user
const getProgress = asyncHandler(async (req, res) => {
  const userId = req.user._id;

  const progress = await UserProgress.find({ userId }).populate("questionId");

  const totalQuestions = await Question.countDocuments();
  const solvedCount = progress.filter((p) => p.status === "solved").length;

  return res.status(200)
  .json(
    new ApiResponse(200, { totalQuestions, solvedCount, progress }, "Successfully fetched progress")
  )
});

export { toggleSolved, toggleBookmark, getProgress };
