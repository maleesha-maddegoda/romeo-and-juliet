import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User, UserRole } from '../models/types';
import { config } from '../config';
import { getPool, isDatabaseEnabled } from '../db';

interface InternalUser extends User {
  passwordHash: string;
}

// In-memory fallback user store (hashes computed lazily on first use)
const memoryUsers: InternalUser[] = [
  {
    id: 'usr_demo_admin',
    name: 'Avanthi De Silva',
    email: 'admin@romeoandjuliet.lk',
    passwordHash: bcrypt.hashSync('admin123', 10),
    role: 'admin',
    createdAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'usr_demo_customer',
    name: 'Kasun Perera',
    email: 'customer@romeoandjuliet.lk',
    passwordHash: bcrypt.hashSync('customer123', 10),
    role: 'customer',
    createdAt: '2026-01-01T00:00:00.000Z',
  },
];

const signToken = (user: { id: string; email: string; role: UserRole }): string => {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    config.jwtSecret,
    { algorithm: 'HS256', expiresIn: config.jwtExpiresIn as jwt.SignOptions['expiresIn'] }
  );
};

const stripSensitive = (user: {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt: string;
}): Omit<User, 'password'> => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role,
  createdAt: user.createdAt,
});

export const authService = {
  login: async (
    email: string,
    password: string
  ): Promise<{ user: Omit<User, 'password'>; token: string } | null> => {
    const cleanEmail = email.trim().toLowerCase();

    if (isDatabaseEnabled()) {
      const pool = getPool();
      const res = await pool.query<{
        id: string;
        name: string;
        email: string;
        password_hash: string;
        role: UserRole;
        created_at: Date;
      }>('SELECT id, name, email, password_hash, role, created_at FROM users WHERE LOWER(email) = $1 LIMIT 1', [
        cleanEmail,
      ]);

      const row = res.rows[0];
      if (!row) return null;

      const isValid = await bcrypt.compare(password, row.password_hash);
      if (!isValid) return null;

      const safeUser = stripSensitive({
        id: row.id,
        name: row.name,
        email: row.email,
        role: row.role,
        createdAt: new Date(row.created_at).toISOString(),
      });
      return { user: safeUser, token: signToken(safeUser) };
    }

    const user = memoryUsers.find((u) => u.email.toLowerCase() === cleanEmail);
    if (!user) return null;

    const isValid = await bcrypt.compare(password, user.passwordHash);
    if (!isValid) return null;

    const safeUser = stripSensitive(user);
    return { user: safeUser, token: signToken(safeUser) };
  },

  register: async (
    name: string,
    email: string,
    password: string
  ): Promise<{ user: Omit<User, 'password'>; token: string } | null> => {
    const cleanEmail = email.trim().toLowerCase();
    const cleanName = name.trim();
    const passwordHash = await bcrypt.hash(password, 10);
    const id = `usr_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    const createdAt = new Date().toISOString();

    if (isDatabaseEnabled()) {
      const pool = getPool();
      const existing = await pool.query('SELECT id FROM users WHERE LOWER(email) = $1 LIMIT 1', [cleanEmail]);
      if (existing.rows.length > 0) return null;

      await pool.query(
        'INSERT INTO users (id, name, email, password_hash, role, created_at) VALUES ($1, $2, $3, $4, $5, $6)',
        [id, cleanName, cleanEmail, passwordHash, 'customer', createdAt]
      );

      const safeUser = stripSensitive({ id, name: cleanName, email: cleanEmail, role: 'customer', createdAt });
      return { user: safeUser, token: signToken(safeUser) };
    }

    const existing = memoryUsers.find((u) => u.email.toLowerCase() === cleanEmail);
    if (existing) return null;

    const newUser: InternalUser = {
      id,
      name: cleanName,
      email: cleanEmail,
      passwordHash,
      role: 'customer',
      createdAt,
    };
    memoryUsers.push(newUser);

    const safeUser = stripSensitive(newUser);
    return { user: safeUser, token: signToken(safeUser) };
  },

  getById: async (id: string): Promise<Omit<User, 'password'> | null> => {
    if (isDatabaseEnabled()) {
      const pool = getPool();
      const res = await pool.query<{
        id: string;
        name: string;
        email: string;
        role: UserRole;
        created_at: Date;
      }>('SELECT id, name, email, role, created_at FROM users WHERE id = $1 LIMIT 1', [id]);

      const row = res.rows[0];
      if (!row) return null;

      return stripSensitive({
        id: row.id,
        name: row.name,
        email: row.email,
        role: row.role,
        createdAt: new Date(row.created_at).toISOString(),
      });
    }

    const user = memoryUsers.find((u) => u.id === id);
    if (!user) return null;
    return stripSensitive(user);
  },
};
