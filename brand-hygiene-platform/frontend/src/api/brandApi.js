// Frontend API calls for brand operations
import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5001/api/v1';

export const onboardBrand = async (data) => {
  return axios.post(`${API_BASE}/brand/onboard`, data);
};

export const uploadDocument = async (formData) => {
  return axios.post(`${API_BASE}/upload`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
};

export const extractBrandData = async (payload) => {
  return axios.post(`${API_BASE}/llm/extract`, payload);
};

export const getBrandByName = async (name) => {
  return axios.get(`${API_BASE}/brand/${encodeURIComponent(name)}`);
};
