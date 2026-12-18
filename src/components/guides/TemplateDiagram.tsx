import { type WallTemplate, templateSize } from "@/lib/wallTemplates";

// The layout drawn to scale: every frame as its outer rectangle with the
// print size inside, on the textured white card the example walls use.
export default function TemplateDiagram({ template, labels = true }: { template: WallTemplate; labels?: boolean }) {
  const { w, h } = templateSize(template);
  // The same 16:10 card for every layout; the layout fills 70 % of the tighter side.
  const scale = Math.min((160 * 0.7) / w, (100 * 0.7) / h);
  const ox = (160 - w * scale) / 2;
  const oy = (100 - h * scale) / 2;
  return (
    <div className="card-paper relative aspect-[16/10] overflow-hidden rounded-[16px]">
      <svg viewBox="0 0 160 100" className="absolute inset-0 h-full w-full" role="img" aria-label={`${template.name}: ${w} × ${h} cm düzen şeması`}>
        {template.pieces.map((p, i) => {
          const x = ox + p.x * scale;
          const y = oy + p.y * scale;
          const pw = p.w * scale;
          const ph = p.h * scale;
          const [a, b] = p.code.split("x");
          return (
            <g key={i}>
              <rect x={x} y={y} width={pw} height={ph} fill="#fff" stroke="#111" strokeWidth={Math.max(0.5, scale)} />
              {labels && (
                <text x={x + pw / 2} y={y + ph / 2} textAnchor="middle" dominantBaseline="central" fontSize={Math.min(3.4, pw / 5)} fill="#111" opacity="0.55">
                  {a} × {b}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
