import Image from "next/image";

export type DaPayDiamondProps = {
  size?: number;
  className?: string;
  alt?: string;
  priority?: boolean;
};

/**
 * Reusable DaPay diamond icon rendered from the static WebP asset.
 */
export default function DaPayDiamond({
  size,
  className = "",
  alt = "Diamond",
  priority = false,
}: DaPayDiamondProps) {
  const hasWidthClass = /(?:^|\s)w-/.test(className);
  const resolvedClassName = [
    !size && !hasWidthClass ? "w-12" : "",
    "h-auto select-none object-contain",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Image
      src="/images/dapay-diamond.webp"
      alt={alt}
      width={224}
      height={126}
      draggable={false}
      priority={priority}
      style={size ? { width: size, height: "auto" } : undefined}
      className={resolvedClassName}
    />
  );
}
