import type { NextConfig } from "next";
import path from 'path';

const nextConfig: NextConfig = {
  output: "export",
  sassOptions: {
    includePaths: [path.join(__dirname, 'src/style')],
  },
  webpack: (config) => {
    config.infrastructureLogging = { level: 'error' };
    return config;
  },
};

export default nextConfig;
