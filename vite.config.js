import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        home: 'index.html',
        products: 'products.html',
        services: 'services.html',
        privacy: 'privacy.html',
        about: 'about.html',
        contact: 'contact.html',
      },
    },
  },
})
