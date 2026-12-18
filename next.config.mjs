/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // OG image routes read post content, author headshots and theme
    // colours from disk; make sure they ship with the server function.
    outputFileTracingIncludes: {
      "/blog/**": ["./content/**", "./app/globals.css", "./public/team/**"],
    },
  },
  async redirects() {
    return [
      {
        source: "/new-home",
        destination: "/",
        permanent: true,
      },
      {
        source: "/new-home/:path*",
        destination: "/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
