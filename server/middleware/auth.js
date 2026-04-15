import { getAuth } from '@clerk/express'
import { User } from '../models/User.js';

export const requireAuth = async (req, res, next) => {
  try {
    const auth = getAuth(req);
    const clerkId = auth.sessionClaims?.sub;
    if (!clerkId) {
      return res.status(401).json({ error: "Unauthorized: Invalid or missing token" });
    }

    // Find or create internal user record
    let user = await User.findOne({ clerkId });
    if (!user) {
      user = await User.create({ clerkId });
    }

    req.user = user;
    next();
  } catch (error) {
    console.error("Auth middleware error:", error.message);
    return res.status(401).json({ error: "Unauthorized: Authentication failed" });
  }
};
