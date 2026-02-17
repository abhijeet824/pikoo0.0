// lib/axiosInstance.ts
'use client';

import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import { getValidToken, refreshUserToken } from '@/lib/authUtils';
import { useAuthStore } from '@/store/authStore';

const axiosInstance = axios.create({
  baseURL: 'https://backend.pikoo.ai',
  //baseURL:'http://localhost:8000/',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Track if we're currently refreshing to prevent multiple simultaneous refreshes
let isRefreshing = false;
let refreshSubscribers: ((token: string) => void)[] = [];

/**
 * Subscribe to token refresh completion
 */
function subscribeTokenRefresh(callback: (token: string) => void) {
  refreshSubscribers.push(callback);
}

/**
 * Notify all subscribers when token is refreshed
 */
function onTokenRefreshed(token: string) {
  refreshSubscribers.forEach((callback) => callback(token));
  refreshSubscribers = [];
}

// ==================== REQUEST INTERCEPTOR ====================
axiosInstance.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    try {
      // Get valid token (auto-refreshes if expiring soon)
      const token = await getValidToken();

      if (token) {
        // Attach token to Authorization header
        config.headers = config.headers || {};
        config.headers.Authorization = `Bearer ${token}`;
        console.log('Axios: Token attached to request');
      } else {
        console.warn('Axios: No token available for request');
      }

      return config;
      
    } catch (error) {
      console.error('Axios: Error in request interceptor:', error);
      return config; // Continue without token
    }
  },
  (error) => {
    console.error('Axios: Request interceptor error:', error);
    return Promise.reject(error);
  }
);

// ==================== RESPONSE INTERCEPTOR ====================
axiosInstance.interceptors.response.use(
  // Success responses pass through
  (response) => response,
  
  // Handle errors
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

    // If error is 401 and we haven't retried yet
    if (error.response?.status === 401 && !originalRequest._retry) {
      
      // If already refreshing, queue this request
      if (isRefreshing) {
        console.log('Axios: Token refresh in progress, queuing request...');
        
        return new Promise((resolve) => {
          subscribeTokenRefresh(async (newToken: string) => {
            originalRequest.headers = originalRequest.headers || {};
            originalRequest.headers.Authorization = `Bearer ${newToken}`;
            resolve(axiosInstance(originalRequest));
          });
        });
      }

      // Mark that we've tried to refresh for this request
      originalRequest._retry = true;
      isRefreshing = true;

      try {
        console.log('Axios: 401 error - attempting token refresh...');
        
        // Force refresh token
        const newToken = await refreshUserToken();

        if (newToken) {
          console.log('Axios: Token refreshed successfully, retrying request');
          isRefreshing = false;
          
          // Notify all queued requests
          onTokenRefreshed(newToken);

          // Retry original request with new token
          originalRequest.headers = originalRequest.headers || {};
          originalRequest.headers.Authorization = `Bearer ${newToken}`;
          return axiosInstance(originalRequest);
          
        } else {
          // Refresh failed - sign out user
          console.error('Axios: Token refresh failed - signing out user');
          isRefreshing = false;
          
          useAuthStore.getState().signOut();
          
          // Redirect to home
          if (typeof window !== 'undefined') {
            window.location.href = '/login';
          }
          
          return Promise.reject(error);
        }
        
      } catch (refreshError) {
        console.error('Axios: Token refresh error:', refreshError);
        isRefreshing = false;
        
        // Sign out user on refresh failure
        useAuthStore.getState().signOut();
        
        if (typeof window !== 'undefined') {
          window.location.href = '/login';
        }
        
        return Promise.reject(refreshError);
      }
    }

    // For other errors, just reject
    return Promise.reject(error);
  }
);

export default axiosInstance;