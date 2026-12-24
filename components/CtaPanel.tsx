import type { ReactNode } from "react";
import { Btn } from "./Button";

export const CtaPanel = ({
  title,
  text,
  label,
  href = "/contact-us",
  secondary,
  action,
}: {
  title: string;
  text: string;
  label: string;
  href?: string;
  secondary?: { label: string; href: string };
  /** replaces the main button, e.g. a button that opens a pop-up form */
  action?: ReactNode;
}) => {
  const main = action ?? <Btn href={href}>{label}</Btn>;
  return (
    <section className="wrap">
      <div className="ctapanel">
        <div className="cta-fx" aria-hidden />
        <i className="cta-glow" />
        <i className="cta-floor" />
        <h2 className="h2">{title}</h2>
        <p className="body">{text}</p>
        {secondary ? (
          <div className="flex flex-wrap items-center justify-center gap-4">
            {main}
            <Btn v="o" href={secondary.href}>
              {secondary.label}
            </Btn>
          </div>
        ) : (
          main
        )}
      </div>
    </section>
  );
};
