export default function Loading() {
  return (
    <div className="page" aria-hidden="true">
      <div
        style={{
          padding: "160px 0",
          textAlign: "center",
          fontFamily: "var(--mono)",
          color: "var(--muted)",
        }}
      >
        [ loading… ]
      </div>
    </div>
  );
}
