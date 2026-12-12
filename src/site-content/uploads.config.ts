import { mkdirSync } from 'fs';
import { join } from 'path';

export const IMAGES_UPLOADS_DIR = join(process.cwd(), 'uploads', 'images');

export function ensureImagesUploadsDir() {
  mkdirSync(IMAGES_UPLOADS_DIR, { recursive: true });
}
