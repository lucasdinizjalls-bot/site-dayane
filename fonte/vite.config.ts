import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// base "./": o site funciona em qualquer endereço (domínio próprio ou github.io/nome).
export default defineConfig({ base: "./", plugins: [react()], build: { assetsInlineLimit: 0 } });
