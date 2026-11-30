/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: {
    loader: "custom",
    loaderFile: "./lib/portfolio-image-loader.ts",
    deviceSizes: [640, 1120],
    imageSizes: [320],
  },
};

module.exports = nextConfig;
