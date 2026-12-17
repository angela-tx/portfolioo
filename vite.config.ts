import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Link preview crawlers read the initial HTML before React runs.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
process.env.VITE_SITE_ORIGIN ??= host ? `https://${host}` : ''

export default defineConfig({
  plugins: [react()],
})
