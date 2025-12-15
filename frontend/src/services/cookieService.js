// Визначити API URL залежно від середовища
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

// Отримати base URL без /api
const getBaseUrl = (apiUrl) => {
  return apiUrl.endsWith('/api') ? apiUrl.slice(0, -4) : apiUrl;
};

const BASE_URL = getBaseUrl(API_URL);
const COOKIE_API = `${BASE_URL}/api/cookie`;

console.log('🍪 Cookie Service initialized');
console.log('API_URL:', API_URL);
console.log('BASE_URL:', BASE_URL);
console.log('COOKIE_API:', COOKIE_API);

// Допоміжна функція для обробки відповідей
const handleResponse = async (response, operationName) => {
  const contentType = response.headers.get('content-type');

  console.log(`Response for ${operationName}:`, {
    status: response.status,
    statusText: response.statusText,
    contentType: contentType
  });

  if (!response.ok) {
    const text = await response.text();
    console.error(`${operationName} error response:`, text.substring(0, 200));
    throw new Error(`${operationName} failed: ${response.status} ${response.statusText}`);
  }

  // Перевірка чи це JSON
  if (!contentType || !contentType.includes('application/json')) {
    const text = await response.text();
    console.error(`Expected JSON but got ${contentType}:`, text.substring(0, 200));
    throw new Error(`Backend returned non-JSON response (likely HTML). Is backend running on port 8000? Got: ${text.substring(0, 50)}...`);
  }

  return await response.json();
};

export const cookieService = {
  // Встановити cookie
  async setCookie(value) {
    try {
      const url = `${COOKIE_API}/set`;
      console.log('🔵 Frontend → Sending POST request to:', url);
      console.log('   Method: POST');
      console.log('   Payload:', { value });

      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ value })
      });

      return await handleResponse(response, 'Set cookie');
    } catch (error) {
      console.error('❌ Error setting cookie:', error);
      throw error;
    }
  },

  // Отримати cookie
  async getCookie() {
    try {
      const url = `${COOKIE_API}/get`;
      console.log('🔵 Frontend → Sending GET request to:', url);
      console.log('   Method: GET');

      const response = await fetch(url, {
        credentials: 'include'
      });

      return await handleResponse(response, 'Get cookie');
    } catch (error) {
      console.error('❌ Error getting cookie:', error);
      throw error;
    }
  },

  // Видалити cookie
  async deleteCookie() {
    try {
      const url = `${COOKIE_API}/delete`;
      console.log('🔵 Frontend → Sending DELETE request to:', url);
      console.log('   Method: DELETE');

      const response = await fetch(url, {
        method: 'DELETE',
        credentials: 'include'
      });

      return await handleResponse(response, 'Delete cookie');
    } catch (error) {
      console.error('❌ Error deleting cookie:', error);
      throw error;
    }
  },

  // Demo endpoint
  async demo() {
    try {
      const url = `${COOKIE_API}/demo`;
      console.log('🔵 Frontend → Sending GET request to:', url);
      console.log('   Method: GET (Demo)');

      const response = await fetch(url, {
        credentials: 'include'
      });

      return await handleResponse(response, 'Create demo cookie');
    } catch (error) {
      console.error('❌ Error creating demo cookie:', error);
      throw error;
    }
  }
};

