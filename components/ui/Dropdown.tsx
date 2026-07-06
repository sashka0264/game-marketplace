"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown } from "@/components/icons";
import { cn } from "@/lib/cn";

interface DropdownProps {
  variant?: "header" | "select";
  label?: React.ReactNode;
  placeholder?: string;
  options: string[];
  triggerClassName?: string;
  menuAlign?: "left" | "right";
  menuClassName?: string;
  fullWidth?: boolean;
  id?: string;
  value?: string | null;
  onChange?: (value: string) => void;
  placeholderClassName?: string;
}

export default function Dropdown({
  variant = "select",
  label,
  placeholder,
  options,
  triggerClassName,
  menuAlign = "left",
  menuClassName,
  fullWidth = false,
  id,
  value: controlledValue,
  onChange,
  placeholderClassName,
}: DropdownProps) {
  const [open, setOpen] = useState(false);
  const [internalValue, setInternalValue] = useState<string | null>(null);
  const [highlighted, setHighlighted] = useState(-1);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listboxId = useId();

  const isControlled = controlledValue !== undefined;
  const value = isControlled ? controlledValue : internalValue;

  useEffect(() => {
    if (!open) return;
    function onDocMouseDown(e: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
        setHighlighted(-1);
      }
    }
    document.addEventListener("mousedown", onDocMouseDown);
    return () => document.removeEventListener("mousedown", onDocMouseDown);
  }, [open]);

  function openMenu() {
    setOpen(true);
    const currentIndex = value ? options.indexOf(value) : -1;
    setHighlighted(currentIndex === -1 ? 0 : currentIndex);
  }

  function closeMenu(refocusTrigger = false) {
    setOpen(false);
    setHighlighted(-1);
    if (refocusTrigger) triggerRef.current?.focus();
  }

  function select(option: string) {
    if (!isControlled) setInternalValue(option);
    onChange?.(option);
    closeMenu(true);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        if (!open) openMenu();
        else setHighlighted((i) => Math.min(i + 1, options.length - 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        if (!open) openMenu();
        else setHighlighted((i) => Math.max(i - 1, 0));
        break;
      case "Home":
        if (open) {
          e.preventDefault();
          setHighlighted(0);
        }
        break;
      case "End":
        if (open) {
          e.preventDefault();
          setHighlighted(options.length - 1);
        }
        break;
      case "Enter":
      case " ":
        if (open && highlighted >= 0) {
          e.preventDefault();
          select(options[highlighted]);
        }
        break;
      case "Escape":
        if (open) {
          e.preventDefault();
          closeMenu(true);
        }
        break;
      case "Tab":
        if (open) closeMenu();
        break;
    }
  }

  const isHeader = variant === "header";
  const displayText = isHeader ? label : value ?? placeholder;
  const isPlaceholder = !isHeader && value == null;

  const baseTrigger = isHeader
    ? "flex items-center gap-1 text-sm leading-5 text-ink-500 hover:text-ink transition-colors"
    : "flex items-center justify-between gap-2 h-9 rounded-lg border bg-white px-3 text-sm leading-5 shadow-field transition-colors";

  const selectStateClass = isHeader
    ? ""
    : open
      ? "border-brand text-ink"
      : "border-line text-ink hover:border-[#d3d5dd]";

  return (
    <div
      ref={rootRef}
      onKeyDown={handleKeyDown}
      className={cn("relative", fullWidth ? "w-full" : "inline-block")}
    >
      <button
        ref={triggerRef}
        id={id}
        type="button"
        onClick={() => (open ? closeMenu() : openMenu())}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-activedescendant={
          open && highlighted >= 0
            ? `${listboxId}-option-${highlighted}`
            : undefined
        }
        className={cn(
          baseTrigger,
          selectStateClass,
          fullWidth && "w-full",
          triggerClassName
        )}
      >
        <span className={cn("whitespace-nowrap", isPlaceholder && placeholderClassName)}>
          {displayText}
        </span>
        <ChevronDown
          className={cn(
            "h-4 w-4 shrink-0 text-[#666D80] transition-transform duration-200",
            open && "rotate-180"
          )}
        />
      </button>

      <div
        id={listboxId}
        role="listbox"
        className={cn(
          "absolute z-50 mt-2 min-w-full overflow-hidden rounded-[14px] border border-line bg-white p-1.5 shadow-dropdown origin-top transition-all duration-150",
          menuAlign === "right" ? "right-0" : "left-0",
          open
            ? "pointer-events-auto scale-100 opacity-100"
            : "pointer-events-none scale-95 opacity-0",
          menuClassName
        )}
      >
        {options.map((option, index) => {
          const selected = option === value;
          const isHighlighted = index === highlighted;
          return (
            <button
              key={option}
              id={`${listboxId}-option-${index}`}
              type="button"
              role="option"
              tabIndex={-1}
              aria-selected={selected}
              onClick={() => select(option)}
              onMouseEnter={() => setHighlighted(index)}
              className={cn(
                "block w-full whitespace-nowrap rounded-md px-3 py-2 text-left text-sm transition-colors",
                isHighlighted && "bg-surface-muted",
                selected ? "font-medium text-brand" : "text-ink"
              )}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}