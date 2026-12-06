"use client";

import { useState } from "react";

/** Demo switch in "three steps": flips on click, knob colour follows its state. */
export function ToggleSwitch({ initial, label }: { initial: boolean; label: string }) {
  const [on, setOn] = useState(initial);
  return (
    <button type="button" className="sw" role="switch" aria-checked={on} aria-label={label} onClick={() => setOn(!on)}>
      <span className="k" />
    </button>
  );
}
