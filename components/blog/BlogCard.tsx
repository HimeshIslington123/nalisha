
import Image from "next/image";
import Link from "next/link";
import type { Blog } from "@/data/blogs";

export default function BlogCard({ blog }: { blog: Blog }) {
  return (
    <article className="blog-card">
      <Link
        href={`/blog/${blog.slug}`}
        className="blog-card-image"
      >
        <Image
          src={blog.image}
          alt={blog.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </Link>

      <div className="blog-card-content">
        <span className="blog-category">
          {blog.category}
        </span>

        <h2>
          <Link href={`/blog/${blog.slug}`}>
            {blog.title}
          </Link>
        </h2>

        <p>{blog.description}</p>

        <div className="blog-card-bottom">
          <span>By {blog.author}</span>

          <Link href={`/blog/${blog.slug}`}>
            Read Article <span>→</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
