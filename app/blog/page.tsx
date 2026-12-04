
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import BlogCard from "@/components/blog/BlogCard";
import { blogs } from "@/data/blogs";
import { Search } from "lucide-react";
import Navbar from "@/components/Navbar";

export default function BlogPage() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const categories = [
    "All",
    ...Array.from(
      new Set(blogs.map((blog) => blog.category))
    ),
  ];

  const filteredBlogs = useMemo(() => {
    return blogs.filter((blog) => {
      const matchesCategory =
        category === "All" || blog.category === category;

      const term = search.toLowerCase();

      const matchesSearch =
        blog.title.toLowerCase().includes(term) ||
        blog.description.toLowerCase().includes(term) ||
        blog.category.toLowerCase().includes(term);

      return matchesCategory && matchesSearch;
    });
  }, [category, search]);

  return (
    <>
    <Navbar></Navbar>
    <main className="blog-page">

      {/* BLOG HERO */}
      <section className="blog-page-hero">
        <div className="site-container">

          <span className="blog-section-label">
            STORIES OF OUR HERITAGE
          </span>

          <h1>
            Stories That Keep
            <span> Culture Alive.</span>
          </h1>

          <p>
            Explore stories, traditions, cultural knowledge
            and experiences that celebrate our Newa heritage.
          </p>

          <div className="blog-search">
            <Search size={19} />

            <input
              type="search"
              placeholder="Search stories..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

        </div>
      </section>

      {/* BLOG LIST */}
      <section className="blog-list-section site-container">

        <div className="blog-list-top">
          <div>
            <span className="blog-section-label">
              EXPLORE OUR JOURNAL
            </span>

            <h2>Latest Stories</h2>
          </div>

          <span className="blog-count">
            {filteredBlogs.length} ARTICLES
          </span>
        </div>

        {/* CATEGORY FILTER */}
        <div className="blog-filters">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={
                category === item
                  ? "blog-filter active"
                  : "blog-filter"
              }
            >
              {item}
            </button>
          ))}
        </div>

        {/* BLOG GRID */}
        {filteredBlogs.length > 0 ? (
          <div className="blog-grid">
            {filteredBlogs.map((blog) => (
              <BlogCard
                key={blog.slug}
                blog={blog}
              />
            ))}
          </div>
        ) : (
          <div className="blog-empty">
            <h3>No stories found.</h3>
            <p>Try searching for something else.</p>

            <button
              onClick={() => {
                setSearch("");
                setCategory("All");
              }}
            >
              Clear Filters
            </button>
          </div>
        )}

      </section>

      {/* COMMUNITY CTA */}
      <section className="blog-community">
        <div className="site-container">
          <span className="blog-section-label">
            BE PART OF OUR COMMUNITY
          </span>

          <h2>
            Our Heritage.
            <span> Our Responsibility.</span>
          </h2>

          <p>
            Help us preserve, celebrate and share the
            traditions that shape our identity.
          </p>

          <Link
            href="/contact"
            className="blog-join-button"
          >
            Join Our Community →
          </Link>
        </div>
      </section>

    </main>
    </>
  );
}
