import { useCallback, useEffect, useRef, useState } from "react";
import { GripVertical } from "lucide-react";
import { useTranslation } from "react-i18next";

type Props = {
  beforeSrc: string;
  afterSrc: string;
  beforeAlt?: string;
  afterAlt?: string;
};

export function BeforeAfter({ beforeSrc, afterSrc, beforeAlt, afterAlt }: Props) {
  const { t } = useTranslation();
  const beforeLabel = beforeAlt ?? t("beforeAfter.before");
  const afterLabel = afterAlt ?? t("beforeAfter.after");
  const containerRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);
  const draggingRef = useRef(false);

  const setFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, pct)));
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!draggingRef.current) return;
      e.preventDefault();
      setFromClientX(e.clientX);
    };
    const onUp = () => { draggingRef.current = false; };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [setFromClientX]);

  const startDrag = (e: React.PointerEvent) => {
    draggingRef.current = true;
    setFromClientX(e.clientX);
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full overflow-hidden rounded-3xl shadow-xl select-none touch-none bg-muted"
      style={{ aspectRatio: "16 / 10" }}
      onPointerDown={startDrag}
    >
      <img src={beforeSrc} alt={beforeLabel} width={1400} height={875} loading="lazy" decoding="async" draggable={false} className="absolute inset-0 h-full w-full object-cover pointer-events-none" />
      <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <img src={afterSrc} alt={afterLabel} width={1400} height={875} loading="lazy" decoding="async" draggable={false} className="absolute inset-0 h-full w-full object-cover" />
      </div>

      <span className="absolute left-3 bottom-3 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white tracking-wide">{beforeLabel}</span>
      <span className="absolute right-3 bottom-3 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground tracking-wide">{afterLabel}</span>

      <div
        className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.1)]"
        style={{ left: `${pos}%`, transform: "translateX(-50%)" }}
      >
        <button
          type="button"
          aria-label="Drag to compare"
          onPointerDown={(e) => { e.stopPropagation(); startDrag(e); }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 grid place-items-center h-11 w-11 rounded-full bg-white shadow-lg ring-1 ring-black/10 cursor-ew-resize"
        >
          <GripVertical className="h-5 w-5 text-primary" />
        </button>
      </div>
    </div>
  );
}
