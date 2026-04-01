const axios = require("axios");

const fetchFromCibilAPI = async (data) => {
  try {
    const response = await axios.post(
      process.env.CIBIL_API_URL,
      data,
      {
        headers: {
          Authorization: `Bearer ${process.env.CIBIL_API_KEY}`,
          "x-client-id": process.env.CIBIL_CLIENT_ID,
          "x-client-secret": process.env.CIBIL_CLIENT_SECRET,
        },
      }
    );

    return response.data;

  } catch (error) {
    console.log("CIBIL API Error:", error.message);
    throw error;
  }
};

module.exports = fetchFromCibilAPI;