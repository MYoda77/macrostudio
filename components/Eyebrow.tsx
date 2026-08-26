import type { ReactNode } from "react";

export default function Eyebrow({ children, blue }: { children: ReactNode; blue?: boolean }) {
  return (
    <span className="eyebrow">
      <span className={`bk${blue ? " b" : ""}`}>[</span> {children}{" "}
      <span className={`bk${blue ? " b" : ""}`}>]</span>
    </span>
  );
}
