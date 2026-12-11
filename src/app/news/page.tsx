import React from "react";
import { ARTICLES_DATA } from "@/data/articles";
import NewsListing from "@/components/NewsListing";
import { getAllNewsArticles, toCardArticle } from "@/lib/news";

// Central CMS articles join the listing; regenerate at most every 60 s.
export const revalidate = 60;

export default async function NewsListingPage() {
  const articles = (await getAllNewsArticles()).map(toCardArticle);
  return <NewsListing articles={articles} featuredNews={toCardArticle(ARTICLES_DATA[0])} />;
}
