import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  // Vite preview serves only the built portfolio. The Cloud portal adds owner authentication.
  preview: { allowedHosts: ['.preview.chatgpt.site'] },
})
