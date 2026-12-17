type LogoProps = {
  className?: string;
  size?: number;
};

export default function Logo({ className = "", size = 36 }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        role="img"
        aria-label="ICT Training"
      >
        <circle cx="6" cy="7" r="4.2" fill="currentColor" />
        <polygon
          points="22,4 38,4 38,38 2,38 2,24 12,24 12,14 22,14"
          fill="#C8102E"
        />
      </svg>
      <span className="text-[1.35rem] leading-none tracking-tight">
        <span className="font-extrabold">ICT</span>{" "}
        <span className="font-light">Training</span>
      </span>
    </span>
  );
}
