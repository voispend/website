/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    output: 'export',
    trailingSlash: true,
    images: {
      unoptimized: true
    },
    async redirects() {
      return [
        { source: "/dashboard", destination: "https://app.voispend.com/dashboard", permanent: false },
        { source: "/login", destination: "https://app.voispend.com/login", permanent: false }
      ];
    }
  };
  export default nextConfig;
  