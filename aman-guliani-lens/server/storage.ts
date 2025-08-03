import { Photo, InsertPhoto, GalleryCategory } from '@shared/schema';

export interface IStorage {
  // Photo operations
  getPhotosByCategory(category: GalleryCategory): Promise<Photo[]>;
  getAllPhotos(): Promise<Photo[]>;
  getPhotoById(id: number): Promise<Photo | null>;
  createPhoto(photo: InsertPhoto): Promise<Photo>;
  updatePhoto(id: number, photo: Partial<InsertPhoto>): Promise<Photo | null>;
  deletePhoto(id: number): Promise<boolean>;
}

// In-memory storage implementation
class MemStorage implements IStorage {
  private photos: Photo[] = [];
  private nextId = 1;

  async getPhotosByCategory(category: GalleryCategory): Promise<Photo[]> {
    return this.photos.filter(photo => photo.category === category);
  }

  async getAllPhotos(): Promise<Photo[]> {
    return [...this.photos];
  }

  async getPhotoById(id: number): Promise<Photo | null> {
    return this.photos.find(photo => photo.id === id) || null;
  }

  async createPhoto(photo: InsertPhoto): Promise<Photo> {
    const newPhoto: Photo = {
      id: this.nextId++,
      ...photo,
      description: photo.description ?? null,
      createdAt: new Date(),
    };
    this.photos.push(newPhoto);
    return newPhoto;
  }

  async updatePhoto(id: number, photoUpdate: Partial<InsertPhoto>): Promise<Photo | null> {
    const index = this.photos.findIndex(photo => photo.id === id);
    if (index === -1) return null;

    this.photos[index] = { ...this.photos[index], ...photoUpdate };
    return this.photos[index];
  }

  async deletePhoto(id: number): Promise<boolean> {
    const index = this.photos.findIndex(photo => photo.id === id);
    if (index === -1) return false;

    this.photos.splice(index, 1);
    return true;
  }
}

export const storage = new MemStorage();