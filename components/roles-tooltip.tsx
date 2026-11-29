"use client";

import dynamic from "next/dynamic";
import { useEffect, useId, useState, type ReactNode } from "react";
import { Icon } from "./icon";

const GLASS_CLASS = "roles-glass rounded-[calc(var(--spacing)*5)]";

// Liquid Glass (WebGL) is fetched on the first hover or focus, never on page load. Until it
// arrives, and without WebGL2, the same card is plain CSS glass.
const GlassCard = dynamic(() => import("./liquid-glass/glass-card"), {
  ssr: false,
  loading: () => <div className="roles-glass roles-glass-css" />,
});

/** Roles line with a glass tooltip on hover or keyboard focus; Escape dismisses it. */
export function RolesTooltip({
  roles,
  title,
  text,
}: {
  roles: string;
  title: string;
  text: string;
}) {
  const id = useId();
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [armed, setArmed] = useState(false);
  const open = (hover || focus) && !dismissed;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDismissed(true);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const content: ReactNode = (
    <>
      <span className="roles-tip-head">
        <Icon name="sparkles" />
        <span className="roles-tip-title">{title}</span>
      </span>
      <span className="roles-tip-text">{text}</span>
    </>
  );

  return (
    <div
      className="roles"
      // touch taps focus the line instead, so a tap does not flash the tooltip on pointer-up
      onPointerEnter={(e) => {
        if (e.pointerType === "touch") return;
        setHover(true);
        setArmed(true);
      }}
      onPointerLeave={() => {
        setHover(false);
        setDismissed(false);
      }}
    >
      <p
        tabIndex={0}
        aria-describedby={id}
        onFocus={() => {
          setFocus(true);
          setArmed(true);
        }}
        onBlur={() => {
          setFocus(false);
          setDismissed(false);
        }}
      >
        {roles}
      </p>
      <div id={id} role="tooltip" className="roles-tip" data-open={open}>
        {armed ? (
          <GlassCard className={GLASS_CLASS}>{content}</GlassCard>
        ) : (
          <div className={`${GLASS_CLASS} roles-glass-css`}>{content}</div>
        )}
      </div>
    </div>
  );
}
