const Cibil = require("../models/cibil");
const fetchFromCibilAPI = require("../utils/cibil.service");

exports.getCibilScore = async (req, res) => {
  try {
    const userId = req?.user?.id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized user",
      });
    }

    // ✅ Get form data
    const { name, phone, dob, pan } = req.body;

    // ✅ Validation
    if (!name || !phone || !dob || !pan) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // 🔥 PAN validation
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    if (!panRegex.test(pan)) {
      return res.status(400).json({
        success: false,
        message: "Invalid PAN format",
      });
    }

    // 🔥 Phone validation
    if (!/^[0-9]{10}$/.test(phone)) {
      return res.status(400).json({
        success: false,
        message: "Invalid phone number",
      });
    }

    const now = new Date();

    // ✅ Check existing record
    let existing;
    try {
      existing = await Cibil.findOne({ userId });
    } catch (err) {
      console.error("DB Error:", err.message);
      return res.status(500).json({
        success: false,
        message: "Database error",
      });
    }

    // ✅ 30 Days Logic
    if (existing && existing.lastChecked) {
      const diffDays =
        (now - new Date(existing.lastChecked)) /
        (1000 * 60 * 60 * 24);

      if (diffDays <= 30) {
        return res.status(200).json({
          success: true,
          score: existing.score,
          message: "Showing saved score (valid for 30 days)",
          nextCheckAfter: new Date(
            new Date(existing.lastChecked).getTime() +
              30 * 24 * 60 * 60 * 1000
          ),
        });
      }
    }

    // ✅ API CALL
    let apiResponse;
    try {
      apiResponse = await fetchFromCibilAPI({
        name,
        phone,
        dob,
        pan,
      });
    } catch (apiErr) {
      console.error("CIBIL API Error:", apiErr.message);

      // 🔥 fallback
      if (existing && existing.score) {
        return res.status(200).json({
          success: true,
          score: existing.score,
          message: "API failed, showing last saved score",
        });
      }

      return res.status(502).json({
        success: false,
        message: "Failed to fetch latest CIBIL score",
      });
    }

    // ✅ Validate response
    const score = apiResponse?.score;

    if (!score || typeof score !== "number") {
      return res.status(500).json({
        success: false,
        message: "Invalid API response",
      });
    }

    // ✅ Save / Update
    try {
      if (existing) {
        existing.score = score;
        existing.lastChecked = now;
        // existing.lastRequestData = { name, phone, dob, pan };
        await existing.save();
      } else {
        await Cibil.create({
          userId,
          score,
          lastChecked: now,
          lastRequestData: { name, phone, dob, pan },
        });
      }
    } catch (dbErr) {
      console.error("Save Error:", dbErr.message);

    }

    return res.status(200).json({
      success: true,
      score,
      message: "Fresh CIBIL score fetched successfully",
    });

  } catch (error) {
    console.error("Unexpected Error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};