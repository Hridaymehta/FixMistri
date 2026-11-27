import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { handleApiRequest } from './server/aiRouter.js'

function cometApiProxyPlugin(env) {
  const attachMiddleware = (middlewares) => {
    middlewares.use((req, res, next) => {
      handleApiRequest(req, res, env)
        .then((handled) => {
          if (!handled) next()
        })
        .catch(next)
    })
  }

  return {
    name: 'fixmistri-cometapi-proxy',
    configureServer(server) {
      attachMiddleware(server.middlewares)
    },
    configurePreviewServer(server) {
      attachMiddleware(server.middlewares)
    },
  }
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react(), cometApiProxyPlugin(env)],
  }
})
