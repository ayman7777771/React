import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // يسمح لأي host
    port: 5173, // البورت اللي شغال عليه Vite
    allowedHosts: [
      "alimentally-nonethical-lorie.ngrok-free.dev" // الرابط ديال ngrok
    ]
  }
});