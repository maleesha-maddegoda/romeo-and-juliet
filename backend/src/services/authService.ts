import { User } from '../models/types';

// In-memory user store
const users: User[] = [
  {
    id: 'usr_admin',
    name: 'Avanthi De Silva',
    email: 'admin@romeoandjuliet.lk',
    password: 'admin123',
    role: 'admin',
    createdAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'usr_customer',
    name: 'Kasun Perera',
    email: 'customer@romeoandjuliet.lk',
    password: 'customer123',
    role: 'customer',
    createdAt: '2026-01-01T00:00:00.000Z',
  },
];

export const authService = {
  login: (email: string, password: string): { user: Omit<User, 'password'>; token: string } | null => {
    const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (!user || user.password !== password) {
      return null;
    }
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password: _, ...userWithoutPass } = user;
    const token = `token_${user.role}_${user.id}_${Date.now()}`;
    return { user: userWithoutPass, token };
  },

  register: (name: string, email: string, password: string): { user: Omit<User, 'password'>; token: string } | null => {
    const existing = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (existing) return null;

    const newUser: User = {
      id: `usr_${Date.now()}`,
      name,
      email,
      password,
      role: 'customer',
      createdAt: new Date().toISOString(),
    };
    users.push(newUser);

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password: _, ...userWithoutPass } = newUser;
    const token = `token_customer_${newUser.id}_${Date.now()}`;
    return { user: userWithoutPass, token };
  },

  getById: (id: string): Omit<User, 'password'> | null => {
    const user = users.find((u) => u.id === id);
    if (!user) return null;
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password: _, ...userWithoutPass } = user;
    return userWithoutPass;
  },
};
