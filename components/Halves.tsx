import { CAPS } from "@/lib/projects";

export default function Halves() {
  return (
    <div className="halves reveal">
      {(["design", "dev"] as const).map((k) => {
        const c = CAPS[k];
        return (
          <div className="half" key={k}>
            <span className="tag" style={{ color: c.color }}>
              <span className="swatch" style={{ background: c.swatch }} />
              {c.label}
            </span>
            <h3>{c.heading}</h3>
            <ul className="caplist">
              {c.items.map(([a, b]) => (
                <li key={a}>
                  <span>{a}</span>
                  <span className="k">{b}</span>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
