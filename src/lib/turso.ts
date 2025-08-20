import { createClient } from '@libsql/client';
import { CloudinaryStorage } from './cloudinary';

// Database configuration
const databaseUrl = import.meta.env.VITE_TURSO_DATABASE_URL;
const authToken = import.meta.env.VITE_TURSO_AUTH_TOKEN;

if (!databaseUrl || !authToken) {
  console.error('Missing Turso credentials. Please check your .env file.');
}

export const turso = createClient({
  url: databaseUrl,
  authToken: authToken,
});

// Database types
export interface Parish {
  id: string;
  name: string;
  history: string;
  founded_year: number;
  address: string;
  phone: string;
  email: string;
  logo_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface Photo {
  id: string;
  title: string;
  description: string | null;
  image_url: string;
  category: 'history' | 'events' | 'celebrations' | 'community';
  created_at: string;
}

export interface Slide {
  id: string;
  title: string;
  description: string;
  image_url: string;
  order_index: number;
  is_active: boolean;
  created_at: string;
}

export interface BlogPost {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  featured_image: string | null;
  author: string;
  is_published: boolean;
  slug: string;
  created_at: string;
  updated_at: string;
}

export interface Schedule {
  id: string;
  day_of_week: string;
  time: string;
  description: string;
  is_active: boolean;
  created_at: string;
}

export interface TimelineEvent {
  id: string;
  year: number;
  title: string;
  description: string;
  image_url: string | null;
  created_at: string;
}

export interface Priest {
  id: string;
  name: string;
  title: string;
  photo_url: string | null;
  short_bio: string;
  full_bio: string;
  ordination_year: number | null;
  parish_since: number | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

// Simple authentication state management
interface AuthState {
  user: { email: string } | null;
  isAuthenticated: boolean;
}

class SimpleAuth {
  private state: AuthState = { user: null, isAuthenticated: false };
  private listeners: ((state: AuthState) => void)[] = [];

  async signInWithPassword(credentials: { email: string; password: string }) {
    // Simple authentication - in production, you'd want proper authentication
    if (credentials.email && credentials.password) {
      this.state = {
        user: { email: credentials.email },
        isAuthenticated: true
      };
      this.notifyListeners();
      return { error: null };
    }
    return { error: new Error('Invalid credentials') };
  }

  async signUp(credentials: { email: string; password: string }) {
    // Simple sign up - in production, you'd want proper user management
    if (credentials.email && credentials.password) {
      return { error: null };
    }
    return { error: new Error('Invalid credentials') };
  }

  async signOut() {
    this.state = { user: null, isAuthenticated: false };
    this.notifyListeners();
  }

  getSession() {
    return Promise.resolve({
      data: {
        session: this.state.isAuthenticated ? { user: this.state.user } : null
      }
    });
  }

  onAuthStateChange(callback: (event: string, session: any) => void) {
    const listener = (state: AuthState) => {
      callback(state.isAuthenticated ? 'SIGNED_IN' : 'SIGNED_OUT', 
               state.isAuthenticated ? { user: state.user } : null);
    };
    this.listeners.push(listener);
    
    return {
      data: {
        subscription: {
          unsubscribe: () => {
            const index = this.listeners.indexOf(listener);
            if (index > -1) this.listeners.splice(index, 1);
          }
        }
      }
    };
  }

  private notifyListeners() {
    this.listeners.forEach(listener => listener(this.state));
  }
}

export const auth = new SimpleAuth();

export const storage = {
  from: (bucket: string) => new CloudinaryStorage()
};

// Utility functions for database operations
export const db = {
  async select<T>(table: string, columns = '*', where?: string, params?: any[]): Promise<T[]> {
    try {
      let query = `SELECT ${columns} FROM ${table}`;
      if (where) {
        query += ` WHERE ${where}`;
      }
      
      const result = await turso.execute({
        sql: query,
        args: params || []
      });
      
      return result.rows.map(row => {
        const obj: any = {};
        result.columns.forEach((col, index) => {
          obj[col] = row[index];
        });
        return obj;
      }) as T[];
    } catch (error) {
      console.error('Database select error:', error);
      return [];
    }
  },

  async insert(table: string, data: Record<string, any>) {
    try {
      const columns = Object.keys(data);
      const placeholders = columns.map(() => '?').join(', ');
      const values = Object.values(data);
      
      const query = `INSERT INTO ${table} (${columns.join(', ')}) VALUES (${placeholders})`;
      
      await turso.execute({
        sql: query,
        args: values
      });
      
      return { error: null };
    } catch (error) {
      console.error('Database insert error:', error);
      return { error };
    }
  },

  async update(table: string, data: Record<string, any>, where: string, params: any[]) {
    try {
      const setClause = Object.keys(data).map(key => `${key} = ?`).join(', ');
      const values = [...Object.values(data), ...params];
      
      const query = `UPDATE ${table} SET ${setClause} WHERE ${where}`;
      
      await turso.execute({
        sql: query,
        args: values
      });
      
      return { error: null };
    } catch (error) {
      console.error('Database update error:', error);
      return { error };
    }
  },

  async delete(table: string, where: string, params: any[]) {
    try {
      const query = `DELETE FROM ${table} WHERE ${where}`;
      
      await turso.execute({
        sql: query,
        args: params
      });
      
      return { error: null };
    } catch (error) {
      console.error('Database delete error:', error);
      return { error };
    }
  }
};