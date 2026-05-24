import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import { siteConfig } from "../config/site";
import { sortByDateDesc } from "../lib/content";

export async function GET(context: { site: URL }) {
  const posts = sortByDateDesc(await getCollection("blog", ({ data }) => !data.draft));

  return rss({
    title: `${siteConfig.name} RSS`,
    description: siteConfig.description,
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.publishedAt,
      link: `/blog/${post.id}/`,
    })),
  });
}
