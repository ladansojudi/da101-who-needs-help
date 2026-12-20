/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

// The build is one HTML file, so dist/index.html also opens offline with a double click.
export default defineConfig({
  base: './',
  plugins: [react(), viteSingleFile()],
  test: { include: ['tests/unit/**/*.test.ts'] },
});
