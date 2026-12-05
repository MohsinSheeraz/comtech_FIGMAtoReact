import type { Metadata } from "next";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "@/components/gitex/gitex.css";
import { pageMetadata } from "@/lib/page-seo";
import { GitexHeader } from "@/components/gitex/GitexHeader";
import { GitexFooter } from "@/components/gitex/GitexFooter";
import {
  GitexAbout,
  GitexAwardsAndLeaders,
  GitexBooking,
  GitexCompany,
  GitexExpect,
  GitexHero,
  GitexValue,
} from "@/components/gitex/GitexSections";

/* GITEX Global 2026 landing page. Built from the client's Figma file
   ("Comtech Associates at GITEX Global"); it has its own header, footer and theme,
   and hides the site-wide ones (see components/gitex/gitex.css). Copy lives in lib/gitexData.ts. */

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/events/gitex-global-2026", {
    alternates: { canonical: "https://comtech.net.pk/events/gitex-global-2026" },
  });
}

export default function GitexGlobal2026() {
  return (
    <div className="gx">
      <GitexHeader />
      <main>
        <GitexHero />
        <GitexAbout />
        <GitexCompany />
        <GitexExpect />
        <GitexValue />
        <GitexAwardsAndLeaders />
        <GitexBooking />
      </main>
      <GitexFooter />
    </div>
  );
}
