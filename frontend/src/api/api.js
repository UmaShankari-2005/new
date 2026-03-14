import axios from 'axios';

// To use this locally with your dev server, comment out the Render URL and use localhost
// const API_URL = 'http://localhost:5000';
const API_URL = 'https://health-tracker-api.onrender.com';

export const predictHealth = async (data) => {
  try {
    const response = await axios.post(`${API_URL}/predict`, data);
    return response.data;
  } catch (error) {
    console.error("Error predicting health:", error);
    throw error;
  }
};
