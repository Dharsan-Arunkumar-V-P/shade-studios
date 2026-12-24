export function CrescentMark({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`crescent-mark ${className}`.trim()}
      viewBox="0 0 32 32"
      fill="none"
    >
      <path
        d="M22.1 4.1a12.7 12.7 0 1 0 5.8 17.4A11.2 11.2 0 0 1 22.1 4.1Z"
        fill="currentColor"
      />
    </svg>
  );
}
