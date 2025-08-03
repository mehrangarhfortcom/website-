import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Upload, X } from 'lucide-react';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { insertPhotoSchema, GalleryCategory } from '@shared/schema';

const photoFormSchema = insertPhotoSchema.extend({
  imageUrl: z.string().url('Please enter a valid image URL'),
});

type PhotoFormData = z.infer<typeof photoFormSchema>;

interface PhotoUploadFormProps {
  category: GalleryCategory;
  onSubmit: (data: PhotoFormData) => Promise<void>;
  isLoading?: boolean;
}

export const PhotoUploadForm = ({ category, onSubmit, isLoading }: PhotoUploadFormProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const form = useForm<PhotoFormData>({
    resolver: zodResolver(photoFormSchema),
    defaultValues: {
      title: '',
      description: '',
      category,
      imageUrl: '',
    },
  });

  const handleSubmit = async (data: PhotoFormData) => {
    try {
      await onSubmit(data);
      form.reset();
      setIsOpen(false);
    } catch (error) {
      console.error('Failed to upload photo:', error);
    }
  };

  return (
    <div className="relative">
      <Button
        onClick={() => setIsOpen(true)}
        className="bg-primary/20 hover:bg-primary/30 text-primary border border-primary/50 transition-all duration-300"
      >
        <Upload className="w-4 h-4 mr-2" />
        Upload Photo
      </Button>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={(e) => e.target === e.currentTarget && setIsOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-background border border-primary/20 rounded-lg p-6 w-full max-w-md relative"
          >
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-muted-foreground hover:text-primary transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <h2 className="text-xl font-bold text-primary mb-6">
              Add Photo to {category}
            </h2>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-primary">Title</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Enter photo title"
                          className="bg-background/50 border-primary/20 focus:border-primary"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="imageUrl"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-primary">Image URL</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="https://example.com/image.jpg"
                          className="bg-background/50 border-primary/20 focus:border-primary"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-primary">Description (Optional)</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Enter photo description"
                          className="bg-background/50 border-primary/20 focus:border-primary resize-none"
                          rows={3}
                          {...field}
                          value={field.value || ''}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="flex gap-3 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setIsOpen(false)}
                    className="flex-1 border-primary/20 text-muted-foreground hover:text-primary"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="flex-1 bg-primary hover:bg-primary/90 text-black"
                  >
                    {isLoading ? 'Uploading...' : 'Upload Photo'}
                  </Button>
                </div>
              </form>
            </Form>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};