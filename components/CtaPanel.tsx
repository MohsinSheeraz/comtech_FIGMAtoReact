import { Btn } from "./Button";

export const CtaPanel = ({
  title,
  text,
  label,
  href = "/contact-us",
  secondary,
}: {
  title: string;
  text: string;
  label: string;
  href?: string;
  secondary?: { label: string; href: string };
}) => (
  <section className="wrap">
    <div className="ctapanel">
      <div className="cta-fx" aria-hidden />
      <i className="cta-glow" />
      <i className="cta-floor" />
      <h2 className="h2">{title}</h2>
      <p className="body">{text}</p>
      {secondary ? (
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Btn href={href}>{label}</Btn>
          <Btn v="o" href={secondary.href}>
            {secondary.label}
          </Btn>
        </div>
      ) : (
        <Btn href={href}>{label}</Btn>
      )}
    </div>
  </section>
);