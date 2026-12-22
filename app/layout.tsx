import type { Metadata, Viewport } from "next";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/700.css";
import "@fontsource/dm-sans/500-italic.css";
import "./globals.css";
import "./viewport-scale.css";
import "./page-transition.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { HideInAdmin } from "@/components/HideInAdmin";
import { SmoothScroll } from "@/components/SmoothScroll";
import { AnimGate } from "@/components/AnimGate";
import { ChunkReload } from "@/components/ChunkReload";
import { ScrollScaleReveal } from "@/components/ScrollScaleReveal";
import { SectionReveal } from "@/components/SectionReveal";
import { LightAdapter } from "@/components/LightAdapter";
import { PageTransition } from "@/components/PageTransition";
import { getPostsPage } from "@/lib/posts";
import { DEFAULT_OG_IMAGE_URL } from "@/lib/og-image";

export const metadata: Metadata = {
  metadataBase: new URL("https://comtech.net.pk"),
  title: "Comtech Associates | IT Solutions Provider in Pakistan",
  description:
    "Comtech Associates delivers Cisco networking, cybersecurity, data center, and managed IT services across Pakistan, with 1000+ projects delivered.",
  openGraph: {
    type: "website",
    title: "Comtech Associates | IT Solutions Provider in Pakistan",
    description:
      "Comtech Associates delivers Cisco networking, cybersecurity, data center, and managed IT services across Pakistan, with 1000+ projects delivered.",
    url: "/",
    images: [
      {
        url: DEFAULT_OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: "Comtech Associates IT solutions across Pakistan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Comtech Associates | IT Solutions Provider in Pakistan",
    description:
      "Comtech Associates delivers Cisco networking, cybersecurity, data center, and managed IT services across Pakistan, with 1000+ projects delivered.",
    images: [DEFAULT_OG_IMAGE_URL],
  },
  robots: { index: false, follow: false },
};

// Pages are pre-rendered, then refreshed in the background at most every 5 minutes, so
// SEO edits from /admin/seo come back after a redeploy even if the build had no database.
// (Saving in the admin also refreshes the page immediately.)
export const revalidate = 300;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#040404",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { items } = await getPostsPage(1);
  const menuPosts = items.slice(0, 3).map((p) => ({
    slug: p.slug,
    title: p.title,
    image: p.thumbnailImage || p.image,
  }));

  return (
    <html lang="en" data-pt-theme="dark" suppressHydrationWarning>
      <body>
        {/* apply the saved light/dark choice before the first paint (components/ThemeToggle.tsx) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("theme")==="light"&&!location.pathname.startsWith("/admin"))document.documentElement.dataset.theme="light"}catch(e){}`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Comtech Associates",
              url: "https://comtech.net.pk",
              description:
                "Comtech Associates delivers enterprise IT solutions across Pakistan and has completed 1000+ projects.",
              telephone: "+92 21 3440 4440",
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+92 21 3440 4440",
                contactType: "customer service",
              },
            }),
          }}
        />
        <SmoothScroll />{" "}
        <AnimGate />
        <ChunkReload />
        <ScrollScaleReveal />
        <SectionReveal />
        <LightAdapter />
        <PageTransition />{" "}
        {/* .site-chrome lets a standalone landing page (e.g. GITEX) hide the site header/footer */}
        <div className="site-chrome contents">
          <HideInAdmin>
            <Header posts={menuPosts} />
          </HideInAdmin>
        </div>
        {children}
        <div className="site-chrome contents">
          <HideInAdmin>
            <Footer />
          </HideInAdmin>
        </div>
        <HideInAdmin>
          <WhatsAppButton />
        </HideInAdmin>
      </body>
    </html>
  );
}
