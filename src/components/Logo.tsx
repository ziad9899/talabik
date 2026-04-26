interface LogoProps {
  size?: number;
  withWordmark?: boolean;
  wordmarkClassName?: string;
  className?: string;
}

export function LogoMark({ size = 32, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="0"
        y="0"
        width="40"
        height="40"
        rx="11"
        fill="url(#talabik-grad)"
      />
      <path
        d="M11.5 11.5h17a3 3 0 0 1 3 3v8.5a3 3 0 0 1-3 3h-9.7l-4.6 3.7a.6.6 0 0 1-.97-.47v-3.23h-1.73a3 3 0 0 1-3-3v-8.5a3 3 0 0 1 3-3z"
        fill="white"
      />
      <rect x="13" y="16.4" width="14" height="2.2" rx="1.1" fill="#0F766E" />
      <rect x="13" y="20.4" width="9" height="2.2" rx="1.1" fill="#0F766E" />
      <defs>
        <linearGradient id="talabik-grad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0F766E" />
          <stop offset="1" stopColor="#115E59" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function Logo({
  size = 32,
  withWordmark = false,
  wordmarkClassName = '',
  className = '',
}: LogoProps) {
  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark size={size} />
      {withWordmark && (
        <span
          className={`font-extrabold text-ink-900 tracking-tight leading-none ${wordmarkClassName}`}
          style={{ fontSize: size * 0.55, letterSpacing: '-0.01em' }}
        >
          طلبك
        </span>
      )}
    </div>
  );
}
