export function ThreadsIcon({ size = 17 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M19 12a7 7 0 1 0-2.05 4.95" />
      <path d="M15.4 11.4c-.3-2.1-1.6-3.4-3.6-3.4-1.7 0-2.9.8-3.4 2.1" />
      <path d="M15.4 11.4c.1 2.9-1.2 4.6-3.5 4.6-1.5 0-2.5-.8-2.5-2 0-1.4 1.3-2.2 3.1-2.2 1.2 0 2.3.3 3.2.8 1.8 1 2.8-.2 2.9-2.2" />
    </svg>
  );
}
