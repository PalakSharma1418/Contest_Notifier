import User from "../models/User.js";

export const updatePreferences = async (req, res) => {
  try {
    const userId = req.user.id; // JWT se aayega
    const { preferredPlatforms, emailNotifications } = req.body;

    const user = await User.findByIdAndUpdate(
      userId,
      {
        preferredPlatforms,
        emailNotifications
      },
      { new: true }
    );

    res.status(200).json({
      success: true,
      message: "Preferences updated successfully",
      user
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
