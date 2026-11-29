import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The public home is a static document. Deep links to the existing React
// application use its own shell, as they do in production Nginx.
function serveAppRoutes(server) {
  server.middlewares.use((request, _response, next) => {
    if (/^\/(blog|assistant|studio)(?:[/?]|$)/.test(request.url || '')) {
      request.url = '/app.html'
    }
    next()
  })
}

export default defineConfig({
  plugins: [
    react(),
    { name: 'app-routes', configureServer: serveAppRoutes, configurePreviewServer: serveAppRoutes },
  ],
  build: { rollupOptions: { input: { home: 'index.html', app: 'app.html' } } },
  server: {
    port: 3000,
    proxy: { '/api': { target: 'http://localhost:8080', changeOrigin: true } },
  },
})
