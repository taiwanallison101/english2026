import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // 💡 這裡設定為 './'，可以確保打包後的相對路徑在 GitHub Pages 上運作正常，不需要寫死 Repository 名稱
  base: './', 
})