import { MARK_FLAME, MARK_VESSEL, WORDMARK_PATH, WORDMARK_WIDTH } from "@/lib/logo-paths";

export function Mark({ className, flame = "var(--flame)" }: { className?: string; flame?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 94" aria-hidden="true">
      <path className="mark-flame" d={MARK_FLAME} fill={flame} />
      <path className="mark-vessel" d={MARK_VESSEL} fill="currentColor" />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox={`0 0 ${WORDMARK_WIDTH} 100`} role="img" aria-label="Candle Craftsman">
      <path d={WORDMARK_PATH} fill="currentColor" />
    </svg>
  );
}
