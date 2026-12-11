import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-seo";
import { Block, CaseStudyDetail } from "@/components/CaseStudyDetail";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/case-study/samba-bank", {
    alternates: {
      canonical: "https://comtech.net.pk/case-study/samba-bank",
    },
  });
}

export default function SambaBankCaseStudy() {
  return (
    <CaseStudyDetail
      tags={["BANKING", "SD-WAN", "NATIONWIDE CONNECTIVITY"]}
      client="Samba Bank"
      title="One Network for ATMs Across the Country"
      summary="ATMs at petrol pumps across Pakistan have to behave like a single network. Comtech Associates connected them on a Pan-Pakistan SD-WAN built for reliability and central control."
      focusAreas={[
        "SD-WAN",
        "Network Infrastructure",
        "Banking & Financial Services",
      ]}
      ctaLabel="Plan My Distributed Network"
    >
      <Block title="The Challenge">
        <p>
          Samba Bank’s ATMs sit where customers need them: at Aramco petrol
          pumps across Pakistan. That convenience brings a networking
          challenge. Every machine is in a different place, and every one is
          expected to stay available. The bank needed consistent connectivity at
          all of them, managed as one estate rather than as hundreds of separate
          links.
        </p>
        {/* TODO: confirm the number of sites before using "hundreds". */}
      </Block>

      <Block title="Our Approach">
        <p>
          Comtech Associates designed and implemented a Pan-Pakistan SD-WAN that
          treats the whole ATM estate as one network. Connectivity is secure and
          consistent at every location, and the network is monitored and managed
          centrally. The design was built for performance and reliability today,
          with the scalability to grow as the estate does.
        </p>
      </Block>

      <Block title="The Outcome" wide>
        <p>
          Samba Bank can now manage its distributed ATM infrastructure
          efficiently from a single point, with the performance, reliability and
          scalability that uninterrupted banking operations depend on.
        </p>
        {/* TODO: add the SD-WAN platform, number of sites and approved results. */}
      </Block>
    </CaseStudyDetail>
  );
}
