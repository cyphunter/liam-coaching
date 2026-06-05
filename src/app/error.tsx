"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main
      id="main-content"
      className="section-noir relative flex min-h-screen flex-col items-center justify-center px-6 text-center"
    >
      <span className="section-number">500</span>
      <h1 className="fluid-h2 mt-2 text-ivory">Un imprévu technique.</h1>
      <p className="mx-auto mt-4 max-w-md text-cream-100/75">
        Une erreur est survenue de notre côté. Réessaie dans un instant.
        {error.digest ? (
          <span className="mt-2 block text-xs text-cream-100/45">Référence : {error.digest}</span>
        ) : null}
      </p>
      <button
        type="button"
        onClick={reset}
        className="mt-8 inline-flex items-center rounded-full bg-gradient-to-r from-electric via-gold-500 to-violet px-6 py-3 text-sm font-semibold text-white shadow-gold-glow transition hover:brightness-110"
      >
        Réessayer
      </button>
    </main>
  );
}
