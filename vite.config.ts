import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // allows external hosts
    strictPort: false,
    hmr: {
      protocol: "wss", // use WebSocket secure
      host: "0.0.0.0",
      clientPort: 443, // CSB runs on HTTPS
    },
    allowedHosts: [
      "5pxjy6-5173.csb.app", // add your CodeSandbox host here
      "localhost",
    ],
  },
});
