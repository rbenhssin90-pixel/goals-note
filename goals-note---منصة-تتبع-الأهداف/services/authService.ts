
import { User } from '../types';

// استخدام Web Crypto API لتشفير كلمات المرور
async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

interface StoredUser extends User {
  passwordHash: string;
}

export const authService = {
  // إنشاء حساب جديد
  async signup(name: string, email: string, password: string): Promise<User> {
    const usersJson = localStorage.getItem('goalsnote_registered_users') || '{}';
    const users: Record<string, StoredUser> = JSON.parse(usersJson);

    if (users[email]) {
      throw new Error('EMAIL_EXISTS');
    }

    const passwordHash = await hashPassword(password);
    const newUser: StoredUser = {
      id: crypto.randomUUID(),
      name,
      email,
      passwordHash
    };

    users[email] = newUser;
    localStorage.setItem('goalsnote_registered_users', JSON.stringify(users));
    
    // إرجاع بيانات المستخدم بدون الهاش للأمان
    const { passwordHash: _, ...userWithoutHash } = newUser;
    return userWithoutHash;
  },

  // تسجيل الدخول
  async login(email: string, password: string): Promise<User> {
    const usersJson = localStorage.getItem('goalsnote_registered_users') || '{}';
    const users: Record<string, StoredUser> = JSON.parse(usersJson);
    const storedUser = users[email];

    if (!storedUser) {
      throw new Error('USER_NOT_FOUND');
    }

    const inputHash = await hashPassword(password);
    if (inputHash !== storedUser.passwordHash) {
      throw new Error('INVALID_PASSWORD');
    }

    const { passwordHash: _, ...userWithoutHash } = storedUser;
    return userWithoutHash;
  }
};
