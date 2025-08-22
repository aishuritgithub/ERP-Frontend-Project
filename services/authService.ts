
import axios from 'axios';

// Define AxiosError locally (do NOT import from axios)
interface AxiosError {
  isAxiosError?: boolean;
  response?: {
    data?: any;
    status?: number;
    headers?: any;
  };
  request?: any;
  message?: string;
  config?: any;
}

function isAxiosError(error: any): error is AxiosError {
  return error?.isAxiosError === true;
}

interface LoginRequest {
  username: string;
  password: string;
}

interface LoginResponse {
  access: string;
  refresh: string;
}

export const handleLogin = async (
  credentials: LoginRequest
): Promise<LoginResponse | null> => {
  try {
    const response = await axios.post<LoginResponse>(
      'http://127.0.0.1:8000/login/',
      credentials
    );

    const { access, refresh } = response.data;

    localStorage.setItem('access', access);
    localStorage.setItem('refresh', refresh);

    return response.data;
  } catch (error: unknown) {
    if (isAxiosError(error)) {
      console.error('Login failed:', error.response?.data);
    } else {
      console.error('Unexpected error:', error);
    }
    return null;
  }
};
