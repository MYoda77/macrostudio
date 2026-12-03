import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Eyebrow from "@/components/Eyebrow";
import ContactBand from "@/components/ContactBand";
import { POSTS, getPost } from "@/lib/posts";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Post not found" };
  return { title: post.title, description: post.excerpt };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <div className="page">
      <section className="proj-hero">
        <div className="wrap">
          <Link className="back" href="/blog">
            ← All notes
          </Link>
          <Eyebrow blue>Notes</Eyebrow>
          <h1>{post.title}</h1>
          <time dateTime={post.date} className="tl">
            {new Date(post.date).toLocaleDateString("en-GB", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </time>

          <div className="proj-body">
            {post.body.map((para, i) => (
              <p key={i} className="reveal">
                {para}
              </p>
            ))}
          </div>
        </div>
      </section>
      <ContactBand />
    </div>
  );
}
