import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-seo";
import { Block, CaseStudyDetail } from "@/components/CaseStudyDetail";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/case-study/ghulam-ishaq-khan-institute", {
    alternates: {
      canonical: "https://comtech.net.pk/case-study/ghulam-ishaq-khan-institute",
    },
  });
}

export default function GikiCaseStudy() {
  return (
    <CaseStudyDetail
      tags={["EDUCATION", "FORTINET FIREWALL", "DUAL-ISP SD-WAN"]}
      client="Ghulam Ishaq Khan Institute"
      title="A Secure Gateway for a Leading Engineering Campus"
      summary="A campus runs on its internet connection. Comtech Associates deployed a FortiGate 601F at the Ghulam Ishaq Khan Institute, securing the network and keeping dual-ISP connectivity resilient."
      focusAreas={["Fortinet FortiGate", "SD-WAN", "Network Security", "Education"]}
      ctaLabel="Plan My Campus Firewall"
    >
      <Block title="The Challenge">
        <p>
          A campus network serves students, faculty, administration and public-facing servers through the same internet gateway. The institute needed that gateway to be secure, resilient across two internet providers and controlled enough to share bandwidth fairly across campus users.
        </p>
      </Block>

      <Block title="Our Approach">
        <p>
          Comtech Associates deployed a FortiGate 601F with FortiGuard UTM licensing. SD-WAN joined the institute’s two internet links, PERN and PTCL, with role-based rules and automatic failover. The LAN was built on aggregated links with VLAN segmentation, and a DMZ separates the institute’s servers, which are published securely through virtual IPs and NAT. Per-IP traffic shaping governs campus bandwidth, and IPS, antivirus, web filtering, application control and SSL inspection protect the traffic.
        </p>
      </Block>

      <Block title="The Outcome" wide>
        <p>
          Connectivity, security enforcement, routing, NAT, SD-WAN failover and inter-VLAN traffic were all tested, and the firewall went live as a stable, production-ready platform. The institute’s Director IT signed off the project on 11 January 2026. Quarterly health checks and regular firmware updates keep it performing.
        </p>
        {/* TODO: add approved results, such as users supported or bandwidth improvements, if available. */}
      </Block>
    </CaseStudyDetail>
  );
}
