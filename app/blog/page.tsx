import type { Metadata } from "next";
import Link from "next/link";
import Eyebrow from "@/components/Eyebrow";
import ContactBand from "@/components/ContactBand";
import { POSTS } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Notes",
  description: "Occasional notes from MacroStudio on building products.",
};

export default function BlogPage() {
  return (
    <div className="page">
      <section className="sec" style={{ paddingTop: 64 }}>
        <div className="wrap">
          <div className="sec-head">
            <Eyebrow blue>Notes</Eyebrow>
            <h2>What we&apos;re thinking about.</h2>
            <p>
              Occasional writing on builds, decisions, and the odd lesson
              learned.
            </p>
          </div>
          <div className="blog-list">
            {POSTS.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="blog-item reveal"
              >
                <time dateTime={post.date}>
                  {new Date(post.date).toLocaleDateString("en-GB", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <span className="go">Read →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <ContactBand />
    </div>
  );
}
