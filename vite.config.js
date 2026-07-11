import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // base: './' 让构建产物使用相对路径，自动适配 GitHub Pages 子路径
  // 例如 https://<用户名>.github.io/huang-shipeng-portfolio/
  // 若你绑定了自定义域名，改为 base: '/'
  base: './',
  plugins: [react()],
  server: {
    port: 5173,
    open: true
  }
})
