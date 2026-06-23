import Image from "next/image";
import Link from "next/link";

/**
 * KLER logo lockup — symbol + wordmark. Respects brand "do not recolor"
 * rule by using the supplied asset. Wordmark uses the display font.
 */
export function Logo({
  href = "/",
  withWord = true,
  className = "",
}: {
  href?: string;
  withWord?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      aria-label="KLER home"
      className={`inline-flex items-center gap-2.5 ${className}`}
    >
      <Image
        src="/assets/kler_logo.png"
        alt="logo"
        width={0}
        height={0}
        sizes="100vw"
        className="h-auto w-48 object-contain"
        priority
      />
      {/* {withWord && (
        <span className="font-display text-xl font-bold tracking-tight text-navy">
          KLER
        </span>
      )} */}
    </Link>
  );
}
