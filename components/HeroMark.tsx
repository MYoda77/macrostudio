"use client";

import { useEffect, useState } from "react";
import BracketMark from "./BracketMark";

export default function HeroMark({ size = 128 }: { size?: number }) {
  const [go, setGo] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setGo(true), 140);
    return () => clearTimeout(t);
  }, []);
  return <BracketMark size={size} animated go={go} />;
}
