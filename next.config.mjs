/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  reactStrictMode: true,
  images: {
    // Direct image links: kisi bhi https website ki image chalegi.
    // (public folder ki images ke liye koi setting nahi chahiye.)
    // Agar sirf kuch hi sites allow karni ho to "**" hata kar unke hostname likho.
    remotePatterns: [
      { protocol: "https", hostname: "**" },
      { protocol: "http", hostname: "localhost" },
    ],
  },
};

export default nextConfig;
