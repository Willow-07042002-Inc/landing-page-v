import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import type { Plugin } from "vite";

// /film is a standalone page (public/film/index.html), not a React route. vercel.json
// rewrites /film to it in production; this does the same on the local dev server.
const filmPage = (): Plugin => ({
  name: "film-page",
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      if (req.url && /^\/film\/?(\?.*)?$/.test(req.url)) req.url = "/film/index.html";
      next();
    });
  },
});

// Honors an assigned PORT (e.g. from a dev harness) so parallel servers can coexist
const PORT = Number(process.env.PORT) || 5173;

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    host: "127.0.0.1",
    port: PORT,
    hmr: {
      clientPort: PORT,
    },
    watch: {
      usePolling: false,
    },
  },
  plugins: [
    react(),
    filmPage(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
