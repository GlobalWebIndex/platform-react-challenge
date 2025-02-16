// Configuration for the API
const API_BASE_URL = 'https://api.thecatapi.com/v1'; // Replace with your API base URL

const TOKEN = 'live_u0HsGpuot5dyUPhzWvS2OiWzh7lVUADeDrRSWNCCrWcfBemDGqHcKIFDdRknvlGZ';

// Helper function to handle response and errors
const handleResponse = async (response: Response) => {
  if (!response.ok) {
    const errorData = await response.json();
    const statusCode = response.status;

    switch (statusCode) {
      case 400:
        console.error('Bad Request:', errorData);
        break;
      case 401:
        console.error('Unauthorized:', errorData);
        break;
      case 404:
        console.error('Not Found:', errorData);
        break;
      case 500:
        console.error('Server Error:', errorData);
        break;
      default:
        console.error('Unexpected error:', errorData);
        break;
    }

    throw new Error(`HTTP error! Status: ${statusCode}`);
  }

  return response.json();
};

// Fetch helper function to handle HTTP methods
const fetchApi = async <T>(method: string, url: string, body?: any): Promise<T> => {
  const options: RequestInit = {
    method,
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': TOKEN,
    },
    body: body ? JSON.stringify(body) : null,
  };

  try {
    const response = await fetch(`${API_BASE_URL}${url}`, options);

    // Handle response and check for errors
    return handleResponse(response);
  } catch (error) {
    console.error('Network or unknown error:', error);
    throw error;
  }
};

// API methods for GET, POST, PUT, PATCH, DELETE

// GET method
const get = <T>(url: string, params?: Record<string, any>): Promise<T> => {
  const queryParams = new URLSearchParams(params).toString();
  const finalUrl = queryParams ? `${url}?${queryParams}` : url;

  return fetchApi<T>('GET', finalUrl);
};

// POST method
const post = <T>(url: string, data: any): Promise<T> => {
  return fetchApi<T>('POST', url, data);
};

// PUT method
const put = <T>(url: string, data: any): Promise<T> => {
  return fetchApi<T>('PUT', url, data);
};

// PATCH method
const patch = <T>(url: string, data: any): Promise<T> => {
  return fetchApi<T>('PATCH', url, data);
};

// DELETE method
const del = <T>(url: string): Promise<T> => {
  return fetchApi<T>('DELETE', url);
};

// Export all methods
export { get, post, put, patch, del };
