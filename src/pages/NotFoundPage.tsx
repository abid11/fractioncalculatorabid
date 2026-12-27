interface NotFoundPageProps {
  onNavigate: (path: string) => void;
}

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  const handleLink = (path: string, e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-20 sm:px-6 text-center space-y-5">
      <p className="font-mono text-sm font-semibold text-[#1E40AF]">404</p>
      <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#111827]">
        Page not found
      </h1>
      <p className="text-base text-[#4B5563]">
        The page you requested does not exist. Jump back to the fraction calculator or browse our ten step-by-step
        guides.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <a
          href="/"
          onClick={(e) => handleLink('/', e)}
          className="rounded-md bg-[#1E40AF] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1D358F]"
        >
          Go to Calculator
        </a>
        <a
          href="/blog"
          onClick={(e) => handleLink('/blog', e)}
          className="rounded-md border border-[#CBD5E1] bg-white px-5 py-2.5 text-sm font-semibold text-[#111827] hover:bg-[#F1F3F7]"
        >
          Browse Guides
        </a>
      </div>
    </div>
  );
}
