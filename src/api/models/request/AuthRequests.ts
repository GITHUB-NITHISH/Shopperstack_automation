export type UserRole = 'ADMIN' | 'SHOPPER' | 'MERCHANT' | 'SUPER_ADMIN';
export interface LoginRequest {
  email: string;
  password: string;
  role: UserRole;
}
export interface ShopperRegistrationRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  gender: 'MALE' | 'FEMALE' | 'OTHER';
  phone: number;
  city: string;
  state: string;
  country: string;
  zoneId: string;
}

export interface UserRegistrationRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  gender: string;
  phone: string;
  dob: string;
  role: Exclude<UserRole, 'SHOPPER'>;
  city: string;
  state: string;
  country: string;
  zoneId: string;
}

export interface ForgotPasswordRequest {
  email: string;
}
export interface ResetPasswordRequest {
  password: string;
}
