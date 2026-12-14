export default function VihaLogoMark({
  className = "h-10 w-auto",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 82"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Viha Enterprises"
      role="img"
    >
      <defs>
        <linearGradient
          id="viha-blue-grad"
          x1="10"
          y1="10"
          x2="110"
          y2="75"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#00AEEF" />
          <stop offset="55%" stopColor="#0077C8" />
          <stop offset="100%" stopColor="#1B3687" />
        </linearGradient>
      </defs>

      {/* Green accent shadow/outline behind V-arm */}
      <path
        d="M8 10H26L44 46C55 28 76 11 112 2V8C78 18 57 35 44 56L8 10Z"
        fill="#8CC63F"
      />
      {/* Main Blue V + sweeping top bar */}
      <path
        d="M6 14H24L44 53C57 31 79 14 112 6V19C82 26 61 43 47 76H29L6 14Z"
        fill="url(#viha-blue-grad)"
      />

      {/* Green accent on middle E bar */}
      <path
        d="M72 41C81 32 95 27 112 26V30C96 31 83 35 74 41H72Z"
        fill="#8CC63F"
      />
      {/* Middle E bar */}
      <path
        d="M69 44C79 34 94 29 112 29V44H69Z"
        fill="url(#viha-blue-grad)"
      />

      {/* Green accent on bottom E bar */}
      <path
        d="M65 56C74 51 90 50 112 50V54C91 54 76 55 67 59L65 56Z"
        fill="#8CC63F"
      />
      {/* Bottom E bar */}
      <path
        d="M57 76C63 60 76 53 112 53V76H57Z"
        fill="url(#viha-blue-grad)"
      />
    </svg>
  );
}
