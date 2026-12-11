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
      tags={["NETWORK INFRASTRUCTURE", "AFTER-SALES SUPPORT"]}
      client="Karwan-e-Hayat"
      title="From an Empty Facility to a Working Network"
      summary="Comtech Associates took Karwan-e-Hayat from a bare facility to a complete, working network, and stayed on as its support partner."
      focusAreas={["Network Infrastructure", "After-Sales Support"]}
      ctaLabel="Plan My Facility Network"
    >
      <Block title="The Challenge">
        <p>
          Some networks are upgrades. This one began with nothing: a bare
          facility with no infrastructure at all. Karwan-e-Hayat needed a
          complete network, designed and installed as one system, so that the
          facility could operate with connectivity it could rely on.
        </p>
        {/* TODO: confirm the organization’s sector and its approval to be named. */}
      </Block>

      <Block title="Our Approach">
        <p>
          Comtech Associates built the full network infrastructure from the
          ground up, using D-Link hardware, with a single team responsible for
          the build.
        </p>
      </Block>

      <Block title="Beyond Go-Live" wide>
        <p>
          The relationship did not end at handover. Comtech Associates
          continues to provide after-sales support, so the people who built the
          network are the people who look after it.
        </p>
        {/* TODO: add approved details: scale, year, number of users, and any additional platforms such as Dahua. */}
      </Block>
    </CaseStudyDetail>
  );
}
