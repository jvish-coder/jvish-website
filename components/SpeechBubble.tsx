export function SpeechBubble({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={`speech-bubble ${className}`}>
      <svg viewBox="0 0 220 92" preserveAspectRatio="none" className="speech-bubble-shape" aria-hidden="true">
        <path
          d="M28 12c18-6 52-8 86-6 28 2 58 6 74 14 10 5 14 14 10 22-4 9-16 14-34 16-8 1-14 3-16 8-3 8-12 16-24 18 4-8 2-14-4-16-28 2-62 0-86-6C18 58 10 48 12 38c2-10 8-18 16-26Z"
          fill="#f7f5f0"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>
      <span className="speech-bubble-text">{children}</span>
    </span>
  );
}
