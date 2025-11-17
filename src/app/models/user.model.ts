export interface User {
  id: string;
  email: string;
  password?: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  role: 'landlord' | 'tenant' | 'both';
  createdAt: Date;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface SignupRequest {
  email: string;
  password: string;
  confirmPassword: string;
  firstName: string;
  lastName: string;
  phoneNumber: string;
  role: 'landlord' | 'tenant' | 'both';
}

export interface AuthResponse {
  user: User;
  token: string;
}
