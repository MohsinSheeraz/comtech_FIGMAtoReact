import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-seo";
import { Block, CaseStudyDetail } from "@/components/CaseStudyDetail";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/case-study/karwan-e-hayat", {
    alternates: {
      canonical: "https://comtech.net.pk/case-study/karwan-e-hayat",
    },
  });
}

export default function KarwanEHayatCaseStudy() {
  return (
    <CaseStudyDetail
      tags={["HEALTHCARE", "NETWORK, WIRELESS AND SURVEILLANCE"]}
      client="Karwan-e-Hayat Psychiatric Care and Rehabilitation Center"
      title="A Secure, Scalable Network for a Care Facility"
      summary="Comtech Associates designed and deployed a new network for Karwan-e-Hayat, with resilient switching, secure Wi-Fi and integrated video surveillance."
      focusAreas={["Network Infrastructure", "Wireless", "Video Surveillance", "Healthcare"]}
      ctaLabel="Plan My Facility Network"
    >
      <Block title="The Challenge">
        <p>
          A care and rehabilitation center depends on connectivity that is secure, always available and easy to extend. Karwan-e-Hayat needed a new network that improved security, scalability and wireless coverage, with video surveillance running safely alongside everyday systems.
        </p>
      </Block>

      <Block title="Our Approach">
        <p>
          Comtech Associates designed a hierarchical network. Redundant D-Link core switches share gateway duty through VRRP, so users stay connected if a core switch or an uplink fails, and each of the five PoE access switches links to both cores. A wireless controller manages indoor access points, with a WPA3-protected staff network and a separate guest network. A Dahua 64-channel NVR and cameras handle video surveillance, two internet providers add resilience, and five VLANs keep servers, internal users, other devices, wireless and surveillance apart.
        </p>
      </Block>

      <Block title="The Outcome" wide>
        <p>
          Core switching, VLAN connectivity, wireless authentication and roaming, and PoE endpoint connectivity were all tested before handover. The facility now runs on a network with better performance, stronger security and wider wireless coverage, with room to grow.
        </p>
        {/* TODO: confirm that Comtech Associates continues to provide after-sales support before adding it back (it came from earlier site copy, not the project report). */}
      </Block>
    </CaseStudyDetail>
  );
}
