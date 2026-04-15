import mongoose from "mongoose";

const userProgressSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    questionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Question",
      required: true,
    },
    status: {
      type: String,
      enum: ["solved", "unsolved"],
      default: "unsolved",
    },
    isBookmarked: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

// Compound unique index so each user has at most one progress record per question
userProgressSchema.index({ userId: 1, questionId: 1 }, { unique: true });

export const UserProgress = mongoose.model("UserProgress", userProgressSchema);
