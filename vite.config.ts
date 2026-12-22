import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import fs from "fs";
import path from "path";

// En la compu, /api y /subidas corren con los mismos archivos que usa Vercel.
function funciones(): Plugin {
  return {
    name: "funciones-locales",
    configureServer(server) {
      const env = path.resolve(import.meta.dirname, ".env.local");
      if (fs.existsSync(env)) process.loadEnvFile(env);
      server.middlewares.use(async (q, s, seguir) => {
        const u = new URL(q.url ?? "/", `http://${q.headers.host}`);
        const foto = /^\/subidas\/([^/]+)$/.exec(u.pathname);
        const api = foto ? "foto" : /^\/api\/(\w+)$/.exec(u.pathname)?.[1];
        const archivo = path.resolve(import.meta.dirname, "api", `${api}.js`);
        if (!api || !fs.existsSync(archivo)) return seguir();
        try {
          if (foto) u.searchParams.set("n", foto[1]);
          const partes: Buffer[] = [];
          for await (const p of q) partes.push(p as Buffer);
          const fn = (await server.ssrLoadModule(archivo))[q.method ?? "GET"];
          if (!fn) { s.writeHead(405).end(); return; }
          const r: Response = await fn(new Request(u, { method: q.method, headers: q.headers as Record<string, string>, body: q.method === "GET" || q.method === "HEAD" ? undefined : Buffer.concat(partes) }));
          s.writeHead(r.status, Object.fromEntries(r.headers));
          s.end(Buffer.from(await r.arrayBuffer()));
        } catch (e) { console.error(e); s.writeHead(500).end(); }
      });
    },
  };
}

// Configuración limpia y autónoma. El sitio es una SPA de Vite + React.
// Sin dependencias de Replit ni variables de entorno obligatorias:
// Vercel (o cualquier host) puede correr `vite build` sin configuración extra.
export default defineConfig({
  plugins: [react(), funciones()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "src"),
    },
    dedupe: ["react", "react-dom"],
  },
  server: { watch: { ignored: ["**/.datos/**"] } },
});
