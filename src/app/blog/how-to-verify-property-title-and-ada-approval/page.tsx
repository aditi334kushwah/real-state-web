import type { Metadata } from "next";
import { BlogArticleTemplate } from "@/components/BlogArticleTemplate";
import { BLOG_ARTICLES } from "@/lib/blog-data";

const article = BLOG_ARTICLES[5];

export const metadata: Metadata = {
  title: article.title,
  description: article.excerpt,
};

export default function BlogArticlePage() {
  return <BlogArticleTemplate article={article} />;
}

