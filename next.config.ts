import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
        pathname: "/**",
      },
      // අනාගතයේදී වෙන sites වලින් (උදා: placehold.co) images ගන්නවා නම් ඒවත් මේ විදිහටම මෙතනට add කරන්න පුළුවන්.
    ],
  },
};

export default nextConfig;