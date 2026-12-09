import Link from "next/link";

interface BrandLogoProps {
  variant?: "light" | "dark";
}

export default function BrandLogo({ variant = "light" }: BrandLogoProps) {
  const isDark = variant === "dark";

  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-2.5 focus:outline-none"
      aria-label="Virgy Syahry Home"
    >
      <svg
        width="30"
        height="24"
        viewBox="0 0 36 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-300 group-hover:scale-105"
      >
        <path
          d="M3 4L10.5 23L18 4"
          stroke={isDark ? "#ffffff" : "#0a0a0a"}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M31.5 7.5C30.3 5.3 28 4.2 25.3 4.2C21.8 4.2 19.6 6.2 19.6 9C19.6 12 22.1 13.1 25.6 14C29.4 14.9 32 16.1 32 19.5C32 22.7 29.3 24.5 25.4 24.5C22.1 24.5 19.6 23 18.4 20.5"
          stroke={isDark ? "#ffffff" : "#0a0a0a"}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <circle cx="32.5" cy="5.5" r="2.2" fill="#22c55e" />
      </svg>

      <span
        className={`text-xs font-bold uppercase tracking-[0.16em] ${
          isDark ? "text-white" : "text-neutral-900"
        }`}
      >
        Virgy Syahry
      </span>
    </Link>
  );
}
