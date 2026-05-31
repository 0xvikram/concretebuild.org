import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    // Explicitly define the monorepo root folder as the Turbopack workspace boundaries
    root: path.resolve(__dirname, "../../"),
  },
};

export default nextConfig;
