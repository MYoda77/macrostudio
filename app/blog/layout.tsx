// pass-through layout — exists only so app/blog/not-found.tsx is scoped to this segment
export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
