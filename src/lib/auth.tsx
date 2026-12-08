'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { User } from '@/lib/types';
import { initialUsers } from '@/lib/data';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAdmin: boolean;
  login: (email: string, password?: string) => Promise<{ success: boolean; error?: string }>;
  signup: (name: string, email: string, password?: string) => Promise<{ success: boolean; error?: string }>;
  loginWithGoogle: (googleUser: { name: string; email: string; avatar?: string; id?: string }) => User;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isLoading: true,
  isAdmin: false,
  login: async () => ({ success: false }),
  signup: async () => ({ success: false }),
  loginWithGoogle: () => ({} as User),
  logout: () => {},
  updateProfile: () => {},
});

// Predefined accounts with known credentials
const defaultCredentials: Record<string, { user: User; pass: string }> = {
  'admin@inkspace.com': {
    user: initialUsers[0], // Arjun Kapoor (Chief Editor / Admin)
    pass: 'admin123',
  },
  'alex@inkspace.com': {
    user: initialUsers[1], // Alex Kumar
    pass: 'user123',
  },
  'priya@inkspace.com': {
    user: initialUsers[2], // Priya Sharma
    pass: 'user123',
  },
  'rohan@inkspace.com': {
    user: initialUsers[3], // Rohan Mehta
    pass: 'user123',
  },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Restore authenticated session from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem('inkspace_user');
      if (stored) {
        setUser(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to load user', e);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = async (email: string, password?: string): Promise<{ success: boolean; error?: string }> => {
    const trimmedEmail = email.trim().toLowerCase();
    const cleanPassword = (password || '').trim();

    // Check predefined accounts
    if (defaultCredentials[trimmedEmail]) {
      const match = defaultCredentials[trimmedEmail];
      if (cleanPassword && cleanPassword !== match.pass) {
        return { success: false, error: 'Incorrect password. Please try again.' };
      }
      setUser(match.user);
      localStorage.setItem('inkspace_user', JSON.stringify(match.user));
      return { success: true };
    }

    // Check registered custom users
    try {
      const customUsers: User[] = JSON.parse(localStorage.getItem('inkspace_registered_users') || '[]');
      const found = customUsers.find((u) => u.email.toLowerCase() === trimmedEmail);
      if (found) {
        if (found.password && cleanPassword && found.password !== cleanPassword) {
          return { success: false, error: 'Incorrect password. Please try again.' };
        }
        setUser(found);
        localStorage.setItem('inkspace_user', JSON.stringify(found));
        return { success: true };
      }
    } catch (e) {
      console.error(e);
    }

    return { success: false, error: 'No account found with this email address. Please sign up.' };
  };

  const signup = async (
    name: string,
    email: string,
    password?: string
  ): Promise<{ success: boolean; error?: string }> => {
    const trimmedEmail = email.trim().toLowerCase();
    const cleanName = name.trim();
    const cleanPassword = (password || '').trim();

    if (!cleanName) {
      return { success: false, error: 'Please provide your full name.' };
    }
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      return { success: false, error: 'Please provide a valid email address.' };
    }
    if (cleanPassword && cleanPassword.length < 6) {
      return { success: false, error: 'Password must be at least 6 characters long.' };
    }

    // Check if account already exists
    if (defaultCredentials[trimmedEmail]) {
      return { success: false, error: 'An account with this email already exists. Please sign in.' };
    }

    let existingUsers: User[] = [];
    try {
      existingUsers = JSON.parse(localStorage.getItem('inkspace_registered_users') || '[]');
      if (existingUsers.some((u) => u.email.toLowerCase() === trimmedEmail)) {
        return { success: false, error: 'An account with this email already exists. Please sign in.' };
      }
    } catch (e) {
      console.error(e);
    }

    // Generate random avatar from DiceBear or Unsplash portraits
    const avatar = `https://images.unsplash.com/photo-${
      ['1534528741775-53994a69daeb', '1507003211169-0a1dd7228f2d', '1494790108377-be9c29b29330', '1500648767791-00dcc994a43e'][
        Math.floor(Math.random() * 4)
      ]
    }?w=150&h=150&fit=crop&crop=face`;

    const newUser: User = {
      id: 'user-' + Date.now(),
      name: cleanName,
      email: trimmedEmail,
      password: cleanPassword,
      avatar,
      bio: 'Storyteller & reader on InkSpace.',
      role: trimmedEmail.includes('admin') ? 'admin' : 'user',
      createdAt: new Date().toISOString(),
    };

    existingUsers.push(newUser);
    try {
      localStorage.setItem('inkspace_registered_users', JSON.stringify(existingUsers));
    } catch (e) {
      console.error(e);
    }

    setUser(newUser);
    localStorage.setItem('inkspace_user', JSON.stringify(newUser));
    return { success: true };
  };

  const loginWithGoogle = (googleUser: { name: string; email: string; avatar?: string; id?: string }): User => {
    const trimmedEmail = googleUser.email.trim().toLowerCase();

    // 1. Check predefined accounts
    if (defaultCredentials[trimmedEmail]) {
      const match = defaultCredentials[trimmedEmail].user;
      setUser(match);
      localStorage.setItem('inkspace_user', JSON.stringify(match));
      return match;
    }

    // 2. Check registered custom users
    let registered: User[] = [];
    try {
      registered = JSON.parse(localStorage.getItem('inkspace_registered_users') || '[]');
    } catch (e) {
      console.error(e);
    }

    const found = registered.find((u) => u.email.toLowerCase() === trimmedEmail);
    if (found) {
      if (googleUser.avatar) found.avatar = googleUser.avatar;
      if (googleUser.name && !found.name) found.name = googleUser.name;
      setUser(found);
      localStorage.setItem('inkspace_user', JSON.stringify(found));
      return found;
    }

    // 3. Create fresh user
    const newUser: User = {
      id: googleUser.id || 'google-' + Date.now(),
      name: googleUser.name || trimmedEmail.split('@')[0],
      email: trimmedEmail,
      avatar:
        googleUser.avatar ||
        'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      bio: 'Storyteller & reader on InkSpace.',
      role: trimmedEmail.includes('admin') ? 'admin' : 'user',
      createdAt: new Date().toISOString(),
    };

    registered.push(newUser);
    try {
      localStorage.setItem('inkspace_registered_users', JSON.stringify(registered));
    } catch (e) {
      console.error(e);
    }

    setUser(newUser);
    localStorage.setItem('inkspace_user', JSON.stringify(newUser));
    return newUser;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('inkspace_user');
  };

  const updateProfile = (updates: Partial<User>) => {
    if (!user) return;
    const updated = { ...user, ...updates };
    setUser(updated);
    localStorage.setItem('inkspace_user', JSON.stringify(updated));

    // Update in registered users list if present
    try {
      const users: User[] = JSON.parse(localStorage.getItem('inkspace_registered_users') || '[]');
      const idx = users.findIndex((u) => u.id === user.id);
      if (idx > -1) {
        users[idx] = updated;
        localStorage.setItem('inkspace_registered_users', JSON.stringify(users));
      }
    } catch (e) {
      console.error(e);
    }
  };

  const isAdmin = user?.role === 'admin';

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAdmin,
        login,
        signup,
        loginWithGoogle,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
