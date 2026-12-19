const heroVideo =
  "https://comtech.net.pk/wp-content/uploads/2026/09/simple_animate_same_image_1080p_20260921154817-1.mp4";
const heroBg = "https://comtech.net.pk/wp-content/uploads/2026/09/Frame-2147238686-1.svg";

export function ItcnHero({
  eyebrow,
  title,
  text,
  button,
}: {
  eyebrow: string;
  title: string;
  text: string;
  button: { label: string; href: string };
}) {
  return (
    <section
      className="relative isolate flex min-h-[562px] items-center justify-center overflow-hidden"
      style={{ backgroundImage: `url(${heroBg})`, backgroundSize: "cover", backgroundPosition: "center" }}
    >
      {/* looping background video from the live page; phones keep the still image */}
      <video
        aria-hidden
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className="pointer-events-none absolute inset-0 -z-10 hidden size-full object-cover md:block"
      >
        <source src={heroVideo} type="video/mp4" />
      </video>
      {/* dims the bright globe so the white text stays readable */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[#09182c]/55" />
      <div className="mx-auto flex max-w-[860px] flex-col items-center px-5 py-16 text-center">
        <p className="itx-eyebrow mb-5">{eyebrow}</p>
        <h1 className="max-w-[760px] text-[34px] font-semibold leading-[1.2] sm:text-[40px] sm:leading-[56px]">{title}</h1>
        <p className="mt-5 max-w-[680px] text-[16px] leading-8 text-white">{text}</p>
        <a href={button.href} className="itx-btn itx-btn-solid mt-8">
          {button.label}
        </a>
      </div>
    </section>
  );
}
