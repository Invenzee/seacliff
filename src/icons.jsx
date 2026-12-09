const glyphs = {
  spark: (
    <path d="M12 2.5 13.4 8.6 19.5 10 13.4 11.4 12 17.5 10.6 11.4 4.5 10 10.6 8.6 12 2.5Z" fill="currentColor" stroke="none" />
  ),
  doc: (
    <>
      <path d="M7 3.5h7l4 4V20a1.5 1.5 0 0 1-1.5 1.5h-9.5A1.5 1.5 0 0 1 5.5 20V5A1.5 1.5 0 0 1 7 3.5Z" />
      <path d="M14 3.8V8h4.2M8.5 12.5h7M8.5 16h5" />
    </>
  ),
  aperture: (
    <>
      <circle cx="12" cy="12" r="7.2" />
      <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
      <path d="M12 4.8v2.4M12 16.8v2.4M4.8 12h2.4M16.8 12h2.4" />
    </>
  ),
  chart: (
    <>
      <path d="M4 19.5h16" />
      <path d="M7 16V11M12 16V7M17 16v-4" />
    </>
  ),
  megaphone: (
    <>
      <path d="M5 10.5v3.2a2 2 0 0 0 2 2h1.2L14 18.5V5.5L8.2 8.5H7a2 2 0 0 0-2 2Z" />
      <path d="M14 9.2a4 4 0 0 1 0 5.6" />
    </>
  ),
  briefcase: (
    <>
      <rect x="3.5" y="7.5" width="17" height="12" rx="2" />
      <path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5M3.5 12.5h17" />
    </>
  ),
  flag: (
    <>
      <path d="M6 20.5V4" />
      <path d="M6 5.5h10.5l-2 3.2 2 3.3H6" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="9" r="2.4" />
      <circle cx="16" cy="10" r="2" />
      <path d="M4.8 18.2c.6-2.4 2.4-3.6 4.2-3.6s3.6 1.2 4.2 3.6M14 14.8c1.3-.3 2.6.1 3.4 1.1.7.8 1 1.7 1.2 2.5" />
    </>
  ),
  building: (
    <>
      <path d="M5 20.5V6.5L12 3.5l7 3v14" />
      <path d="M9 20.5v-4h6v4M9 9.5h.01M12 9.5h.01M15 9.5h.01M9 13h.01M12 13h.01M15 13h.01" />
    </>
  ),
  screen: (
    <>
      <rect x="3.5" y="4.5" width="17" height="12" rx="2" />
      <path d="M8 19.5h8M12 16.5v3" />
    </>
  ),
  swirl: (
    <path d="M16.5 8.2a5.2 5.2 0 0 0-8.8 2.2 3.6 3.6 0 0 0 4.4 4.5 2.2 2.2 0 0 0 1.3-2.6c-.2-.8-1.1-1.1-1.8-.7" />
  ),
  path: (
    <>
      <circle cx="6" cy="17" r="2" />
      <circle cx="17.5" cy="6.5" r="2" />
      <path d="M8 16.2C10 12 12.5 10 15.6 8.2" />
    </>
  ),
};

export function Icon({ name, className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {glyphs[name]}
    </svg>
  );
}

export function ArrowLink({ href = "#contact", children, tone = "white", className = "", as = "a", type }) {
  const tones = {
    white: "bg-white text-[#002F4C] hover:bg-[#F4F1EA]",
    blue: "bg-[#0D8CFF] text-white hover:bg-[#0a78db]",
  };
  const classes = `btn ${tones[tone] || tones.white} ${className}`;
  const content = (
    <>
      {children}
      <span aria-hidden="true">→</span>
    </>
  );
  if (as === "button") {
    return (
      <button type={type || "button"} className={classes}>
        {content}
      </button>
    );
  }
  return (
    <a href={href} className={classes}>
      {content}
    </a>
  );
}
