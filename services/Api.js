const API_BASE_URL = 'http://localhost:5000/api';


const getToken = () => localStorage.getItem('token');

const apiFetch = async (endpoint, options = {}) => {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}/${endpoint}`, {
    ...options,
    headers,
  });


  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({ message: 'Server error' }));

    if (response.status === 401) {
      console.error("Unauthorized: Session expired or invalid token.");
    }
    throw new Error(errorBody.message || `Request failed with status ${response.status}`);
  }


  if (response.status === 204) {
    return null;
  }

  return response.json();
};

export default apiFetch;