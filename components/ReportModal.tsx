"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Dropdown from "@/components/ui/Dropdown";
import { CloseIcon, UploadCloud, ResizeGrip } from "@/components/icons";
import { cn } from "@/lib/cn";

interface ReportModalProps {
  open: boolean;
  sellerName: string;
  onClose: () => void;
}

const REPORT_REASONS = [
  "Мошенничество",
  "Оскорбления и угрозы",
  "Спам и реклама",
  "Нарушение правил площадки",
  "Другое",
];

const ANIMATION_DURATION_MS = 200;
const MAX_DESCRIPTION_LENGTH = 200;
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;
const ACCEPTED_FILE_TYPES = ["image/jpeg", "image/png"];

const FOCUSABLE_SELECTOR =
  'button, [href], input, textarea, select, [tabindex]:not([tabindex="-1"])';

const DASHED_BORDER = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='100%25' height='100%25' fill='none' rx='8' ry='8' stroke='%239E9DA4' stroke-width='2' stroke-dasharray='8 8'/%3E%3C/svg%3E")`;

export default function ReportModal({
  open,
  sellerName,
  onClose,
}: ReportModalProps) {
  const [render, setRender] = useState(open);
  const [show, setShow] = useState(false);
  const [text, setText] = useState("");
  const [fileName, setFileName] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);

  const dialogRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);

  const reasonFieldId = useId();
  const textFieldId = useId();

  useEffect(() => {
    if (open) {
      setRender(true);
      const raf = requestAnimationFrame(() => setShow(true));
      return () => cancelAnimationFrame(raf);
    }
    setShow(false);
    const timeout = setTimeout(() => {
      setRender(false);
      setText("");
      setFileName(null);
      setFileError(null);
      setDragOver(false);
    }, ANIMATION_DURATION_MS);
    return () => clearTimeout(timeout);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    previouslyFocused.current = document.activeElement as HTMLElement | null;
    const raf = requestAnimationFrame(() => dialogRef.current?.focus());
    return () => {
      cancelAnimationFrame(raf);
      previouslyFocused.current?.focus();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  function handleTrapFocus(e: React.KeyboardEvent) {
    if (e.key !== "Tab" || !dialogRef.current) return;
    const focusable = Array.from(
      dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
    ).filter((el) => !el.hasAttribute("disabled"));
    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const activeElement = document.activeElement;

    if (e.shiftKey && (activeElement === first || activeElement === dialogRef.current)) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function selectFile(file: File | null | undefined) {
    if (!file) return;
    if (!ACCEPTED_FILE_TYPES.includes(file.type)) {
      setFileName(null);
      setFileError("Допустимы только файлы JPEG или PNG");
      return;
    }
    if (file.size > MAX_FILE_SIZE_BYTES) {
      setFileName(null);
      setFileError("Размер файла не должен превышать 5 MB");
      return;
    }
    setFileError(null);
    setFileName(file.name);
  }

  if (!render || typeof document === "undefined") return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        onClick={onClose}
        aria-hidden
        className={cn(
          "absolute inset-0 bg-black/[0.24] backdrop-blur-[4px] transition-opacity duration-200",
          show ? "opacity-100" : "opacity-0"
        )}
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={`Жалоба на ${sellerName}`}
        tabIndex={-1}
        onKeyDown={handleTrapFocus}
        className={cn(
          "relative w-[488px] rounded-2xl border border-line bg-white p-[23px] shadow-[0_16px_32px_-12px_rgba(14,18,27,0.02)] outline-none transition-all duration-200 ease-out",
          show
            ? "translate-y-0 scale-100 opacity-100"
            : "translate-y-2 scale-[0.97] opacity-0"
        )}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть"
          className="absolute -right-16 top-0 flex h-12 w-12 items-center justify-center rounded-lg border border-line bg-white text-[#0E121B] shadow-[0_16px_32px_-12px_rgba(14,18,27,0.02)] transition-colors hover:text-ink max-sm:-top-16 max-sm:right-0"
        >
          <CloseIcon className="h-6 w-6" />
        </button>

        <h2 className="text-xl font-semibold leading-7 text-ink">
          Жалоба на {sellerName}
        </h2>

        <div className="mt-6">
          <label
            htmlFor={reasonFieldId}
            className="mb-1 block text-sm leading-5 text-ink-500"
          >
            Причина жалобы
          </label>
          <Dropdown
            id={reasonFieldId}
            fullWidth
            placeholder="Выберите причину жалобы"
            options={REPORT_REASONS}
            triggerClassName="h-10 text-base leading-6"
            placeholderClassName="text-ink-400"
          />
        </div>

        <div className="mt-4">
          <label
            htmlFor={textFieldId}
            className="mb-1 block text-sm leading-5 text-ink-500"
          >
            Опишите проблему
          </label>
          <div className="h-[110px] rounded-lg border border-line bg-white px-2.5 py-2 shadow-[0_1px_2px_rgba(18,55,105,0.08)] transition-colors focus-within:border-brand">
            <textarea
              id={textFieldId}
              value={text}
              maxLength={MAX_DESCRIPTION_LENGTH}
              onChange={(e) => setText(e.target.value)}
              placeholder="Введите ваш текст"
              className="modal-scroll block h-[72px] w-full resize-none bg-transparent text-base leading-6 text-ink placeholder:text-ink-400 focus:outline-none"
            />
            <div className="mt-1 flex h-[18px] items-center justify-end gap-1.5">
              <span className="text-xs font-medium leading-[18px] text-ink-400">
                {text.length}/{MAX_DESCRIPTION_LENGTH}
              </span>
              <ResizeGrip className="h-3 w-3 shrink-0 text-[#9A9BA3]" />
            </div>
          </div>
        </div>

        <div className="mt-4">
          <span className="mb-1 block text-sm leading-5 text-ink-500">
            Доказательства
          </span>
          <div
            role="button"
            tabIndex={0}
            aria-label="Загрузить файл: выберите файл или перетащите его сюда"
            onClick={() => fileInputRef.current?.click()}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                fileInputRef.current?.click();
              }
            }}
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(false);
              selectFile(e.dataTransfer.files?.[0]);
            }}
            style={dragOver ? undefined : { backgroundImage: DASHED_BORDER }}
            className={cn(
              "flex h-[116px] cursor-pointer flex-col items-center rounded-lg px-[27px] py-4 text-center transition-colors focus:outline-none",
              dragOver && "bg-brand/[0.08] ring-1 ring-brand"
            )}
          >
            <UploadCloud className="h-6 w-6 shrink-0 text-ink" />
            <p className="mt-3 text-base font-medium leading-6 text-ink">
              {fileName ?? "Выберите файл или перетащите его сюда"}
            </p>
            <p
              className={cn(
                "mt-1 text-sm leading-5",
                fileError ? "text-rate-red" : "text-ink-500"
              )}
              role={fileError ? "alert" : undefined}
            >
              {fileError ?? "JPEG или PNG до 5 MB"}
            </p>
            <input
              ref={fileInputRef}
              type="file"
              accept={ACCEPTED_FILE_TYPES.join(",")}
              className="hidden"
              tabIndex={-1}
              onChange={(e) => selectFile(e.target.files?.[0])}
            />
          </div>
        </div>

        <div className="mt-5 flex gap-2">
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-[216px] items-center justify-center rounded-lg bg-white text-base font-medium leading-6 text-ink shadow-btn transition-colors hover:bg-surface-muted"
          >
            Мне нужна поддержка
          </button>
          <button
            type="button"
            className="flex h-10 w-[216px] items-center justify-center rounded-lg bg-brand-cta text-base font-medium leading-6 text-white shadow-cta"
          >
            Пожаловаться
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}