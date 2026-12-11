import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-seo";
import { Block, CaseStudyDetail } from "@/components/CaseStudyDetail";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("/case-study/bankislami", {
    alternates: {
      canonical: "https://comtech.net.pk/case-study/bankislami",
    },
  });
}

export default function BankIslamiCaseStudy() {
  return (
    <CaseStudyDetail
      tags={["BANKING", "CISCO ACI", "DISASTER RECOVERY"]}
      client="BankIslami Pakistan Limited"
      title="A Disaster Recovery Network Proven in a Live Drill"
      summary="A disaster recovery site is only worth what it delivers on the day it is needed. Comtech Associates rebuilt the network behind BankIslami’s DR site on Cisco ACI, then proved it in a drill."
      focusAreas={[
        "Cisco ACI",
        "Data Center Networking",
        "Disaster Recovery",
        "Banking & Financial Services",
      ]}
      ctaLabel="Plan a Similar DR Network"
    >
      <Block title="The Challenge">
        <p>
          A bank’s disaster recovery site is judged on one question: will it
          work when it is needed? For BankIslami, the answer depended on the
          network beneath it. The DR environment ran on established Cisco Nexus
          5000 series switching, and the bank wanted a modern, streamlined
          foundation that its team could operate with confidence and test
          without risk.
        </p>
      </Block>

      <Block title="Our Approach">
        <p>
          Comtech Associates deployed and operationalized a Cisco Application
          Centric Infrastructure (ACI) fabric as the new backbone of the DR
          network. We then moved the site onto it. Layer 2 connectivity for
          every DR server, chassis and service device was migrated to the
          fabric, and Layer 3 routing was moved from the legacy switches to
          Fabric Gateway Switches integrated with ACI.
        </p>
      </Block>

      <Block title="The Outcome" wide>
        <p>
          The real test was a DR drill, run on the new Cisco ACI platform. It
          succeeded, confirming that the infrastructure was ready and reliable.
          BankIslami now runs its disaster recovery network on a modern,
          scalable, enterprise-grade platform that its team can trust.
        </p>
        {/* TODO: add approved results: recovery objectives met, migration window, number of servers and devices moved. */}
      </Block>
    </CaseStudyDetail>
  );
}
