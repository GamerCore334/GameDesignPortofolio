import { defineConfig } from 'vite'

const cloudPreviewHost = process.env.PORTFOLIO_PREVIEW_HOST

export default defineConfig({
  base: './',
  preview: {
    allowedHosts: cloudPreviewHost ? [cloudPreviewHost] : [],
  },
})
