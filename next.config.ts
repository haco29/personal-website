import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // A deck's home button goes to its own folder, which has no page on the site.
      { source: "/lessons/decks", destination: "/lessons", permanent: false },
    ];
  },
};

export default nextConfig;
