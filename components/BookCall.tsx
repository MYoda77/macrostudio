"use client";

import { useEffect } from "react";
import Cal, { getCalApi } from "@calcom/embed-react";

/**
 * Inline Cal.com booking calendar.
 *
 * The link comes from NEXT_PUBLIC_CAL_LINK (everything after cal.com/), e.g.
 * "macrostudio/intro-call". Create the event type in the Cal.com dashboard first.
 *
 * Defaults to the dark theme with a lime accent, so it sits naturally on the
 * always-dark contact section. Pass theme="light" to reuse it on a light surface.
 */

const CAL_LINK = process.env.NEXT_PUBLIC_CAL_LINK || "macrostudio/intro-call";
const NAMESPACE = "intro-call";

export default function BookCall({
  theme = "dark",
}: {
  theme?: "light" | "dark";
}) {
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const cal = await getCalApi({ namespace: NAMESPACE });
      if (cancelled) return;
      cal("ui", {
        theme,
        cssVarsPerTheme: {
          light: { "cal-brand": "#4478a6" }, // brand blue
          dark: { "cal-brand": "#c2e70e" }, // brand lime
        },
        hideEventTypeDetails: false,
        layout: "month_view",
      });
    })();
    return () => {
      cancelled = true;
    };
  }, [theme]);

  return (
    <div className="cal-embed">
      <Cal
        namespace={NAMESPACE}
        calLink={CAL_LINK}
        style={{ width: "100%", height: "100%", overflow: "scroll" }}
        config={{ layout: "month_view", theme }}
      />
    </div>
  );
}
