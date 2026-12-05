import { ReactNode } from "react";
import { Btn } from "./Button";
import { SectionEyebrow } from "./SectionEyebrow";

export const SecHead = ({
  title,
  eyebrow,
  sub,
  cta,
  className,
}: {
  title: ReactNode;
  eyebrow?: ReactNode;
  sub?: string;
  cta?: boolean;
  className?: string;
}) => (
  <div className={['sechead', className].filter(Boolean).join(" ")}>
    {eyebrow && (
      <SectionEyebrow className="mb-0">{eyebrow}</SectionEyebrow>
    )}
    <h2 className="h2">{title}</h2>
    {sub && <p className="body">{sub}</p>}
    {cta && (
      <Btn v="p" href="/contact-us">
        Get in touch
      </Btn>
    )}
  </div>
);
