import type { ReactNode } from "react";

type SectionEyebrowProps = {
  children: ReactNode;
  center?: boolean;
  className?: string;
  variant?: "outline" | "accent";
};

const variants = {
  outline:
    "inline-flex h-[34px] items-center rounded-full border border-white/20 px-4 text-[14px] uppercase tracking-normal",
  accent:
    "inline-flex items-center rounded-full bg-[#2ab9e8] px-7 py-2 text-[14px] font-medium leading-6 tracking-normal text-[#04101c] sm:text-[16px]",
};

export function SectionEyebrow({
  children,
  center = false,
  className = "",
  variant = "outline",
}: SectionEyebrowProps) {
  return (
    <div className={`flex ${center ? "justify-center" : ""} ${className}`}>
      <span className={variants[variant]}>{children}</span>
    </div>
  );
}
