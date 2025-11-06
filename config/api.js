import { Platform } from 'react-native';

// ============================================
// CONFIGURATION FOR YOUR BACKEND SERVER
// ============================================
// For physical devices (Android/iOS), you need to use your computer's local IP address
// Find your IP: 
//   Windows: ipconfig (look for IPv4 Address)
//   Mac/Linux: ifconfig or ip addr (look for inet)
// Example: 'http://192.168.1.100:8000'
// ============================================
const PHYSICAL_DEVICE_IP = null; // Set this to your computer's IP if testing on physical device
// Example: const PHYSICAL_DEVICE_IP = '192.168.1.100';

// Get the API base URL based on the platform
export const getApiUrl = () => {
  // For development, you can change this based on your setup
  if (__DEV__) {
    // If testing on physical device, use the IP address
    if (PHYSICAL_DEVICE_IP) {
      return `http://${PHYSICAL_DEVICE_IP}:8000`;
    }
    
    // Android Emulator uses 10.0.2.2 to access localhost
    if (Platform.OS === 'android') {
      return 'http://10.0.2.2:8000';
    }
    // iOS Simulator can use localhost
    if (Platform.OS === 'ios') {
      return 'http://localhost:8000';
    }
    // Web uses localhost
    return 'http://localhost:8000';
  }
  
  // For production, use your actual backend URL
  return 'https://your-production-api.com';
};

// API endpoints
export const API_ENDPOINTS = {
  LOGIN: '/login',
  SIGNUP: '/user',
  // Add more endpoints as needed
};

// Helper function to get full URL
export const getApiEndpoint = (endpoint) => {
  return `${getApiUrl()}${endpoint}`;
};

