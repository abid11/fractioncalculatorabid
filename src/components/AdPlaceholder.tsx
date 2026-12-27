interface AdPlaceholderProps {
  className?: string;
  compact?: boolean;
}

/**
 * Strictly compliant AdSense placeholder only: labelled dashed box,
 * no third-party ad scripts, client IDs, or fake ads.
 */
export function AdPlaceholder({ className = '', compact = false }: AdPlaceholderProps) {
  return (
    <aside
      aria-label="Advertisement placeholder"
      className={`w-full rounded-md border border-dashed border-[#CBD5E1] bg-[#F1F3F7]/60 flex items-center justify-center text-center ${
        compact ? 'min-h-[72px] py-3 px-4' : 'min-h-[96px] py-5 px-4'
      } ${className}`}
    >
      <span className="text-xs font-medium tracking-wide text-[#6B7280]">Advertisement</span>
    </aside>
  );
}
