/** Shared Jyotish Sansar mark, matching the customer dashboard's zodiac-star logo. */
export default function BrandLogo({ size = 40 }: { size?: number }) {
  return <svg className="brand-logo-mark" width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
    <circle cx="20" cy="20" r="18.5" fill="#fff8ee" stroke="#f29d38" strokeWidth="1.5" />
    <g fill="#8a4a07"><circle cx="20" cy="3.8" r="1.1"/><circle cx="28.1" cy="5.97" r="1.1"/><circle cx="34.03" cy="11.9" r="1.1"/><circle cx="36.2" cy="20" r="1.1"/><circle cx="34.03" cy="28.1" r="1.1"/><circle cx="28.1" cy="34.03" r="1.1"/><circle cx="20" cy="36.2" r="1.1"/><circle cx="11.9" cy="34.03" r="1.1"/><circle cx="5.97" cy="28.1" r="1.1"/><circle cx="3.8" cy="20" r="1.1"/><circle cx="5.97" cy="11.9" r="1.1"/><circle cx="11.9" cy="5.97" r="1.1"/></g>
    <polygon points="20,9 21.76,15.75 27.78,12.22 24.25,18.24 31,20 24.25,21.76 27.78,27.78 21.76,24.25 20,31 18.24,24.25 12.22,27.78 15.75,21.76 9,20 15.75,18.24 12.22,12.22 18.24,15.75" fill="#8c1c13"/><circle cx="20" cy="20" r="3.2" fill="#f29d38"/>
  </svg>;
}
