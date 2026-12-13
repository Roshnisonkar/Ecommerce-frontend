export default function RobotAvatar({ className }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <line x1="32" y1="4" x2="32" y2="11" stroke="rgb(var(--color-primary))" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="32" cy="4" r="3.5" fill="rgb(var(--color-accent-light))" stroke="rgb(var(--color-primary))" strokeWidth="2" />

      <circle cx="9" cy="27" r="4.5" fill="rgb(var(--color-primary))" />
      <circle cx="55" cy="27" r="4.5" fill="rgb(var(--color-primary))" />

      <rect
        x="11"
        y="11"
        width="42"
        height="36"
        rx="15"
        fill="rgb(var(--color-surface))"
        stroke="rgb(var(--color-primary))"
        strokeWidth="2.5"
      />

      <rect x="18" y="21" width="28" height="16" rx="8" fill="rgb(var(--color-primary))" />
      <circle cx="26" cy="29" r="3.2" fill="rgb(var(--color-accent-light))" />
      <circle cx="38" cy="29" r="3.2" fill="rgb(var(--color-accent-light))" />
      <path
        d="M27 34.5c2.8 2 7.2 2 10 0"
        stroke="rgb(var(--color-accent-light))"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      <rect
        x="19"
        y="49"
        width="26"
        height="12"
        rx="6"
        fill="rgb(var(--color-surface))"
        stroke="rgb(var(--color-primary))"
        strokeWidth="2.5"
      />
      <circle cx="32" cy="55" r="2.4" fill="rgb(var(--color-accent))" />
    </svg>
  );
}
