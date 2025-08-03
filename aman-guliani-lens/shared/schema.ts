import { pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';
import { createInsertSchema } from 'drizzle-zod';
import { z } from 'zod';

// Photo table for storing uploaded photos
export const photos = pgTable('photos', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  description: text('description'),
  category: text('category').notNull(), // 'Landscapes', 'Architecture', 'Portraits', 'Street', 'Abstract'
  imageUrl: text('image_url').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// Insert schema for photos
export const insertPhotoSchema = createInsertSchema(photos).omit({
  id: true,
  createdAt: true,
});

// Types
export type Photo = typeof photos.$inferSelect;
export type InsertPhoto = z.infer<typeof insertPhotoSchema>;

// Gallery categories constant
export const GALLERY_CATEGORIES = [
  'Landscapes',
  'Architecture', 
  'Portraits',
  'Street',
  'Abstract'
] as const;

export type GalleryCategory = typeof GALLERY_CATEGORIES[number];