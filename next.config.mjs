// Demos estáticos em public/demos/<nome>, gerados por demos-src/publicar.mjs.
const demos = ["appono", "gestao-pdv", "portal-macedo", "segundo-cerebro"];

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
    // O banco é pedido com ?v=<versão> e os chunks têm hash no nome: podem ficar em cache para sempre.
    const permanente = [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }];
    const doDemo = [
      { key: "Content-Security-Policy", value: politicaDosDemos },
      { key: "X-Robots-Tag", value: "noindex" },
    ];
    return [
      { source: "/demos/_banco/:arquivo*", headers: permanente },
      ...demos.flatMap((nome) => [
        { source: `/demos/${nome}`, headers: doDemo },
        { source: `/demos/${nome}/:caminho*`, headers: doDemo },
        { source: `/demos/${nome}/_next/static/:arquivo*`, headers: permanente },
      ]),
    ];
  },
};

export default nextConfig;
