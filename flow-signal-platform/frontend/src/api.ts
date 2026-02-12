import axios from 'axios';

// This points to your live Render backend
const API_URL = 'https://flow-signal-api.onrender.com';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 1. Health Check: Verifies backend is awake
export const checkHealth = async () => {
  try {
    const response = await api.get('/');
    return response.data;
  } catch (error) {
    console.error("API Error:", error);
    return null;
  }
};

// 2. Fetch Filings: (Placeholder for now, we will wire this up later)
export const getFilings = async () => {
    // const response = await api.get('/filings');
    // return response.data;
    return []; 
};