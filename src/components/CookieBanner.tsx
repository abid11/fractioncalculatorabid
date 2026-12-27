interface CookieBannerProps {
  visible: boolean;
  onAccept: () => void;
  onReject: () => void;
  onNavigatePrivacy: () => void;
}

export function CookieBanner({ visible, onAccept, onReject, onNavigatePrivacy }: CookieBannerProps) {
  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[#E2E6EC] bg-[#FFFFFF]/98 backdrop-blur-sm shadow-[0_-4px_20px_rgba(17,24,39,0.06)]"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-2.5 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6 lg:px-8">
        <p className="text-xs leading-relaxed text-[#4B5563] sm:text-sm">
          We store your recent calculation history and this choice locally in your browser. No tracking cookies are
          loaded right now. See our{' '}
          <a
            href="/privacy"
            onClick={(e) => {
              e.preventDefault();
              onNavigatePrivacy();
            }}
            className="font-medium text-[#1E40AF] underline underline-offset-2 hover:text-[#1D358F]"
          >
            Privacy Policy
          </a>
          .
        </p>
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onReject}
            className="rounded-md border border-[#CBD5E1] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#111827] hover:bg-[#F1F3F7] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
          >
            Reject
          </button>
          <button
            type="button"
            onClick={onAccept}
            className="rounded-md bg-[#1E40AF] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1D358F] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E40AF]"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
