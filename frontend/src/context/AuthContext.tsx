import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole } from '../types';
import { apiRequest, ApiError, getStoredToken, setStoredToken } from '../services/api';

export const DEMO_ACCOUNTS = {
  customer: {
    email: 'customer@romeoandjuliet.lk',
    password: import.meta.env.DEV ? 'customer123' : '',
    name: 'Kasun Perera',
    role: 'customer' as UserRole,
  },
  admin: {
    email: 'admin@romeoandjuliet.lk',
    password: import.meta.env.DEV ? 'admin123' : '',
    name: 'Avanthi De Silva',
    role: 'admin' as UserRole,
  },
};

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; user?: User; error?: string }>;
  signup: (name: string, email: string, password: string) => Promise<{ success: boolean; user?: User; error?: string }>;
  logout: () => void;
  loginAsDemo: (role: 'customer' | 'admin') => Promise<User>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const AUTH_STORAGE_KEY = 'rj_auth_user_v2';
const USERS_STORAGE_KEY = 'rj_users_db';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem(AUTH_STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const saveUserSession = (userData: User | null, token?: string | null) => {
    setUser(userData);
    try {
      if (userData) {
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(userData));
      } else {
        localStorage.removeItem(AUTH_STORAGE_KEY);
      }
    } catch {
      // ignore
    }
    if (token !== undefined) {
      setStoredToken(token);
    }
  };

  // Validate existing JWT session against backend when online
  useEffect(() => {
    const token = getStoredToken();
    if (!token) return;

    apiRequest<User>('/auth/me')
      .then((serverUser) => {
        saveUserSession(serverUser);
      })
      .catch((err) => {
        if (err instanceof ApiError && err.status === 401) {
          saveUserSession(null, null);
        }
      });
  }, []);

  // Keep a local fallback user store ONLY in local development mode
  useEffect(() => {
    if (!import.meta.env.DEV) return;
    try {
      const existing = localStorage.getItem(USERS_STORAGE_KEY);
      if (!existing) {
        const initialUsers = [
          {
            id: 'usr_demo_admin',
            name: DEMO_ACCOUNTS.admin.name,
            email: DEMO_ACCOUNTS.admin.email,
            password: DEMO_ACCOUNTS.admin.password,
            role: DEMO_ACCOUNTS.admin.role,
            createdAt: '2026-01-01T00:00:00.000Z',
          },
          {
            id: 'usr_demo_customer',
            name: DEMO_ACCOUNTS.customer.name,
            email: DEMO_ACCOUNTS.customer.email,
            password: DEMO_ACCOUNTS.customer.password,
            role: DEMO_ACCOUNTS.customer.role,
            createdAt: '2026-01-15T00:00:00.000Z',
          },
        ];
        localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(initialUsers));
      }
    } catch {
      // ignore
    }
  }, []);

  const offlineLogin = (cleanEmail: string, cleanPass: string): { success: boolean; user?: User; error?: string } => {
    const usersStr = localStorage.getItem(USERS_STORAGE_KEY);
    const users = usersStr ? JSON.parse(usersStr) : [];

    if (cleanEmail === DEMO_ACCOUNTS.admin.email.toLowerCase() && cleanPass === DEMO_ACCOUNTS.admin.password) {
      const adminUser: User = {
        id: 'usr_demo_admin',
        name: DEMO_ACCOUNTS.admin.name,
        email: DEMO_ACCOUNTS.admin.email,
        role: 'admin',
        createdAt: new Date().toISOString(),
      };
      saveUserSession(adminUser, null);
      return { success: true, user: adminUser };
    }

    if (cleanEmail === DEMO_ACCOUNTS.customer.email.toLowerCase() && cleanPass === DEMO_ACCOUNTS.customer.password) {
      const customerUser: User = {
        id: 'usr_demo_customer',
        name: DEMO_ACCOUNTS.customer.name,
        email: DEMO_ACCOUNTS.customer.email,
        role: 'customer',
        createdAt: new Date().toISOString(),
      };
      saveUserSession(customerUser, null);
      return { success: true, user: customerUser };
    }

    const match = users.find((u: { email: string; password?: string }) => u.email.toLowerCase() === cleanEmail);
    if (!match) {
      return { success: false, error: 'No account found with this email address.' };
    }
    if (match.password !== cleanPass) {
      return { success: false, error: 'Incorrect password. Please try again.' };
    }

    const loggedUser: User = {
      id: match.id,
      name: match.name,
      email: match.email,
      role: match.role || 'customer',
      createdAt: match.createdAt || new Date().toISOString(),
    };
    saveUserSession(loggedUser, null);
    return { success: true, user: loggedUser };
  };

  const login = async (email: string, password: string): Promise<{ success: boolean; user?: User; error?: string }> => {
    const cleanEmail = email.trim().toLowerCase();
    const cleanPass = password.trim();

    try {
      const data = await apiRequest<{ user: User; token: string }>('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email: cleanEmail, password: cleanPass }),
      });
      saveUserSession(data.user, data.token);
      return { success: true, user: data.user };
    } catch (err) {
      if (err instanceof ApiError && !err.isNetworkError) {
        return { success: false, error: err.message };
      }
      if (!import.meta.env.DEV) {
        return { success: false, error: 'Unable to connect to authentication server. Please try again shortly.' };
      }
      return offlineLogin(cleanEmail, cleanPass);
    }
  };

  const signup = async (name: string, email: string, password: string): Promise<{ success: boolean; user?: User; error?: string }> => {
    const cleanEmail = email.trim().toLowerCase();
    const cleanName = name.trim();
    const cleanPass = password.trim();

    if (!cleanName || !cleanEmail || !cleanPass) {
      return { success: false, error: 'All fields are required.' };
    }

    try {
      const data = await apiRequest<{ user: User; token: string }>('/auth/register', {
        method: 'POST',
        body: JSON.stringify({ name: cleanName, email: cleanEmail, password: cleanPass }),
      });
      saveUserSession(data.user, data.token);
      return { success: true, user: data.user };
    } catch (err) {
      if (err instanceof ApiError && !err.isNetworkError) {
        return { success: false, error: err.message };
      }
      if (!import.meta.env.DEV) {
        return { success: false, error: 'Unable to connect to registration server. Please try again shortly.' };
      }

      try {
        const usersStr = localStorage.getItem(USERS_STORAGE_KEY);
        const users = usersStr ? JSON.parse(usersStr) : [];

        if (users.some((u: { email: string }) => u.email.toLowerCase() === cleanEmail)) {
          return { success: false, error: 'An account with this email already exists.' };
        }

        const newUserRecord = {
          id: `usr_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
          name: cleanName,
          email: cleanEmail,
          password: cleanPass,
          role: 'customer' as UserRole,
          createdAt: new Date().toISOString(),
        };

        users.push(newUserRecord);
        localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));

        const loggedUser: User = {
          id: newUserRecord.id,
          name: newUserRecord.name,
          email: newUserRecord.email,
          role: newUserRecord.role,
          createdAt: newUserRecord.createdAt,
        };

        saveUserSession(loggedUser, null);
        return { success: true, user: loggedUser };
      } catch {
        return { success: false, error: 'Registration failed. Please try again.' };
      }
    }
  };

  const logout = () => {
    saveUserSession(null, null);
  };

  const loginAsDemo = async (role: 'customer' | 'admin'): Promise<User> => {
    if (!import.meta.env.DEV) {
      throw new Error('Demo quick-login is disabled in production builds.');
    }
    const account = DEMO_ACCOUNTS[role];
    try {
      const data = await apiRequest<{ user: User; token: string }>('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email: account.email, password: account.password }),
      });
      saveUserSession(data.user, data.token);
      return data.user;
    } catch {
      const demoUser: User = {
        id: role === 'admin' ? 'usr_demo_admin' : 'usr_demo_customer',
        name: account.name,
        email: account.email,
        role: account.role,
        createdAt: new Date().toISOString(),
      };
      saveUserSession(demoUser, null);
      return demoUser;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isAdmin: user?.role === 'admin',
        login,
        signup,
        logout,
        loginAsDemo,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
