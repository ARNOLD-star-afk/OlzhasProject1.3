import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import fs from 'fs';
import path from 'path';
import { User, UserWithPassword } from '@/types';

const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  throw new Error('JWT_SECRET environment variable is required');
}
const USERS_DIR = path.join(process.cwd(), 'data', 'users');

// Ensure users directory exists
if (!fs.existsSync(USERS_DIR)) {
  fs.mkdirSync(USERS_DIR, { recursive: true });
}

export class AuthService {
  static async hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, 12);
  }

  static async comparePassword(password: string, hashedPassword: string): Promise<boolean> {
    return bcrypt.compare(password, hashedPassword);
  }

  static generateToken(userId: string): string {
    return jwt.sign({ userId }, JWT_SECRET, { expiresIn: '7d' });
  }

  static verifyToken(token: string): { userId: string } | null {
    try {
      return jwt.verify(token, JWT_SECRET) as { userId: string };
    } catch (error) {
      console.error('JWT verification failed:', error);
      return null;
    }
  }

  static async createUser(userData: Omit<UserWithPassword, 'id' | 'groupId' | 'createdAt' | 'updatedAt'>): Promise<User> {
    const userId = uuidv4();
    const groupId = uuidv4();
    const hashedPassword = await this.hashPassword(userData.password);
    
    const user: UserWithPassword = {
      ...userData,
      id: userId,
      groupId,
      password: hashedPassword,
      userType: userData.userType || 'job_seeker',
      skills: userData.skills || [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const userFilePath = path.join(USERS_DIR, `${userId}.json`);
    fs.writeFileSync(userFilePath, JSON.stringify(user, null, 2));

    return user;
  }

  static async getUserById(userId: string): Promise<UserWithPassword | null> {
    try {
      const userFilePath = path.join(USERS_DIR, `${userId}.json`);
      if (!fs.existsSync(userFilePath)) {
        return null;
      }
      const userData = fs.readFileSync(userFilePath, 'utf-8');
      return JSON.parse(userData);
    } catch (error) {
      console.error('Error reading user file:', error);
      return null;
    }
  }

  static async getUserByEmail(email: string): Promise<UserWithPassword | null> {
    try {
      const files = fs.readdirSync(USERS_DIR);
      for (const file of files) {
        if (file.endsWith('.json')) {
          const userData = fs.readFileSync(path.join(USERS_DIR, file), 'utf-8');
          const user = JSON.parse(userData);
          if (user.email === email) {
            return user;
          }
        }
      }
      return null;
    } catch (error) {
      console.error('Error searching users:', error);
      return null;
    }
  }

  static async updateUser(userId: string, updates: Partial<UserWithPassword>): Promise<UserWithPassword | null> {
    try {
      const user = await this.getUserById(userId);
      if (!user) return null;

      const updatedUser = {
        ...user,
        ...updates,
        updatedAt: new Date().toISOString(),
      };

      const userFilePath = path.join(USERS_DIR, `${userId}.json`);
      fs.writeFileSync(userFilePath, JSON.stringify(updatedUser, null, 2));

      return updatedUser;
    } catch (error) {
      console.error('Error updating user:', error);
      return null;
    }
  }
}