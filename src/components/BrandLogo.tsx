interface BrandLogoProps {
  compact?: boolean;
  className?: string;
}

export function BrandLogo({ compact = false, className = '' }: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width={compact ? 28 : 34}
        height={compact ? 28 : 34}
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M22 3 L5 12.8 L22 22.6 L39 12.8 Z M22 6.8 L11.5 12.8 L22 18.8 L32.5 12.8 Z"
          fill="#3478F6"
        />
        <path d="M5 14.8 L20.2 23.6 L20.2 27.6 L5 18.8 Z" fill="#3478F6" />
        <path d="M5 20.8 L20.2 29.6 L20.2 33.6 L5 24.8 Z" fill="#3478F6" />
        <path d="M5 26.8 L20.2 35.6 L20.2 39.6 L5 30.8 Z" fill="#3478F6" />
        <circle cx="9.2" cy="19.3" r="0.95" fill="#080D19" />
        <circle cx="9.2" cy="25.3" r="0.95" fill="#080D19" />
        <circle cx="9.2" cy="31.3" r="0.95" fill="#080D19" />
        <path d="M23.8 23.6 L26.9 21.8 L26.9 37.8 L23.8 39.6 Z" fill="#00D4FF" />
        <path d="M35.9 16.6 L39 14.8 L39 30.8 L35.9 32.6 Z" fill="#00D4FF" />
        <path d="M26.9 21.8 L35.9 29 L35.9 32.6 L26.9 25.4 Z" fill="#3478F6" />
      </svg>
      <span
        className={`font-[family-name:var(--font-display)] font-extrabold tracking-[-0.03em] leading-none ${
          compact ? 'text-[19px]' : 'text-[22px]'
        }`}
      >
        <span className="text-white">Nexus</span>
        <span className="text-[#00D4FF]">VPS</span>
      </span>
    </span>
  );
}
