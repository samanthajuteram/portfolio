import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative paths, so the build works at a domain root or in a subfolder.
export default defineConfig({ base: './', plugins: [react()] })
