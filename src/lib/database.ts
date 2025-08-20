import { db, Parish, Photo, Slide, BlogPost, Schedule, TimelineEvent, Priest } from './turso';

// Parish operations
export const parishService = {
  async get(): Promise<Parish | null> {
    const results = await db.select<Parish>('parishes', '*', 'id = ?', ['parish-main']);
    return results[0] || null;
  },

  async update(data: Partial<Parish>): Promise<{ error: any }> {
    const updateData = {
      ...data,
      updated_at: new Date().toISOString()
    };
    return db.update('parishes', updateData, 'id = ?', ['parish-main']);
  }
};

// Photos operations
export const photosService = {
  async getAll(): Promise<Photo[]> {
    return db.select<Photo>('photos', '*', null, []);
  },

  async create(data: Omit<Photo, 'id' | 'created_at'>): Promise<{ error: any }> {
    const photoData = {
      ...data,
      id: crypto.randomUUID(),
      created_at: new Date().toISOString()
    };
    return db.insert('photos', photoData);
  },

  async update(id: string, data: Partial<Photo>): Promise<{ error: any }> {
    return db.update('photos', data, 'id = ?', [id]);
  },

  async delete(id: string): Promise<{ error: any }> {
    return db.delete('photos', 'id = ?', [id]);
  }
};

// Slides operations
export const slidesService = {
  async getActive(): Promise<Slide[]> {
    return db.select<Slide>('slides', '*', 'is_active = 1', []);
  },

  async getAll(): Promise<Slide[]> {
    return db.select<Slide>('slides', '*', null, []);
  },

  async create(data: Omit<Slide, 'id' | 'created_at'>): Promise<{ error: any }> {
    const slideData = {
      ...data,
      id: crypto.randomUUID(),
      created_at: new Date().toISOString()
    };
    return db.insert('slides', slideData);
  },

  async update(id: string, data: Partial<Slide>): Promise<{ error: any }> {
    return db.update('slides', data, 'id = ?', [id]);
  },

  async delete(id: string): Promise<{ error: any }> {
    return db.delete('slides', 'id = ?', [id]);
  }
};

// Blog posts operations
export const blogService = {
  async getPublished(): Promise<BlogPost[]> {
    return db.select<BlogPost>('blog_posts', '*', 'is_published = 1', []);
  },

  async getAll(): Promise<BlogPost[]> {
    return db.select<BlogPost>('blog_posts', '*', null, []);
  },

  async create(data: Omit<BlogPost, 'id' | 'created_at' | 'updated_at'>): Promise<{ error: any }> {
    const postData = {
      ...data,
      id: crypto.randomUUID(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    return db.insert('blog_posts', postData);
  },

  async update(id: string, data: Partial<BlogPost>): Promise<{ error: any }> {
    const updateData = {
      ...data,
      updated_at: new Date().toISOString()
    };
    return db.update('blog_posts', updateData, 'id = ?', [id]);
  },

  async delete(id: string): Promise<{ error: any }> {
    return db.delete('blog_posts', 'id = ?', [id]);
  }
};

// Schedules operations
export const schedulesService = {
  async getActive(): Promise<Schedule[]> {
    return db.select<Schedule>('schedules', '*', 'is_active = 1', []);
  },

  async getAll(): Promise<Schedule[]> {
    return db.select<Schedule>('schedules', '*', null, []);
  },

  async create(data: Omit<Schedule, 'id' | 'created_at'>): Promise<{ error: any }> {
    const scheduleData = {
      ...data,
      id: crypto.randomUUID(),
      created_at: new Date().toISOString()
    };
    return db.insert('schedules', scheduleData);
  },

  async update(id: string, data: Partial<Schedule>): Promise<{ error: any }> {
    return db.update('schedules', data, 'id = ?', [id]);
  },

  async delete(id: string): Promise<{ error: any }> {
    return db.delete('schedules', 'id = ?', [id]);
  }
};

// Timeline events operations
export const timelineService = {
  async getAll(): Promise<TimelineEvent[]> {
    return db.select<TimelineEvent>('timeline_events', '*', null, []);
  },

  async create(data: Omit<TimelineEvent, 'id' | 'created_at'>): Promise<{ error: any }> {
    const eventData = {
      ...data,
      id: crypto.randomUUID(),
      created_at: new Date().toISOString()
    };
    return db.insert('timeline_events', eventData);
  },

  async update(id: string, data: Partial<TimelineEvent>): Promise<{ error: any }> {
    return db.update('timeline_events', data, 'id = ?', [id]);
  },

  async delete(id: string): Promise<{ error: any }> {
    return db.delete('timeline_events', 'id = ?', [id]);
  }
};

// Priests operations
export const priestsService = {
  async getActive(): Promise<Priest[]> {
    return db.select<Priest>('priests', '*', 'is_active = 1', []);
  },

  async getAll(): Promise<Priest[]> {
    return db.select<Priest>('priests', '*', null, []);
  },

  async create(data: Omit<Priest, 'id' | 'created_at' | 'updated_at'>): Promise<{ error: any }> {
    const priestData = {
      ...data,
      id: crypto.randomUUID(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    return db.insert('priests', priestData);
  },

  async update(id: string, data: Partial<Priest>): Promise<{ error: any }> {
    const updateData = {
      ...data,
      updated_at: new Date().toISOString()
    };
    return db.update('priests', updateData, 'id = ?', [id]);
  },

  async delete(id: string): Promise<{ error: any }> {
    return db.delete('priests', 'id = ?', [id]);
  }
};