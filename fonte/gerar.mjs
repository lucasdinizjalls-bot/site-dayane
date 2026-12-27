// Gera o site pronto na pasta de cima (a que o GitHub Pages publica).
import { cpSync, readFileSync, rmSync, writeFileSync, readdirSync } from "node:fs";
import { build } from "vite";

await build({ build: { outDir: "dist", emptyOutDir: true } });
await build({ build: { ssr: "src/servidor.tsx", outDir: "dist-servidor", emptyOutDir: true, copyPublicDir: false } });
const nome = readdirSync("dist-servidor").find((f) => /^servidor\.m?js$/.test(f));
const { html } = await import(`./dist-servidor/${nome}`);
const pagina = html().replaceAll('"/assets/', '"./assets/').replaceAll('"assets/', '"./assets/');
const modelo = readFileSync("dist/index.html", "utf8");
writeFileSync("dist/index.html", modelo.replace("<!--pagina-->", () => pagina));
rmSync("../assets", { recursive: true, force: true });
cpSync("dist", "..", { recursive: true });
rmSync("dist", { recursive: true });
rmSync("dist-servidor", { recursive: true });
console.log("Site gerado.");
