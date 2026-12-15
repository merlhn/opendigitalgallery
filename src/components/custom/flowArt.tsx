// Line drawings and icons for the custom request page (/ozel-istek). The
// three step drawings share one artwork motif (red sun over a blue hill) so
// the flow reads as the same design travelling from file to wall.

const INK = "#111111";
const ACCENT = "#1F4BFF";
const RED = "#7A1016";
const MAT = "#F3F2F0";

const line = {
  fill: "none",
  stroke: INK,
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

// The shared artwork: sun + hill inside a w × h box at (x, y).
function Motif({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={MAT} />
      <circle cx={x + w * 0.66} cy={y + h * 0.34} r={Math.min(w, h) * 0.16} fill={RED} />
      <path
        d={`M${x} ${y + h} L${x} ${y + h * 0.72} Q${x + w * 0.3} ${y + h * 0.42} ${x + w * 0.58} ${y + h * 0.7} T${x + w} ${y + h * 0.62} L${x + w} ${y + h} Z`}
        fill={ACCENT}
      />
    </g>
  );
}

function Check({ cx, cy, r = 13 }: { cx: number; cy: number; r?: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={ACCENT} />
      <path
        d={`M${cx - r * 0.4} ${cy + r * 0.02} l${r * 0.28} ${r * 0.3} l${r * 0.52} ${r * 0.6 * -1}`}
        {...line}
        stroke="#fff"
      />
    </g>
  );
}

function Arrow({ d }: { d: string }) {
  return (
    <g>
      <path d={d} {...line} stroke={ACCENT} strokeDasharray="4 5" />
    </g>
  );
}

// Step 1: the form and the design file both go into a WhatsApp chat.
export function StepSendArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 150" className={className} aria-hidden="true">
      {/* form card */}
      <rect x="14" y="34" width="50" height="64" rx="8" {...line} fill="#fff" />
      <path d="M24 48h30M24 58h22" {...line} strokeWidth={1.6} />
      <rect x="24" y="66" width="30" height="8" rx="4" fill={MAT} />
      <rect x="24" y="80" width="30" height="9" rx="4.5" fill={ACCENT} />
      {/* phone */}
      <rect x="88" y="10" width="64" height="130" rx="13" {...line} fill="#fff" />
      <path d="M112 18h16" {...line} strokeWidth={1.6} />
      <rect x="96" y="30" width="38" height="13" rx="6.5" fill={MAT} />
      <rect x="108" y="50" width="36" height="34" rx="6" fill="#fff" stroke={ACCENT} strokeWidth={1.6} />
      <Motif x={112} y={54} w={28} h={26} />
      <rect x="104" y="90" width="40" height="11" rx="5.5" fill={ACCENT} />
      <rect x="96" y="114" width="48" height="16" rx="8" {...line} fill="#fff" strokeWidth={1.6} />
      <circle cx="136" cy="122" r="5" fill={ACCENT} />
      {/* design file */}
      <path d="M178 40h26l12 12v44a6 6 0 0 1-6 6h-32a6 6 0 0 1-6-6V46a6 6 0 0 1 6-6z" {...line} fill="#fff" />
      <path d="M204 40v12h12" {...line} />
      <Motif x={180} y={58} w={30} h={24} />
      <path d="M182 92h22" {...line} strokeWidth={1.6} />
      {/* into the chat */}
      <Arrow d="M66 66 C76 66 78 58 86 58" />
      <Arrow d="M170 70 C162 70 160 66 154 66" />
    </svg>
  );
}

// Step 2: we check the file — crop, size and resolution — and quote.
export function StepPrepareArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 150" className={className} aria-hidden="true">
      {/* artwork with crop marks */}
      <Motif x={88} y={22} w={64} h={92} />
      <rect x="88" y="22" width="64" height="92" {...line} strokeWidth={1.6} />
      <path
        d="M80 22h-6M88 14V8M152 14V8M160 22h6M80 114h-6M88 122v6M152 122v6M160 114h6"
        {...line}
        stroke={ACCENT}
      />
      {/* ruler */}
      <path d="M88 136h64M88 131v10M152 131v10M104 133v6M120 132v8M136 133v6" {...line} strokeWidth={1.6} />
      {/* resolution check */}
      <Check cx={190} cy={44} />
      <rect x="170" y="66" width="44" height="16" rx="8" fill={MAT} />
      <text x="192" y="77.5" textAnchor="middle" fontSize="9" fontWeight="600" fill={INK} fontFamily="Inter, sans-serif">
        150 DPI
      </text>
      {/* price tag */}
      <path d="M22 70l16-16h22a4 4 0 0 1 4 4v24a4 4 0 0 1-4 4H38z" {...line} fill="#fff" />
      <circle cx="34" cy="70" r="3" fill={INK} />
      <path d="M44 66h12M44 74h8" {...line} stroke={ACCENT} />
    </svg>
  );
}

// Step 3: approved, produced, packed and on the wall.
export function StepProduceArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 150" className={className} aria-hidden="true">
      {/* wall + floor */}
      <path d="M12 130h216" {...line} />
      {/* framed poster */}
      <rect x="84" y="14" width="72" height="98" rx="2" fill="#fff" stroke={INK} strokeWidth={5} />
      <Motif x={95} y={26} w={50} h={74} />
      {/* plant */}
      <path d="M30 130l-4-22h24l-4 22z" {...line} fill="#fff" />
      <path d="M38 108c0-14-10-20-16-22M38 108c0-12 8-20 16-22M38 108V82" {...line} stroke={ACCENT} />
      {/* package */}
      <rect x="172" y="94" width="44" height="36" rx="3" {...line} fill="#fff" />
      <path d="M172 104h44M194 94v10" {...line} />
      <path d="M182 116h14" {...line} strokeWidth={1.6} />
      <Check cx={200} cy={44} />
    </svg>
  );
}

/* ---------------------------------- icons ---------------------------------- */

type IconProps = { className?: string };

const icon = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function CameraIcon({ className }: IconProps) {
  return (
    <svg {...icon} className={className}>
      <path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" />
      <circle cx="12" cy="13" r="3.5" />
    </svg>
  );
}

export function PenIcon({ className }: IconProps) {
  return (
    <svg {...icon} className={className}>
      <path d="M4 20l1.5-5L16 4.5a2.1 2.1 0 0 1 3 3L8.5 18z" />
      <path d="M14 6.5l3 3" />
    </svg>
  );
}

export function TypeIcon({ className }: IconProps) {
  return (
    <svg {...icon} className={className}>
      <path d="M4 7V5h16v2M12 5v14M9 19h6" />
    </svg>
  );
}

export function CalendarIcon({ className }: IconProps) {
  return (
    <svg {...icon} className={className}>
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
      <path d="M8.5 14.5h3" />
    </svg>
  );
}

export function FileIcon({ className }: IconProps) {
  return (
    <svg {...icon} className={className}>
      <path d="M7 3h7l5 5v12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" />
      <path d="M14 3v5h5M9 13h6M9 17h4" />
    </svg>
  );
}

export function ArrowIcon({ className }: IconProps) {
  return (
    <svg {...icon} strokeWidth={2} className={className}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
