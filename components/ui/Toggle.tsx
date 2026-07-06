"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

interface ToggleProps {
  label: React.ReactNode;
  defaultChecked?: boolean;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  className?: string;
}

export default function Toggle({
  label,
  defaultChecked = false,
  checked: controlledChecked,
  onChange,
  className,
}: ToggleProps) {
  const [internalChecked, setInternalChecked] = useState(defaultChecked);

  const isControlled = controlledChecked !== undefined;
  const checked = isControlled ? controlledChecked : internalChecked;

  function toggle() {
    const next = !checked;
    if (!isControlled) setInternalChecked(next);
    onChange?.(next);
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={toggle}
      className={cn("flex select-none items-center gap-2", className)}
    >
      <span className="flex items-center whitespace-nowrap text-sm leading-5 text-ink">
        {label}
      </span>
      <span
        className={cn(
          "relative h-4 w-7 shrink-0 rounded-full transition-colors duration-200",
          checked ? "bg-brand" : "bg-line"
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 h-3 w-3 rounded-full bg-white shadow-knob transition-all duration-200",
            checked ? "left-[14px]" : "left-0.5"
          )}
        />
      </span>
    </button>
  );
}