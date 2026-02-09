interface HeaderProps {
  title: string;
  onBack?: () => void;
  rightAction?: React.ReactNode;
}

export function Header({ title, onBack, rightAction }: HeaderProps) {
  return (
    <header className="flex items-center justify-between px-4 py-3 bg-surface/90 backdrop-blur-md border-b border-glass">
      <div className="w-14">
        {onBack && (
          <button
            onClick={onBack}
            className="flex items-center gap-1 text-text-muted hover:text-text transition-colors text-sm font-medium"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="shrink-0">
              <path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Back
          </button>
        )}
      </div>
      <h1 className="font-display text-base font-medium text-text tracking-tight">{title}</h1>
      <div className="w-14 flex justify-end">{rightAction}</div>
    </header>
  );
}
