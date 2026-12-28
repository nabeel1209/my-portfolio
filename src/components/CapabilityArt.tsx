/** One line drawing per discipline, in the same ink. Violet marks the part that matters. */
const drawings = {
  code: (
    <>
      <rect className="art-line" x="24" y="22" width="224" height="170" rx="12" />
      <path className="art-line" d="M24 48H248" />
      <g className="art-dot">
        <circle cx="40" cy="35" r="3" />
        <circle cx="52" cy="35" r="3" />
        <circle cx="64" cy="35" r="3" />
      </g>
      <rect className="art-key" x="42" y="66" width="104" height="62" rx="7" />
      <path className="art-line" d="M162 74H228M162 90H214M42 146H228M42 162H190" />
      <g className="art-phone">
        <rect className="art-solid" x="226" y="56" width="80" height="150" rx="14" />
        <rect className="art-key" x="238" y="76" width="56" height="42" rx="6" />
        <path className="art-line" d="M238 134H294M238 148H278" />
      </g>
    </>
  ),
  database: (
    <>
      <path className="art-line" d="M126 62C160 62 158 42 192 42M126 90C164 90 156 134 192 134" />
      <path className="art-flow" pathLength="100" d="M126 62C160 62 158 42 192 42" />
      <path className="art-flow" pathLength="100" d="M126 90C164 90 156 134 192 134" />
      <rect className="art-solid" x="24" y="24" width="102" height="122" rx="10" />
      <path className="art-line" d="M24 48H126M38 62H88M38 90H78M38 104H96M38 118H84M38 132H70M38 76H100" />
      <rect className="art-key" x="24" y="24" width="102" height="24" rx="10" />
      <rect className="art-solid" x="192" y="18" width="114" height="66" rx="10" />
      <path className="art-line" d="M206 42H262M206 56H284M206 70H246" />
      <rect className="art-solid" x="192" y="104" width="114" height="66" rx="10" />
      <path className="art-line" d="M206 134H270M206 120H250M206 148H284" />
      <g className="art-key">
        <circle cx="126" cy="62" r="4" />
        <circle cx="126" cy="90" r="4" />
        <circle cx="192" cy="42" r="4" />
        <circle cx="192" cy="134" r="4" />
      </g>
    </>
  ),
  design: (
    <>
      <path className="art-guide" d="M66 8V176M264 8V176M8 60H322M8 124H322" />
      <rect className="art-button" x="66" y="60" width="198" height="64" rx="32" />
      <path className="art-label" d="M122 92H188M196 92H208M202 86L208 92L202 98" />
      <g className="art-handle">
        <rect x="61" y="55" width="10" height="10" />
        <rect x="259" y="55" width="10" height="10" />
        <rect x="61" y="119" width="10" height="10" />
        <rect x="259" y="119" width="10" height="10" />
      </g>
      <path className="art-cursor" d="M236 104L244 134L250 122L263 119Z" />
    </>
  ),
};

export type Drawing = keyof typeof drawings;

export function CapabilityArt({ name }: { name: Drawing }) {
  return (
    <svg
      className={`capability-art art-${name}`}
      viewBox="0 0 330 184"
      aria-hidden="true"
    >
      {drawings[name]}
    </svg>
  );
}
