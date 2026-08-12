// vite.config.js
import { defineConfig } from 'vite'

export default defineConfig({
  server: {
    host: true, // слушает все интерфейсы, не только localhost
    port: 5173,
    allowedHosts: [
      'localhost',
      '127.0.0.1',
      'immaterially-semiexclusive-pamela.ngrok-free.dev' // твой текущий ngrok хост
    ]
  }
})
