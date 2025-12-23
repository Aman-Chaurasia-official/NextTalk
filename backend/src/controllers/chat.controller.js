// backend/controllers/chat.controller.js
import { generateStreamToken } from "../lib/stream.js";

export async function getStreamToken(req, res) {
  try {
    // Debug: Check if authentication worked
    console.log("📌 User from req in getStreamToken:", req.user);

    if (!req.user || !req.user.id) {
      return res.status(401).json({ message: "Unauthorized - No user found" });
    }

    const token = generateStreamToken(req.user.id);

    console.log(`✅ Stream token generated for user: ${req.user.id}`);

    res.status(200).json({ token });
  } catch (error) {
    console.error("❌ Error in getStreamToken controller:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
}
