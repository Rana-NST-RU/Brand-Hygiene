// Utility helpers for the frontend

export const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric',
  });
};

export const truncate = (str, maxLen = 100) =>
  str && str.length > maxLen ? `${str.slice(0, maxLen)}...` : str;
