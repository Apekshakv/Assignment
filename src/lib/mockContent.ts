import { ContentCategory, ContentItem, ContentSource, FetchContentParams } from "@/types";

const CTA: Record<ContentSource, string> = {
  news: "Read More",
  recommendation: "Play Now",
  social: "View Post",
};

const AUTHORS: Record<ContentSource, string[]> = {
  news: ["A. Meyer", "R. Okafor", "S. Lindqvist", "T. Brandt"],
  recommendation: ["Wire Picks", "Studio Desk", "Sound Bureau"],
  social: ["@fieldnotes", "@dispatch", "@afterhours", "@lowlight"],
};

const TOPIC_WORDS: Record<ContentCategory, string[]> = {
  technology: ["chip fabrication", "open-source tooling", "edge inference", "quantum error correction"],
  sports: ["transfer window", "playoff seeding", "endurance training", "match analytics"],
  finance: ["yield curve", "venture funding", "central bank policy", "commodities desk"],
  entertainment: ["festival circuit", "studio greenlight", "soundtrack drop", "limited series"],
  science: ["field expedition", "peer review", "orbital survey", "gene sequencing"],
  health: ["clinical trial", "sleep research", "public health data", "nutrition study"],
};

function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

export function generateMockContent(params: FetchContentParams): ContentItem[] {
  const { categories, sources, page, query } = params;
  const cats = categories.length ? categories : (["technology", "sports", "finance"] as ContentCategory[]);
  const srcs = sources.length ? sources : (["news", "recommendation", "social"] as ContentSource[]);
  const rand = seededRandom(page * 97 + (query ? query.length : 0) + 13);
  const items: ContentItem[] = [];

  for (let i = 0; i < 12; i++) {
    const category = cats[Math.floor(rand() * cats.length)];
    const source = srcs[Math.floor(rand() * srcs.length)];
    const topic = TOPIC_WORDS[category][Math.floor(rand() * TOPIC_WORDS[category].length)];
    const author = AUTHORS[source][Math.floor(rand() * AUTHORS[source].length)];
    const id = `${page}-${i}-${category}-${source}`;
    const title = query
      ? `${query}: dispatch on ${topic}`
      : `${topic[0].toUpperCase()}${topic.slice(1)} moves the ${category} desk`;

    items.push({
      id,
      source,
      category,
      title,
      description: `A short field note on ${topic}, filed for readers tracking ${category}. Page ${page} dispatch.`,
      author,
      imageSeed: id,
      publishedAt: new Date(Date.now() - Math.floor(rand() * 1000 * 60 * 60 * 48)).toISOString(),
      ctaLabel: CTA[source],
      trendingScore: Math.floor(rand() * 100),
    });
  }

  return items;
}
