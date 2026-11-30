import type { ImageLoaderProps } from "next/image";

export default function portfolioImageLoader({ src, width }: ImageLoaderProps) {
  return width === 1120 ? src : src.replace(/\.webp$/, `-${width}.webp`);
}
