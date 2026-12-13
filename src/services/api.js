import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true, // send the refresh-token cookie
  headers: { 'Content-Type': 'application/json' },
});

// The store is attached lazily (see store/index.js) to avoid a circular
// import between this module and the slices that depend on it.
let currentStore = null;
export const attachStore = (store) => {
  currentStore = store;
};

// Attach the current access token to every request
api.interceptors.request.use((config) => {
  const token = currentStore?.getState().auth.accessToken;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

let isRefreshing = false;
let pendingRequests = [];

const resolvePending = (token) => {
  pendingRequests.forEach(({ resolve }) => resolve(token));
  pendingRequests = [];
};

const rejectPending = (error) => {
  pendingRequests.forEach(({ reject }) => reject(error));
  pendingRequests = [];
};

// Endpoints that must never trigger a refresh-and-retry: a 401 here means the
// credentials/refresh-token themselves were rejected, so retrying would loop.
const NON_REFRESHABLE_ROUTES = ['/auth/login', '/auth/register', '/auth/refresh', '/auth/logout'];

// On 401, attempt a silent refresh once, then retry the original request.
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    const status = error.response?.status;
    const isNonRefreshableRoute = NON_REFRESHABLE_ROUTES.some((route) =>
      originalRequest?.url?.includes(route)
    );

    if (status === 401 && !originalRequest._retry && !isNonRefreshableRoute) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          pendingRequests.push({ resolve, reject });
        }).then((token) => {
          originalRequest.headers.Authorization = `Bearer ${token}`;
          return api(originalRequest);
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const { data } = await axios.post(
          `${API_URL}/auth/refresh`,
          {},
          { withCredentials: true }
        );
        const newToken = data.data.accessToken;
        currentStore?.dispatch({ type: 'auth/setAccessToken', payload: newToken });
        resolvePending(newToken);
        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        return api(originalRequest);
      } catch (refreshError) {
        rejectPending(refreshError);
        currentStore?.dispatch({ type: 'auth/logoutLocal' });
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export const extractErrorMessage = (error) =>
  error?.response?.data?.message || error?.message || 'Something went wrong. Please try again.';

export default api;
