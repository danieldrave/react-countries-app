import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    environment: `happy-dom`,
  },
  server: {
    // TODO Generate local certificates
    https: {
      key: fs.readFileSync(path.resolve('./../react-app', 'certificates/localhost-key.pem')),
      cert: fs.readFileSync(path.resolve('./../react-app', 'certificates/localhost.pem')),
    }
  }
})
