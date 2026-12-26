"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertCircle, RefreshCw } from "lucide-react";

export default function GlobalRouteError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error("Route error:", error);
  }, [error]);

  return (
    <main className="mx-auto flex min-h-[65vh] w-full max-w-[1440px] flex-1 items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
      <div className="w-full max-w-md border border-gray-200 bg-white p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#fef2f2] text-[#b91c1c]">
          <AlertCircle className="h-6 w-6" />
        </div>
        <h1 className="mt-4 font-serif text-[26px] font-semibold leading-tight text-[#171725]">
          This page didn&apos;t load properly
        </h1>
        <p className="mt-2 text-[14px] leading-relaxed text-gray-600">
          The connection was briefly interrupted while loading live market data.
          Please try again.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => retry()}
            className="inline-flex items-center gap-2 bg-[#b91c1c] px-5 py-2.5 text-[13px] font-semibold text-white transition hover:bg-[#dc2626]"
          >
            <RefreshCw className="h-4 w-4" />
            Try Again
          </button>
          <Link
            href="/"
            className="border border-gray-300 bg-white px-5 py-2.5 text-[13px] font-semibold text-[#1e3a8a] transition hover:border-[#1e3a8a] hover:bg-[#f8fafc]"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
