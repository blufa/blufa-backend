import { mkdirSync } from 'fs';
import { join } from 'path';

export const UPLOADS_DIR = join(process.cwd(), 'uploads', 'cv');

export function ensureUploadsDir() {
  mkdirSync(UPLOADS_DIR, { recursive: true });
}
