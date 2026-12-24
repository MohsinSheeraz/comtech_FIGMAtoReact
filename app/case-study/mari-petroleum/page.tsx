import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-seo";
import { Block, CaseStudyDetail } from "@/components/CaseStudyDetail";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/case-study/mari-petroleum", {
    alternates: {
      canonical: "https://comtech.net.pk/case-study/mari-petroleum",
    },
  });
}

export default function MariPetroleumCaseStudy() {
  return (
    <CaseStudyDetail
      tags={["ENERGY", "INDUSTRIAL NETWORKING", "SCADA AND TELEMETRY"]}
      client="Mari Petroleum Company Limited"
      title="Industrial Network Resilience for Critical Operations"
      summary="Telemetry networks cannot afford instability. Comtech Associates upgraded Mari Petroleum’s industrial network switches and handed the network over with zero packet loss."
      focusAreas={["Industrial Networking", "SCADA and Telemetry", "Energy"]}
      ctaLabel="Plan My Industrial Network Upgrade"
    >
      <Block title="The Challenge">
        <p>
          Operational telemetry and SCADA loops depend on a network that never hesitates. At Mari Petroleum, the legacy industrial switches had begun to struggle under the data demands of modern telemetry, with link instability and dropped packets that put dependable monitoring at risk.
        </p>
      </Block>

      <Block title="Our Approach">
        <p>
          Comtech Associates replaced the two legacy industrial managed switches with two Allen-Bradley Stratix 5400 managed switches. Every cable was mapped and tagged before removal, and every connection was then migrated one to one, port for port, so the existing IP scheme and network behavior stayed exactly as operations expected. The work followed site lockout and tagout protocols, with VLAN configuration and careful cable management completed as part of the upgrade.
        </p>
      </Block>

      <Block title="The Outcome" wide>
        <p>
          Live traffic tests confirmed 0% packet loss across all endpoints, and every migrated port was verified as operational. Mari Petroleum’s technical operations lead accepted the handover on 22 October 2026.
        </p>
        {/* TODO: add the client-approved quote or a line on the operational benefit, if available. */}
      </Block>
    </CaseStudyDetail>
  );
}
