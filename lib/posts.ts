export type Post = {
  slug: string;
  title: string;
  date: string; // ISO date
  excerpt: string;
  body: string[]; // paragraphs
};

// EDIT: placeholder post so the /blog route has something to render — replace with
// real writing before launch, or delete this entry (and unlink /blog) if you'd
// rather launch without a blog for now.
export const POSTS: Post[] = [
  {
    slug: "hello-world",
    title: "Why design and development live in the same room here",
    date: "2026-01-01",
    excerpt:
      "A short note on why MacroStudio doesn't split design and engineering across a handoff.",
    body: [
      "Most studios specialise in one half of a product and hand the other half off — design goes one way, engineering goes another, and something gets lost in the gap between them.",
      "MacroStudio exists because that gap is usually where the actual product quality leaks out. A design token and the database schema underneath it are easier to get right when the same person is deciding both.",
      "This is the first post on what will be occasional notes about builds, decisions, and the odd lesson learned the hard way.",
    ],
  },
];

export function getPost(slug: string): Post | undefined {
  return POSTS.find((p) => p.slug === slug);
}
