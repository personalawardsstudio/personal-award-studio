/** Mark matching the Personal Awards Studio butterfly / ribbon icon. */
export function SiteMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden="true"
      className={className}
      fill="none"
    >
      <path
        d="M10 14c2 2 6 8 8 18 1.2 6 2.5 11 6 14"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M38 14c-2 2-6 8-8 18-1.2 6-2.5 11-6 14"
        stroke="currentColor"
        strokeWidth="1.55"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 10c1.5 8 4.5 16 8 24 3.5-8 6.5-16 8-24"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        opacity="0.85"
      />
    </svg>
  );
}
