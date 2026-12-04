
import Image from "next/image";
import Link from "next/link";
import type { Blog } from "@/data/blogs";
import { getRelatedBlogs } from "@/data/blogs";
import ShareButton from "./ShareButton";
import BlogCard from "./BlogCard";
import Navbar from "../Navbar";
import Footer from "../Footer";

export default function BlogPost({
  blog,
}: {
  blog: Blog;
}) {
  const relatedBlogs = getRelatedBlogs(blog.slug, 2);

  return (
    <>
    <Navbar></Navbar>
    <main className="blog-detail-page">

      {/* ARTICLE HEADER */}
      <section className="blog-detail-header site-container">

        <div className="blog-breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <Link href="/blog">Blog</Link>
          <span>/</span>
          <span>{blog.category}</span>
        </div>

        <div className="blog-detail-heading">
          <span className="blog-category">
            {blog.category}
          </span>

          <h1>{blog.title}</h1>

          <p className="blog-detail-description">
            {blog.description}
          </p>

          <div className="blog-detail-meta">
            <span>
              By <strong>{blog.author}</strong>
            </span>

            <span className="blog-meta-dot">•</span>

            <span>Na Lisah Sanskritik Pucha</span>
          </div>

          <ShareButton
            title={blog.title}
            description={blog.description}
          />
        </div>

        {/* FEATURED IMAGE */}
        <div className="blog-featured-image">
          <Image
            src={blog.image}
            alt={blog.title}
            fill
            priority
            sizes="100vw"
          />
        </div>

      </section>

      {/* ARTICLE + SIDEBAR */}
      <section className="blog-reading-section site-container">

        <div className="blog-reading-grid">

          {/* ARTICLE CONTENT */}
          <article className="blog-content">

            {blog.content.map((block, index) => {

              switch (block.type) {

                case "paragraph":
                  return (
                    <p key={index}>
                      {block.text}
                    </p>
                  );

                case "heading":
                  return (
                    <h2 key={index}>
                      {block.text}
                    </h2>
                  );

                case "quote":
                  return (
                    <blockquote key={index}>
                      <span className="blog-quote-icon">
                        “
                      </span>

                      <p>{block.text}</p>

                      {block.author && (
                        <cite>{block.author}</cite>
                      )}
                    </blockquote>
                  );

                case "list":
                  return (
                    <ul key={index}>
                      {block.items.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  );

                case "image":
                  return (
                    <figure key={index}>
                      <Image
                        src={block.src}
                        alt={block.alt}
                        width={1200}
                        height={700}
                        sizes="(max-width: 768px) 100vw, 800px"
                      />
                      <figcaption>{block.alt}</figcaption>
                    </figure>
                  );

                default:
                  return null;
              }
            })}

            <div className="blog-end-note">
              <span>—</span>
              <p>
                Preserving Culture. Celebrating Our Heritage.
              </p>
              <strong>Na Lisah Sanskritik Pucha</strong>
            </div>

            <div className="blog-bottom-share">
              <span>Enjoyed reading this article?</span>

              <ShareButton
                title={blog.title}
                description={blog.description}
              />
            </div>

          </article>

          {/* STICKY JOIN SIDEBAR */}
          <aside className="blog-sidebar">

            <div className="blog-join-card">

              <span className="blog-join-label">
                BE PART OF OUR JOURNEY
              </span>

              <div className="blog-join-decoration">
                न: लिस:
              </div>

              <h3>
                Keep Our Heritage
                <span> Alive.</span>
              </h3>

              <p>
                Culture grows stronger when we participate.
                Join Na Lisah and become part of a community
                celebrating Newa heritage, traditions and identity.
              </p>

              <Link
                href="/contact"
                className="blog-join-button"
              >
                Join Our Community
                <span>→</span>
              </Link>

              <div className="blog-join-footer">
                PRESERVING CULTURE. CELEBRATING OUR HERITAGE.
              </div>

            </div>

          </aside>

        </div>
      </section>

      {/* RELATED ARTICLES */}
      {relatedBlogs.length > 0 && (
        <section className="blog-related site-container">

          <div className="blog-related-heading">
            <div>
              <span className="blog-section-label">
                CONTINUE EXPLORING
              </span>

              <h2>More Stories</h2>
            </div>

            <Link href="/blog">
              View All Articles →
            </Link>
          </div>

          <div className="blog-grid">
            {relatedBlogs.map((item) => (
              <BlogCard
                key={item.slug}
                blog={item}
              />
            ))}
          </div>

        </section>
      )}

    </main>
    <Footer></Footer>
    </>
  );
}
