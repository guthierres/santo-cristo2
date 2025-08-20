// Cloudinary integration for image storage
// Since Turso.tech doesn't provide file storage, we'll use Cloudinary

interface CloudinaryResponse {
  secure_url: string;
  public_id: string;
  [key: string]: any;
}

export class CloudinaryStorage {
  private cloudName: string;
  private uploadPreset: string;

  constructor() {
    this.cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || '';
    this.uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || '';
  }

  async upload(file: File, folder?: string): Promise<{ data: { path: string; publicUrl: string } | null; error: any }> {
    try {
      if (!this.cloudName || !this.uploadPreset) {
        // Fallback: create a local URL for development
        const url = URL.createObjectURL(file);
        return {
          data: {
            path: `local/${file.name}`,
            publicUrl: url
          },
          error: null
        };
      }

      const formData = new FormData();
      formData.append('file', file);
      formData.append('upload_preset', this.uploadPreset);
      
      if (folder) {
        formData.append('folder', folder);
      }

      const response = await fetch(
        `https://api.cloudinary.com/v1_1/${this.cloudName}/image/upload`,
        {
          method: 'POST',
          body: formData,
        }
      );

      if (!response.ok) {
        throw new Error(`Upload failed: ${response.statusText}`);
      }

      const result: CloudinaryResponse = await response.json();

      return {
        data: {
          path: result.public_id,
          publicUrl: result.secure_url
        },
        error: null
      };
    } catch (error) {
      console.error('Upload error:', error);
      return {
        data: null,
        error
      };
    }
  }

  getPublicUrl(path: string): { data: { publicUrl: string } } {
    if (path.startsWith('http')) {
      return { data: { publicUrl: path } };
    }
    
    if (!this.cloudName) {
      return { data: { publicUrl: `https://via.placeholder.com/400x300?text=${encodeURIComponent(path)}` } };
    }

    return {
      data: {
        publicUrl: `https://res.cloudinary.com/${this.cloudName}/image/upload/${path}`
      }
    };
  }
}

// Alternative: Simple Base64 storage in database (not recommended for production)
export class Base64Storage {
  async upload(file: File): Promise<{ data: { path: string; publicUrl: string } | null; error: any }> {
    try {
      // Check file size (limit to 1MB for base64)
      if (file.size > 1024 * 1024) {
        throw new Error('File too large for base64 storage (max 1MB)');
      }

      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => {
          const base64 = reader.result as string;
          resolve({
            data: {
              path: `base64:${file.name}`,
              publicUrl: base64
            },
            error: null
          });
        };
        reader.onerror = () => {
          resolve({
            data: null,
            error: new Error('Failed to read file')
          });
        };
        reader.readAsDataURL(file);
      });
    } catch (error) {
      return {
        data: null,
        error
      };
    }
  }

  getPublicUrl(path: string): { data: { publicUrl: string } } {
    return { data: { publicUrl: path } };
  }
}

// Export the storage instance
export const storage = {
  from: (bucket: string) => new CloudinaryStorage()
};