/** Small logo: a ring of 12 dots (the zodiac) around an 8-point star with a golden sun in the middle */
export default function Logo({ size = 36 }: { size?: number }) {
  return (
    <svg className="logo-mark" width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="18.5" fill="#fff8ee" stroke="var(--gold)" strokeWidth="1.5" />
      <g fill="var(--gold-d)">
      <circle cx="20.00" cy="3.80" r="1.1" />
      <circle cx="28.10" cy="5.97" r="1.1" />
      <circle cx="34.03" cy="11.90" r="1.1" />
      <circle cx="36.20" cy="20.00" r="1.1" />
      <circle cx="34.03" cy="28.10" r="1.1" />
      <circle cx="28.10" cy="34.03" r="1.1" />
      <circle cx="20.00" cy="36.20" r="1.1" />
      <circle cx="11.90" cy="34.03" r="1.1" />
      <circle cx="5.97" cy="28.10" r="1.1" />
      <circle cx="3.80" cy="20.00" r="1.1" />
      <circle cx="5.97" cy="11.90" r="1.1" />
      <circle cx="11.90" cy="5.97" r="1.1" />
      </g>
      <polygon points="20.00,9.00 21.76,15.75 27.78,12.22 24.25,18.24 31.00,20.00 24.25,21.76 27.78,27.78 21.76,24.25 20.00,31.00 18.24,24.25 12.22,27.78 15.75,21.76 9.00,20.00 15.75,18.24 12.22,12.22 18.24,15.75" fill="var(--ind)" />
      <circle cx="20" cy="20" r="3.2" fill="var(--gold)" />
    </svg>
  );
}
