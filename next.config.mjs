// Demos estáticos em public/demos/<nome>, gerados por demos-src/construir.mjs.
const demos = ["pdvtec", "portal-macedo", "segundo-cerebro"];

// Garante no navegador que um demo não fala com nenhum servidor externo.
const politicaDosDemos = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self' data: blob:",
  "worker-src 'self' blob:",
  // YouTube só carrega se o visitante cadastrar um vídeo próprio no demo.
  "frame-src 'self' blob: https://www.youtube.com",
  "form-action 'self'",
  "base-uri 'self'",
  "frame-ancestors 'self'",
].join("; ");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return demos.flatMap((nome) => [
      { source: `/demos/${nome}`, destination: `/demos/${nome}/index.html` },
      { source: `/demos/${nome}/:caminho*`, destination: `/demos/${nome}/:caminho*.html` },
    ]);
  },
  async headers() {
    return demos.flatMap((nome) =>
      [`/demos/${nome}`, `/demos/${nome}/:caminho*`].map((source) => ({
        source,
        headers: [
          { key: "Content-Security-Policy", value: politicaDosDemos },
          { key: "X-Robots-Tag", value: "noindex" },
        ],
      })),
    );
  },
};

export default nextConfig;
