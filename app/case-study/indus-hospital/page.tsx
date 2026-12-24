import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-seo";
import { Block, CaseStudyDetail } from "@/components/CaseStudyDetail";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/case-study/indus-hospital", {
    alternates: {
      canonical: "https://comtech.net.pk/case-study/indus-hospital",
    },
  });
}

export default function IndusHospitalCaseStudy() {
  return (
    <CaseStudyDetail
      tags={["HEALTHCARE", "CISCO SMARTNET", "CRITICAL NETWORK SUPPORT"]}
      client="Indus Hospital"
      title="Support for a Network Clinicians Depend On"
      summary="In a hospital, the network carries far more than data. Comtech Associates supports Indus Hospital’s critical network and security infrastructure with SmartNet and SCA coverage."
      focusAreas={["Cisco SmartNet", "Network & Security Support", "Healthcare"]}
      ctaLabel="Plan My Network Support"
    >
      <Block title="The Challenge">
        <p>
          In healthcare, network availability and security matter at every
          hour. The systems that support patient care and hospital operations
          need an infrastructure partner that can be relied on when it counts.
        </p>
        {/* TODO: confirm the hospital’s stated drivers and add them here. */}
      </Block>

      <Block title="Our Approach">
        <p>
          Comtech Associates provides SmartNet and SCA support for Indus
          Hospital’s critical network and security infrastructure, giving the
          hospital’s teams reliable technical assistance for the environment it
          runs on.
        </p>
      </Block>

      <Block title="The Outcome" wide>
        <p>
          Indus Hospital’s critical network and security infrastructure is
          backed by dependable technical assistance from its Cisco partner.
        </p>
        {/* TODO: add approved details: scope of coverage, support term. */}
      </Block>
    </CaseStudyDetail>
  );
}
