type Props = { size?: number; animated?: boolean; go?: boolean };

export default function BracketMark({ size = 40, animated = false, go = false }: Props) {
  return (
    <svg
      className={`mark ${animated ? "anim" : ""} ${go ? "go" : ""}`}
      width={(size * 140) / 100}
      height={size}
      viewBox="0 0 140 100"
      role="img"
      aria-label="MacroStudio bracketed M mark"
    >
      <g className="brk bl">
        <rect x="4" y="12" width="6" height="76" />
        <rect x="4" y="12" width="20" height="6" />
        <rect x="4" y="82" width="20" height="6" />
      </g>
      <g className="brk br">
        <rect x="130" y="12" width="6" height="76" />
        <rect x="116" y="12" width="20" height="6" />
        <rect x="116" y="82" width="20" height="6" />
      </g>
      <rect className="blk" x="38" y="22" width="16" height="56" />
      <rect className="grn" x="86" y="22" width="16" height="56" />
      <polygon className="vee" points="54,22 70,50 86,22 86,36 70,64 54,36" />
    </svg>
  );
}
