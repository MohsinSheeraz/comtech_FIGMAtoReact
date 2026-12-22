import type { NextConfig } from "next";

// NOINDEX=1 marks a staging build for cPanel: self-contained server bundle,
// no sharp-based image optimisation, and search engines kept out.
const isStaging = process.env.NOINDEX === "1";

const nextConfig: NextConfig = {
    trailingSlash: false,
    // dev only: lets a phone on the same Wi-Fi (http://192.168.x.x:3000) load the dev JS, otherwise buttons like the menu do nothing
    allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "172.*.*.*"],
    ...(isStaging ? { output: "standalone" as const } : {}),
    images: {
        ...(isStaging ? { unoptimized: true } : {}),
        // cover images uploaded from the admin are served from Vercel Blob
        remotePatterns: [{ protocol: "https", hostname: "*.public.blob.vercel-storage.com" }],
    },
    async redirects() {
        return [
            { source: "/about", destination: "/about-us", permanent: true },
            { source: "/industries/banking", destination: "/industries/banking-and-finance", permanent: true },
            { source: "/event", destination: "/events", permanent: true },
            { source: "/event/:path*", destination: "/events/:path*", permanent: true },
            { source: "/partners/dlink", destination: "/partners/d-link", permanent: true },
            { source: "/partners/polycom", destination: "/partners/hp-poly", permanent: true },
            { source: "/industries/government", destination: "/industries/government-public-sector", permanent: true },
            { source: "/industries/telecomunication", destination: "/industries/telecommunication", statusCode: 301 },
            { source: "/industries/telecom", destination: "/industries/telecommunication", statusCode: 301 },
            { source: "/unified-communications", destination: "/services/unified-communications", statusCode: 301 },
            { source: "/resources/unified-communications", destination: "/services/unified-communications", statusCode: 301 },
            { source: "/services/cybersecurity", destination: "/services/cyber-security", permanent: true },
            { source: "/services/network-it-infrastructure", destination: "/services/networking-it-infrastructure", permanent: true },
            { source: "/services/data-center-cloud", destination: "/services/data-center", permanent: true },
            { source: "/services/it-managed-services", destination: "/services/managed-it-services", permanent: true },
            { source: "/services/custom-software", destination: "/services", permanent: true },
            { source: "/services/custom-software-development", destination: "/services", permanent: true },
            { source: "/services/resourcing", destination: "/services/managed-it-services", permanent: true },
            { source: "/services/managed-it", destination: "/services/managed-it-services", permanent: true },
            { source: "/services/it-services", destination: "/services/managed-it-services", permanent: true },
            { source: "/services/it-resourcing", destination: "/services/managed-it-services", permanent: true },
            { source: "/services/it-asset-lifecycle", destination: "/services/managed-it-services", permanent: true },
            { source: "/services/desktop-support", destination: "/services/managed-it-services", permanent: true },
            { source: "/case-studies", destination: "/case-study", permanent: true },
            { source: "/case-studies/:path*", destination: "/case-study/:path*", permanent: true },
            { source: "/index", destination: "/", permanent: true },
            { source: "/favicon.ico", destination: "/icon", permanent: true },
        ];
    },
    async headers() {
        return [
            {
                source: "/(.*)",
                headers: [
                    { key: "X-Content-Type-Options", value: "nosniff" },
                    { key: "X-Frame-Options", value: "SAMEORIGIN" },
                    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
                    { key: "X-Robots-Tag", value: "noindex, nofollow" },
                ],
            },
            {
                // pages: browsers re-check with the server every time (a cheap 304 when nothing changed).
                // Next's default (stale-while-revalidate for a year) shows returning visitors the previous
                // version of a page first, and after a deploy that old page points at JS files that are gone.
                source: "/((?!_next/|images/).*)",
                headers: [{ key: "Cache-Control", value: "public, max-age=0, must-revalidate" }],
            },
            {
                // site images: let browsers keep them for a week instead of re-checking on every visit
                // (if you replace a file under the same name, visitors may see the old one for up to a week)
                source: "/images/:path*",
                headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }],
            },
        ];
    },
};

export default nextConfig;