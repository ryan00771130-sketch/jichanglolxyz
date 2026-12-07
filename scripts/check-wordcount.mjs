import fs from 'node:fs';
import path from 'node:path';

// Helper to verify character count
export function countChars(text: string): number {
  return text.replace(/\s+/g, '').length;
}
