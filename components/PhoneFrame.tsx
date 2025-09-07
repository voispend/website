import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  /** "full" = entire device visible; "top" = crop to top half; "center" = center crop */
  crop?: "full" | "top" | "center";
  /** Width in px for desktop. Mobile auto scales. */
  width?: number;
};

export default function PhoneFrame({ src, alt, crop = "full", width = 420 }: Props) {
  // Heights tuned to a modern tall phone aspect
  const heights = {
    full: 780,
    top: 520,     // show less height (top-focused)
    center: 520,  // same height but center crop
  } as const;

  const objectPosition =
    crop === "top" ? "center top" : crop === "center" ? "center center" : "center top";

  return (
    <div
      className="relative rounded-[32px] p-3 glass shadow-soft"
      style={{ width: "min(100%, " + width + "px)" }}
    >
      <div className="relative rounded-[24px] overflow-hidden bg-white"
           style={{ height: heights[crop] }}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 768px) 420px, 100vw"
          style={{ objectFit: "cover", objectPosition }}
          priority
        />
      </div>
    </div>
  );
}
