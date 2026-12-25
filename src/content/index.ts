import { bn } from "./bn";
import { en } from "./en";
import type { Copy, Lang } from "./types";

export type { Copy, Lang, ProductKind, ServiceId } from "./types";
export const copy: Record<Lang, Copy> = { bn, en };

/** Bangla lives at the root, English under /en. */
export const to = (lang: Lang, path: string) => (lang === "en" ? `/en${path}` : path);
