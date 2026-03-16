import axios from 'axios';

// Live Vercel Backend URL
const API_URL = 'https://backend-ten-lac-44.vercel.app';

export const predictHealth = async (data) => {
  try {
    const response = await axios.post(`${API_URL}/predict`, data);
    return response.data;
  } catch (error) {
    console.error("Error predicting health:", error);
    throw error;
  }
};
