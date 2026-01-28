/// <reference types="astro/client" />
/// <reference types="astro/experimental/actions" />

import type { AstroGlobal } from "astro";

declare global {
  const Astro: AstroGlobal;
}

export {};

// https://docs.astro.build/en/guides/typescript/#environment-types
interface ImportMetaEnv {
  readonly PUBLIC_API_BASE_URL: string;
  readonly PUBLIC_CRYPTO_KEY: string;
  readonly PUBLIC_CRYPTO_IV: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
