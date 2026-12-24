import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-seo";
import { Block, CaseStudyDetail } from "@/components/CaseStudyDetail";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/case-study/iqra-university", {
    alternates: {
      canonical: "https://comtech.net.pk/case-study/iqra-university",
    },
  });
}

export default function IqraUniversityCaseStudy() {
  return (
    <CaseStudyDetail
      tags={["EDUCATION", "CISCO SMARTNET", "NETWORK SUPPORT"]}
      client="Iqra University"
      title="Continuity for a Campus Network"
      summary="A university network is never idle. Comtech Associates supports Iqra University’s network and security infrastructure with Cisco SmartNet and SCA coverage."
      focusAreas={["Cisco SmartNet", "Network & Security Support", "Education"]}
      ctaLabel="Plan My Campus Support"
    >
      <Block title="The Challenge">
        <p>
          A university network is never idle. Teaching, examinations, research
          and administration all depend on it, so the network and security
          infrastructure behind them needs dependable technical support.
        </p>
        {/* TODO: confirm the university’s stated drivers and add them here. */}
      </Block>

      <Block title="Our Approach">
        <p>
          Comtech Associates provides SmartNet and SCA support for Iqra
          University’s network and security infrastructure. The university has
          reliable technical assistance and ongoing expertise available from
          its Cisco partner.
        </p>
      </Block>

      <Block title="The Outcome" wide>
        <p>
          Iqra University’s network and security infrastructure runs with
          dependable technical backing and continuity of expertise.
        </p>
        {/* TODO: add approved details: devices covered, support term, response experience. */}
      </Block>
    </CaseStudyDetail>
  );
}
