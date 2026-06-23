import Link from "next/link";
import Image from "next/image";

// Root not-found — renders inside the root layout (no marketing chrome).
export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-moon px-6 text-center">
      <Image
        src="/assets/kler_logo.png"
        alt=""
        width={64}
        height={64}
        className="h-16 w-16 object-contain"
      />
      <p className="mt-8 font-display text-6xl font-bold text-gradient">404</p>
      <h1 className="mt-4 font-display text-2xl font-bold text-navy">
        KLER couldn’t find that page
      </h1>
      <p className="mt-2 max-w-md text-muted">
        The page may have moved. Let’s guide you back to somewhere familiar.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        {/* not-found has no route params; "/" lets the proxy restore the locale. */}
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-full bg-galaxy px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-galaxy-600"
        >
          Back home
        </Link>
      </div>
    </div>
  );
}
