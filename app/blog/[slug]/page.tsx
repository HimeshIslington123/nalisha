
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogPost from "@/components/blog/BlogPost";
import { blogs, getBlogBySlug } from "@/data/blogs";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "http://localhost:3000";

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return blogs.map((blog) => ({
    slug: blog.slug,
  }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);

  if (!blog) {
    return {
      title: "Article Not Found | Na Lisah",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const url = `${SITE_URL}/blog/${blog.slug}`;

  return {
    title: `${blog.title} | Na Lisah`,
    description: blog.description,

    authors: [
      {
        name: blog.author,
      },
    ],

    keywords: [
      blog.category,
      "Na Lisah",
      "Newa Culture",
      "Newa Heritage",
      "Nepal Culture",
      "Kathmandu Valley",
    ],

    alternates: {
      canonical: url,
    },

    openGraph: {
      type: "article",
      url,
      siteName: "Na Lisah Sanskritik Pucha",
      title: blog.title,
      description: blog.description,
      images: [
        {
          url: blog.image,
          alt: blog.title,
          width: 1200,
          height: 630,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: blog.title,
      description: blog.description,
      images: [blog.image],
    },
  };
}

export default async function BlogDetailPage({
  params,
}: Props) {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);

  if (!blog) {
    notFound();
  }

  const articleUrl = `${SITE_URL}/blog/${blog.slug}`;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: blog.description,
    image: [`${SITE_URL}${blog.image}`],
    author: {
      "@type": "Organization",
      name: blog.author,
    },
    publisher: {
      "@type": "Organization",
      name: "Na Lisah Sanskritik Pucha",
      url: SITE_URL,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
    articleSection: blog.category,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      <BlogPost blog={blog} />
    </>
  );
}
