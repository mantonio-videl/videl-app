import { User } from '../model/types';

type LoginPayload = {
  email: string;
  password: string;
};

type RegisterPayload = {
  name: string;
  email: string;
  password: string;
};

const mockUser: User = {
  id: '1',
  name: 'Usuário Demo',
  email: 'demo@videl.com'
};

export const authService = {
  login: async ({ email, password }: LoginPayload): Promise<User> => {
    if (password !== '123456') {
      throw new Error('Invalid credentials');
    }
    return mockUser;
  },

  register: async ({ name, email }: RegisterPayload): Promise<User> => {
    return {
      id: Date.now().toString(),
      name,
      email
    };
  }
};
