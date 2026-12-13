/** Generic Georgia trade storefront. The sign names a trade, not a company. */
export function FakeBusiness() {
  return (
    <svg viewBox="0 0 120 100" role="img" aria-label="A small heating and air business">
      <rect x="8" y="34" width="104" height="60" rx="3" fill="#121a2e" stroke="#2a3552" />
      <path d="M4 36 L60 8 L116 36 Z" fill="#0f1524" stroke="#2a3552" />
      <rect x="18" y="20" width="84" height="16" rx="2" fill="#0055da" />
      <text x="60" y="31.5" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#f3f1ea" fontFamily="var(--font-display), sans-serif">
        Heating &amp; Air
      </text>
      <rect x="20" y="48" width="34" height="24" rx="2" fill="#1b2742" />
      <rect x="66" y="48" width="34" height="46" rx="2" fill="#1b2742" />
      <circle cx="94" cy="72" r="1.6" fill="#ffd400" />
      <text x="37" y="86" textAnchor="middle" fontSize="6" fill="#8b90a0" fontFamily="var(--font-text), sans-serif">
        Georgia
      </text>
    </svg>
  );
}
