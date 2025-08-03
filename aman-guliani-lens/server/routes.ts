import { Router, type Express } from 'express';
import { z } from 'zod';
import { insertPhotoSchema, GALLERY_CATEGORIES } from '@shared/schema';
import { storage } from './storage';
import { createServer } from 'http';

const router = Router();

// Get all photos
router.get('/api/photos', async (req, res) => {
  try {
    const photos = await storage.getAllPhotos();
    res.json(photos);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch photos' });
  }
});

// Get photos by category
router.get('/api/photos/:category', async (req, res) => {
  try {
    const { category } = req.params;
    
    if (!GALLERY_CATEGORIES.includes(category as any)) {
      return res.status(400).json({ error: 'Invalid category' });
    }
    
    const photos = await storage.getPhotosByCategory(category as any);
    res.json(photos);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch photos' });
  }
});

// Create a new photo
router.post('/api/photos', async (req, res) => {
  try {
    const validatedData = insertPhotoSchema.parse(req.body);
    const photo = await storage.createPhoto(validatedData);
    res.status(201).json(photo);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Invalid photo data', details: error.errors });
    }
    res.status(500).json({ error: 'Failed to create photo' });
  }
});

// Update a photo
router.patch('/api/photos/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid photo ID' });
    }

    const updateData = insertPhotoSchema.partial().parse(req.body);
    const photo = await storage.updatePhoto(id, updateData);
    
    if (!photo) {
      return res.status(404).json({ error: 'Photo not found' });
    }
    
    res.json(photo);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Invalid photo data', details: error.errors });
    }
    res.status(500).json({ error: 'Failed to update photo' });
  }
});

// Delete a photo
router.delete('/api/photos/:id', async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
      return res.status(400).json({ error: 'Invalid photo ID' });
    }

    const deleted = await storage.deletePhoto(id);
    
    if (!deleted) {
      return res.status(404).json({ error: 'Photo not found' });
    }
    
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete photo' });
  }
});

export function registerRoutes(app: Express) {
  app.use(router);
  
  return createServer(app);
}