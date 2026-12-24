import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-seo";
import { Block, CaseStudyDetail } from "@/components/CaseStudyDetail";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/case-study/nts", {
    alternates: {
      canonical: "https://comtech.net.pk/case-study/nts",
    },
  });
}

export default function NtsCaseStudy() {
  return (
    <CaseStudyDetail
      tags={["ENTERPRISE", "FORTINET SECURE ACCESS", "SWITCHING AND WI-FI"]}
      client="NTS"
      title="One Fortinet Environment, Extended Across Every Floor"
      summary="Comtech Associates extended NTS’s FortiGate into a unified Fortinet network, adding centrally managed switching, Wi-Fi and a migrated IP phone system across a multi-floor building."
      focusAreas={["Fortinet FortiSwitch and FortiAP", "FortiLink", "Wireless and Voice", "Enterprise"]}
      ctaLabel="Plan My Secure Access Network"
    >
      <Block title="The Challenge">
        <p>
          NTS had a FortiGate firewall in place and needed new switching and wireless infrastructure that would work with it, managed from one place, while its existing Alcatel IP phone system kept running.
        </p>
      </Block>

      <Block title="Our Approach">
        <p>
          Comtech Associates integrated six FortiSwitch FS-124G-FPoE switches (five live, one retained by the customer as a backup) with the existing FortiGate through FortiLink, so the switches are discovered, authorized and managed centrally. Fifteen FortiAP FAP-231K access points are powered over PoE and managed through the same environment. The Alcatel IP phones moved to a dedicated voice VLAN, which separates voice from general user traffic, and every device is registered with FortiCloud with three-year licensing.
        </p>
      </Block>

      <Block title="The Outcome" wide>
        <p>
          Validation covered FortiLink management, switch adoption, VLANs, voice, wireless, PoE and licensing, and every test passed. The network was handed over operational and signed off by the customer.
        </p>
        {/* TODO: add the number of floors and users, and the project year, if approved. */}
      </Block>
    </CaseStudyDetail>
  );
}
