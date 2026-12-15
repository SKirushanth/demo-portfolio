import { defineConfig, loadEnv, type PreviewServer, type ViteDevServer } from 'vite'
import react from '@vitejs/plugin-react'
import { sendContact } from './api/send'

function installContact(server: ViteDevServer | PreviewServer) {
  const { mode, envDir } = server.config
  const env = loadEnv(mode, envDir, 'RESEND_')
  server.middlewares.use('/api/send', (req, res, next) => {
    if (req.url?.split('?')[0] !== '/') return next()
    sendContact(req, res, env).catch(next)
  })
}

export default defineConfig({
  plugins: [react(), {
    name: 'portfolio-contact',
    configureServer: installContact,
    configurePreviewServer: installContact,
  }],
})
