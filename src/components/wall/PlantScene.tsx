/** Simple flat plant illustration. Replaceable later; keep the viewBox and part ids. */
export function PlantScene({ highlight = "roots" }: { highlight?: "roots" | "none" }) {
  return (
    <svg viewBox="0 0 240 240" role="img" aria-label="A plant with a flower, leaves, a stem and roots in the soil" className="block w-full bg-[#F5FEFE]">
      <rect x="0" y="130" width="240" height="110" fill="#8A5A3B" />
      <rect x="0" y="130" width="240" height="8" fill="#6F4529" />
      <g id="roots" stroke="#F2D9B8" strokeWidth="5" strokeLinecap="round" fill="none">
        <path d="M120 134 C118 165 100 180 82 205" />
        <path d="M120 134 C122 170 128 190 126 222" />
        <path d="M120 134 C130 160 160 175 176 200" />
        <path d="M104 168 C92 170 80 168 70 160" />
      </g>
      {highlight === "roots" && (
        <circle cx="124" cy="176" r="62" fill="none" stroke="#FF7A0F" strokeWidth="6" strokeDasharray="2 12" strokeLinecap="round" />
      )}
      <path id="stem" d="M120 132 L120 62" stroke="#2F8F5B" strokeWidth="9" strokeLinecap="round" />
      <g id="leaves" fill="#3FA76B">
        <path d="M120 112 C90 112 68 96 62 74 C88 74 112 88 120 112Z" />
        <path d="M120 96 C150 96 172 80 178 58 C152 58 128 72 120 96Z" />
      </g>
      <g id="flower">
        <g fill="#FF7A0F">
          <circle cx="120" cy="36" r="14" /><circle cx="104" cy="48" r="14" /><circle cx="136" cy="48" r="14" />
          <circle cx="104" cy="28" r="14" /><circle cx="136" cy="28" r="14" />
        </g>
        <circle cx="120" cy="38" r="11" fill="#FFC83D" />
      </g>
    </svg>
  );
}
