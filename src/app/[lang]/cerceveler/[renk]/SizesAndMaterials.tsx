import { FRAME_DEPTH_CM, FRAME_MOULDING_CM, FRAME_SIZES } from "@/lib/frames";

// "Ölçüler ve malzeme" on every frame page: what each size measures from
// the outside, the mat that comes with it, and what the frame is made of
// (the supplier's specs, in our words).

const by = (w: number, h: number) => `${w} × ${h}`;

const MATERIALS: { part: string; desc: string }[] = [
  { part: "Çerçeve ve iç çerçeve", desc: "MDF, üzeri ahşap görünümlü kağıt folyo kaplı." },
  { part: "Ön koruma", desc: "Cam yerine şeffaf polistiren plastik panel." },
  { part: "Paspartu", desc: "Asitsiz (pH nötr) beyaz kağıt." },
  { part: "Bakım", desc: "Kuru bir toz fırçasıyla temizlenir." },
];

const CARD =
  "rounded-[20px] bg-white shadow-[0_2px_8px_rgba(0,0,0,0.04),0_18px_44px_-14px_rgba(0,0,0,0.14)] px-4 py-6 sm:px-6 md:px-10 md:py-10";

export default function SizesAndMaterials() {
  return (
    <section className="mt-section" aria-labelledby="olculer">
      <h2 id="olculer" className="display text-balance text-[32px] md:text-[56px]">
        Ölçüler ve malzeme
      </h2>
      {/* Side by side the two cards stretch to the same height. */}
      <div className="mt-head grid grid-cols-1 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-4 items-stretch">
        <div className={CARD}>
          <table className="w-full text-left text-[13px] sm:text-[14px] md:text-[15px] tabular-nums">
            <thead>
              <tr className="text-text/60 align-bottom">
                <th scope="col" className="pb-3 pr-2 sm:pr-3 font-normal">Görsel (cm)</th>
                <th scope="col" className="pb-3 pr-2 sm:pr-3 font-normal">Dış ölçü (cm)</th>
                <th scope="col" className="pb-3 pr-2 sm:pr-3 font-normal">Paspartulu görsel (cm)</th>
                <th scope="col" className="pb-3 font-normal">Paspartu penceresi (cm)</th>
              </tr>
            </thead>
            <tbody>
              {FRAME_SIZES.map((s) => (
                <tr key={by(s.w, s.h)} className="border-t border-black/[0.07] whitespace-nowrap">
                  <th scope="row" className="py-3 pr-2 sm:pr-3 font-medium">{by(s.w, s.h)}</th>
                  <td className="py-3 pr-2 sm:pr-3">{by(s.w + 2 * FRAME_MOULDING_CM, s.h + 2 * FRAME_MOULDING_CM)}</td>
                  <td className="py-3 pr-2 sm:pr-3">{by(s.mat.w, s.mat.h)}</td>
                  <td className="py-3">{by(s.mat.w - 1, s.mat.h - 1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 text-[14px] leading-relaxed text-text/70">
            Bütün boyutlarda çerçeve derinliği {FRAME_DEPTH_CM} cm. Görseli paspartuyla ya da paspartusuz koyabilirsin;
            paspartusuz kullanımda görsel çerçevenin ölçüsünü tam doldurur.
          </p>
        </div>
        <div className={CARD}>
          <dl className="grid gap-y-4 text-[15px] leading-relaxed">
            {MATERIALS.map((m) => (
              <div key={m.part}>
                <dt className="font-semibold">{m.part}</dt>
                <dd className="text-text/70">{m.desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
