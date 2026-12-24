import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found, Jeremy Perera",
};

export default function NotFound() {
  return (
    <main id="main" className="wrap flex min-h-[100svh] flex-col justify-center py-16">
      <h1 className="text-title font-medium tracking-[-0.03em]">Page not found</h1>
      <p className="mt-5 max-w-[46ch] text-lead">
        The link you followed does not point anywhere on this site.
      </p>
      <Link href="/" className="btn mt-8 self-start">
        Go to the homepage
      </Link>
    </main>
  );
}
