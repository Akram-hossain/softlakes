import type { Copy, Lang, ServiceId } from "@/content";
import type { Project } from "@/content/projects";
import type { PageKey } from "@/lib/site";

export type Facts = Copy & { lang: Lang; projects: (Project & { t: Project[Lang] })[] };
export type Pick = <T>(bangla: T, english: T) => T;
export type Link = { label: string; href: string };

/** What an entry gives. `about` is the service the visitor is asking about, if any. */
export type Answer = {
  title?: string; text?: string; items?: string[]; note?: string; ask?: string[]; links?: Link[];
  /** Adds a button to a page, a service, or the team. `forward` puts the visitor's own message in WhatsApp. `start` suggests first questions. */
  page?: PageKey; service?: ServiceId; contact?: boolean; forward?: boolean; start?: boolean;
};
/** [id, keywords, phrases, answer]. Phrases and keywords are separated by "|". */
export type Entry = [string, string, string, (f: Facts, pick: Pick, lang: Lang, about?: ServiceId) => Answer];

/** What the chat window shows. */
export type Reply = Pick2<Answer, "title" | "text" | "items" | "note" | "ask"> & { links: Link[]; about?: ServiceId; /** The entry that answered. */ id?: string };
type Pick2<T, K extends keyof T> = { [P in K]: T[P] };
