import { defineConfig } from 'astro/config'
import react from '@astrojs/react'

export default defineConfig({
  output: 'static',
  base: process.env.BASE_PATH || '/',
  server: { port: 4321 },
  vite: { resolve: { noExternal: ['@himsisfo/ui'] } },
  integrations: [react()],
})
