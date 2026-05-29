import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
})
npm create vite@latest quiz-app -- --template react
cd quiz-app
npm install
# Ersätt src/App.jsx med koden ovan
npm run dev
