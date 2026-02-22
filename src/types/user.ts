export interface User {
  id: number;
  name: string;
  email: string;
  address: string;
  phone: number;
  password?: string; // Optional, only for login/register
}

export interface UserRegister{
  name: string;
  email: string;
  address: string;
  phone: number;
  password: string;
}
