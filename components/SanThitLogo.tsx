interface SanThitLogoProps {
  className?: string;
}

export default function SanThitLogo({ className = 'w-10 h-10 shrink-0' }: SanThitLogoProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="29" stroke="#0B2E59" strokeWidth="2.5" />
      <circle cx="32" cy="32" r="24" stroke="#0068B7" strokeWidth="1.2" />
      <path
        d="M32 16C26.5 16 22 20.5 22 26C22 29.7 24 32.9 27 34.6V38H37V34.6C40 32.9 42 29.7 42 26C42 20.5 37.5 16 32 16Z"
        fill="#EAF1FF"
        stroke="#0B2E59"
        strokeWidth="2"
      />
      <path d="M28 42H36M29.5 45.5H34.5" stroke="#0B2E59" strokeWidth="2" strokeLinecap="round" />
      <path d="M18 35C24 40 37 36 47 22" stroke="#38A138" strokeWidth="2.5" strokeLinecap="round" />
      <path
        d="M42.5 22H47.5V27"
        stroke="#38A138"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
