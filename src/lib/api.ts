import { ContentItem, FetchContentParams } from "@/types";

export async function fetchContent(params: FetchContentParams): Promise<ContentItem[]> {
  const search = new URLSearchParams();
  search.set("categories", params.categories.join(","));
  search.set("sources", params.sources.join(","));
  search.set("page", String(params.page));
  if (params.query) search.set("query", params.query);

  const res = await fetch(`/api/content?${search.toString()}`);
  if (!res.ok) {
    throw new Error(`Failed to fetch content: ${res.status}`);
  }
  const data = await res.json();
  return data.items as ContentItem[];
}
