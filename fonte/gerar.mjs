// Gera os dois sites prontos na pasta de cima (a que o GitHub Pages publica):
// o principal na raiz e o de noivas em /noivas.
import { cpSync, readFileSync, rmSync, writeFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { build } from "vite";

async function gerar(raiz, destino) {
  const dist = resolve(raiz, "dist"), srv = resolve(raiz, "dist-servidor");
  await build({ root: raiz, configFile: resolve("vite.config.ts"), build: { outDir: dist, emptyOutDir: true } });
  await build({ root: raiz, configFile: resolve("vite.config.ts"), build: { ssr: "src/servidor.tsx", outDir: srv, emptyOutDir: true, copyPublicDir: false } });
  const nome = readdirSync(srv).find((f) => /^servidor\.m?js$/.test(f));
  const { html } = await import(resolve(srv, nome));
  const pagina = html().replaceAll('"/assets/', '"./assets/').replaceAll('"assets/', '"./assets/');
  const modelo = readFileSync(resolve(dist, "index.html"), "utf8");
  writeFileSync(resolve(dist, "index.html"), modelo.replace("<!--pagina-->", () => pagina));
  rmSync(resolve(destino, "assets"), { recursive: true, force: true });
  cpSync(dist, destino, { recursive: true });
  rmSync(dist, { recursive: true });
  rmSync(srv, { recursive: true });
}

await gerar(resolve("."), resolve(".."));
await gerar(resolve("noivas"), resolve("../noivas"));
console.log("Sites gerados.");
