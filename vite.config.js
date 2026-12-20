import basicSsl from "@vitejs/plugin-basic-ssl";
import { defineConfig } from "vite";

export default defineConfig({
    assetsInclude: ["**/*.gltf"],
    base: "/ARIndoorNav",
    publicDir: "static/",
    server: {
        host: true,
    },
    plugins: [basicSsl()],
});
