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
        faq: 'faq.html',
        industries: 'industries.html',
        quality: 'quality.html',
        blog: 'blog.html',
        notFound: '404.html',
      },
      output: {
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined
          if (id.includes('react') || id.includes('scheduler')) return 'vendor-react'
          if (id.includes('gsap') || id.includes('lenis')) return 'vendor-motion'
          if (id.includes('lucide-react') || id.includes('@phosphor-icons')) return 'vendor-icons'
          return 'vendor'
        },
      },
    },
  },
})
