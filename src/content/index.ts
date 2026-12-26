import { bn } from "./bn";
import { en } from "./en";
import type { Copy, Lang } from "./types";

export type { Copy, ItemKind, Lang, ServiceId, Ui } from "./types";
export const copy: Record<Lang, Copy> = { en, bn };

/** English lives at the root, Bangla under /bn. */
export const to = (lang: Lang, path: string) => (lang === "bn" ? `/bn${path}` : path);
