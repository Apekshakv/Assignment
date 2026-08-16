import { NextRequest, NextResponse } from "next/server";
import { getGroqClient, GROQ_MODEL } from "@/lib/groq";
import { generateMockContent } from "@/lib/mockContent";
import { ContentCategory, ContentItem, ContentSource, FetchContentParams } from "@/types";

function parseParams(req: NextRequest): FetchContentParams {
  const { searchParams } = new URL(req.url);
  const categories = (searchParams.get("categories") || "")
    .split(",")
    .filter(Boolean) as ContentCategory[];
  const sources = (searchParams.get("sources") || "")
    .split(",")
    .filter(Boolean) as ContentSource[];
  const query = searchParams.get("query") || undefined;
  const page = Number(searchParams.get("page") || "1");
  return { categories, sources, query, page };
}

async function generateWithGroq(params: FetchContentParams): Promise<ContentItem[]> {
  const groq = getGroqClient();
  const cats = params.categories.length ? params.categories : ["technology", "sports", "finance"];
  const srcs = params.sources.length ? params.sources : ["news", "recommendation", "social"];

  const prompt = `Generate 12 fictional personalized dashboard content items as a JSON array.
Categories to draw from: ${cats.join(", ")}.
Sources to draw from: ${srcs.join(", ")}.
${params.query ? `They should relate to the search term: "${params.query}".` : ""}
Each item must be an object with exactly these fields:
id (unique short string), source (one of ${srcs.join("/")}), category (one of ${cats.join("/")}),
title (under 70 chars), description (under 140 chars), author (a plausible byline or handle),
ctaLabel ("Read More" for news, "Play Now" for recommendation, "View Post" for social),
trendingScore (integer 0-100).
Respond with ONLY the JSON array, no prose, no markdown fences.`;

  const completion = await groq.chat.completions.create({
    model: GROQ_MODEL,
    messages: [
      {
        role: "system",
        content: "You output only valid JSON arrays matching the requested schema. No commentary, no markdown.",
      },
      { role: "user", content: prompt },
    ],
    temperature: 0.8,
    max_tokens: 2000,
  });

  const raw = completion.choices[0]?.message?.content || "[]";
  const cleaned = raw.replace(/```json|```/g, "").trim();
  const parsed = JSON.parse(cleaned) as Array<Partial<ContentItem>>;

  return parsed.map((item, i) => ({
    id: String(item.id ?? `${params.page}-${i}`),
    source: (item.source as ContentSource) ?? srcs[0],
    category: (item.category as ContentCategory) ?? cats[0],
    title: item.title ?? "Untitled dispatch",
    description: item.description ?? "",
    author: item.author ?? "Wire Desk",
    imageSeed: String(item.id ?? `${params.page}-${i}`),
    publishedAt: new Date(Date.now() - i * 1000 * 60 * 40).toISOString(),
    ctaLabel: item.ctaLabel ?? "Read More",
    trendingScore: typeof item.trendingScore === "number" ? item.trendingScore : Math.floor(Math.random() * 100),
  }));
}

export async function GET(req: NextRequest) {
  const params = parseParams(req);

  if (!process.env.GROQ_API_KEY) {
    return NextResponse.json({ items: generateMockContent(params), source: "mock" });
  }

  try {
    const items = await generateWithGroq(params);
    return NextResponse.json({ items, source: "groq" });
  } catch {
    return NextResponse.json({ items: generateMockContent(params), source: "mock-fallback" });
  }
}
