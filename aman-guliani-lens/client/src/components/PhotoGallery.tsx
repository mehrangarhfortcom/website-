import { motion } from 'framer-motion';
import { Photo } from '@shared/schema';

interface PhotoGalleryProps {
  photos: Photo[];
  onDelete?: (id: number) => Promise<void>;
  isDeleting?: boolean;
}

export const PhotoGallery = ({ photos }: PhotoGalleryProps) => {
  if (photos.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-muted-foreground text-lg">
          No photos uploaded yet. Start by adding your first photo!
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {photos.map((photo, index) => (
        <motion.div
          key={photo.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className="group relative bg-background/20 border border-primary/20 rounded-lg overflow-hidden hover:border-primary/40 transition-all duration-300"
        >
          <div className="relative aspect-[4/3] overflow-hidden">
            <img
              src={photo.imageUrl}
              alt={photo.title}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            

          </div>
          
          <div className="p-4">
            <h3 className="text-lg font-semibold text-primary mb-2 truncate">
              {photo.title}
            </h3>
            {photo.description && (
              <p className="text-muted-foreground text-sm line-clamp-2">
                {photo.description}
              </p>
            )}
            <p className="text-xs text-muted-foreground/60 mt-2">
              {new Date(photo.createdAt).toLocaleDateString()}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
};