import { Link } from 'wouter';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { PhotoGallery } from '@/components/PhotoGallery';
import { AboutSection } from '@/components/AboutSection';
import { Button } from '@/components/ui/button';
import { Photo } from '@shared/schema';
import { apiRequest } from '@/lib/queryClient';

export default function ArchitecturePage() {
  const { data: photos = [], isLoading } = useQuery<Photo[]>({
    queryKey: ['/api/photos', 'Architecture'],
    queryFn: () => apiRequest('/api/photos/Architecture'),
  });

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-8"
        >
          <Link href="/">
            <Button
              variant="outline"
              size="sm"
              className="border-primary/20 text-primary hover:bg-primary/10"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Gallery
            </Button>
          </Link>
          <div>
            <h1 className="text-4xl font-bold text-primary">Architecture</h1>
            <p className="text-muted-foreground mt-2">
              Exploring structural design, buildings, and architectural details
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {isLoading ? (
            <div className="flex justify-center py-16">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          ) : (
            <PhotoGallery photos={photos} />
          )}
        </motion.div>
        <AboutSection />
      </div>
    </div>
  );
}