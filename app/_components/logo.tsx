import Image from "next/image";
import Link from "next/link";

/**
 * KLER logo lockup. Respects the brand "do not recolor" rule by using the
 * supplied asset. The link is aria-labelled, so the image is decorative.
 */
export function Logo({
  href = "/",
  className = "",
}: {
  href?: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      aria-label="KLER home"
      className={`inline-flex items-center ${className}`}
    >
      <Image
        src="/assets/kler_logo.png"
        alt=""
        width={800}
        height={400}
        sizes="128px"
        className="h-8 w-auto object-contain"
        priority
      />
    </Link>
  );
}
