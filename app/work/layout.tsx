// pass-through layout — exists only so app/work/not-found.tsx is scoped to this segment
export default function WorkLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
