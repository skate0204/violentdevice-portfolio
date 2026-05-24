import type { CollectionEntry } from "astro:content";
import { siteConfig } from "../config/site";

type DatedEntry = {
  data: {
    publishedAt: Date;
  };
};

export function sortByDateDesc<T extends DatedEntry>(entries: T[]) {
  return [...entries].sort(
    (a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime(),
  );
}

export function formatDate(date: Date) {
  return new Intl.DateTimeFormat("ja-JP", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

export function absoluteUrl(path: string) {
  return new URL(path, siteConfig.siteUrl).toString();
}

export function isPlaceholderUrl(url: string) {
  try {
    const parsed = new URL(url);
    return parsed.hostname === "example.com";
  } catch {
    return false;
  }
}

export function getVisibleLinks<T extends { label: string; url: string }>(links: T[]) {
  return links.filter((link) => !isPlaceholderUrl(link.url));
}

export function collectTags(
  entries: Array<CollectionEntry<"blog"> | CollectionEntry<"works"> | CollectionEntry<"lab">>,
) {
  return [...new Set(entries.flatMap((entry) => entry.data.tags))].sort((a, b) =>
    a.localeCompare(b, "ja"),
  );
}
