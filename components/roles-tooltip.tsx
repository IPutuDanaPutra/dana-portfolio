"use client";

import { useEffect, useId, useState } from "react";
import { Icon } from "./icon";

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
  const open = (hover || focus) && !dismissed;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDismissed(true);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div
      className="roles"
      // touch taps focus the line instead, so a tap does not flash the tooltip on pointer-up
      onPointerEnter={(e) => e.pointerType !== "touch" && setHover(true)}
      onPointerLeave={() => {
        setHover(false);
        setDismissed(false);
      }}
    >
      <p
        tabIndex={0}
        aria-describedby={id}
        onFocus={() => setFocus(true)}
        onBlur={() => {
          setFocus(false);
          setDismissed(false);
        }}
      >
        {roles}
      </p>
      <div id={id} role="tooltip" className="roles-tip" data-open={open}>
        <span className="roles-tip-head">
          <Icon name="sparkles" />
          <span className="roles-tip-title">{title}</span>
        </span>
        <span className="roles-tip-text">{text}</span>
      </div>
    </div>
  );
}
