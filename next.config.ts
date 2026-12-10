import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  images: { formats: ["image/webp"] },
  async redirects() {
    return [
      // Google review link for QR codes and messages. Temporary so the target can change later.
      { source: "/review", destination: "https://g.page/r/CVm-KGYnpf7gEBM/review", permanent: false },
    ];
  },
};

export default config;
