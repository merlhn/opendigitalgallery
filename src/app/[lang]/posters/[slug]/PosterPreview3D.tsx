"use client";

import { useEffect, useRef, useState } from "react";
import type * as THREE_NS from "three";
import { WOOD_TILE_CM, frameFinish, preloadWoodImages, woodImage } from "./frameFinish";

// Turnable 3D preview of a poster, framed or bare, drawn with WebGL
// (three.js, loaded on demand) so every edge is antialiased at any angle
// and screen density. The framed product is four mitred mouldings with
// real depth, the print set back from the frame face, and a backing board
// behind; a bare print is a thin sheet. Drag to turn it. Under the square
// stage a strip of thumbnails (rendered from the same 3D scene) jumps to
// the front, an angled view, the side and the back.
//
// Until WebGL is ready (and for crawlers / no-JS) a flat front view built
// from the poster <Image> sits in the same place; the 3D view replaces it.

type View = "front" | "angle" | "side" | "back";
const VIEWS: Record<View, { rx: number; ry: number; label: string }> = {
  front: { rx: 0, ry: 0, label: "Önden" },
  angle: { rx: 6, ry: -24, label: "Açılı" },
  side: { rx: 4, ry: -72, label: "Yandan" },
  back: { rx: 6, ry: 160, label: "Arkadan" },
};
const VIEW_KEYS = Object.keys(VIEWS) as View[];

// Fit: the front view fills at most this much of the (square) stage.
const FIT_H = 0.84;
const FIT_W = 0.8;
const CENTER_Y = 0.48; // object centre, as a fraction of stage height
const FOV = 18;
const PAPER = "#FAFAF8";
const PAPER_EDGE = "#EDECE8";
const SHEET_CM = 0.15; // a bare print, drawn just thick enough to read
// Long side of the print texture: about the poster image's own resolution
// (more adds no detail), within 1024–2048. A phone gets a 640px image, so
// it builds and uploads a quarter of the desktop texture.
const texLongPx = (art: HTMLImageElement) =>
  Math.min(2048, Math.max(1024, Math.round(Math.max(art.naturalWidth, art.naturalHeight) * 1.25)));

export type PosterPreview3DProps = {
  /** The poster <Image>; shown flat until the 3D view is ready and used as the texture source. */
  image: React.ReactNode;
  /** Artwork width / height. */
  artAspect: number;
  framed: boolean;
  /** Outer size in cm (frame outside when framed, the sheet otherwise). */
  outerW: number;
  outerH: number;
  mouldingCm: number;
  depthCm: number;
  /** How far the print sits behind the frame face. */
  recessCm: number;
  /** How far the backing board sits inside the frame's back edge. */
  boardInsetCm: number;
  frameColor: string;
  /** Optional mat inside the frame (none on the poster product). */
  matCm?: number;
  matColor?: string;
  label: string;
};

export default function PosterPreview3D(props: PosterPreview3DProps) {
  const { image, framed, outerW, outerH, mouldingCm, frameColor, matCm = 0, matColor = "#FFFFFF", label } = props;
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasHost = useRef<HTMLDivElement | null>(null);
  const imgHost = useRef<HTMLDivElement | null>(null);
  const gl = useRef<GL | null>(null);
  const [ready, setReady] = useState(false);
  const [noGL, setNoGL] = useState(false);
  const thumbs = useRef<(HTMLCanvasElement | null)[]>([]);
  const [view, setView] = useState<View | null>("angle");
  const [dragging, setDragging] = useState(false);
  const target = useRef({ rx: VIEWS.angle.rx, ry: VIEWS.angle.ry });
  const drag = useRef<{ x: number; y: number; rx: number; ry: number } | null>(null);
  const latest = useRef(props);
  useEffect(() => {
    latest.current = props;
  });

  // Build (or rebuild) the object from the latest props.
  const buildRef = useRef(() => {});
  buildRef.current = () => {
    const g = gl.current;
    const img = imgHost.current?.querySelector("img");
    if (!g || !img) return;
    const go = () => {
      if (gl.current !== g) return;
      g.build(latest.current, img).then((ok) => {
        if (!ok) return;
        setReady(true);
        g.snapshot(VIEW_KEYS.map((v) => VIEWS[v]), thumbs.current);
      });
    };
    if (img.complete && img.naturalWidth > 0) go();
    else img.addEventListener("load", go, { once: true });
  };

  // Boot WebGL once: renderer, camera, lights, render loop. three.js is
  // ~190 KB compressed and slow to parse on a phone, so it waits until the
  // poster image has loaded and the browser is idle: the flat view shows
  // the poster first and the 3D view takes over when it is ready.
  useEffect(() => {
    let cancelled = false;
    let cleanup = () => {};
    let cancelIdle = () => {};
    const boot = () => {
      import("three").then((THREE) => {
        if (cancelled || !canvasHost.current || !stageRef.current) return;
        const g = createGL(THREE, canvasHost.current, stageRef.current, target);
        if (!g) {
          setNoGL(true); // no WebGL: the flat view stays, without views
          return;
        }
        gl.current = g;
        cleanup = () => g.dispose();
        buildRef.current();
        preloadWoodImages(); // so picking a wood finish is instant
      });
    };
    const whenIdle = () => {
      if (cancelled) return;
      if ("requestIdleCallback" in window) {
        const id = requestIdleCallback(boot, { timeout: 2000 });
        cancelIdle = () => cancelIdleCallback(id);
      } else {
        const id = setTimeout(boot, 300);
        cancelIdle = () => clearTimeout(id);
      }
    };
    const img = imgHost.current?.querySelector("img");
    if (!img || img.complete) whenIdle();
    else {
      img.addEventListener("load", whenIdle, { once: true });
      img.addEventListener("error", whenIdle, { once: true });
    }
    return () => {
      cancelled = true;
      img?.removeEventListener("load", whenIdle);
      img?.removeEventListener("error", whenIdle);
      cancelIdle();
      cleanup();
      gl.current = null;
    };
  }, []);

  // Rebuild whenever the product changes.
  useEffect(() => {
    buildRef.current();
  }, [framed, outerW, outerH, mouldingCm, props.depthCm, props.recessCm, props.boardInsetCm, frameColor, matCm, matColor, props.artAspect]);

  const onPointerDown = (e: React.PointerEvent) => {
    if ((e.target as HTMLElement).closest("button")) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, rx: target.current.rx, ry: target.current.ry };
    setDragging(true);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    target.current = {
      rx: Math.max(-35, Math.min(35, d.rx + (e.clientY - d.y) * 0.3)),
      ry: d.ry + (e.clientX - d.x) * 0.45,
    };
    gl.current?.wake();
    setView(null);
  };
  const onPointerUp = () => {
    drag.current = null;
    setDragging(false);
  };
  const goTo = (v: View) => {
    // Shortest way round to the preset angle.
    const t = VIEWS[v].ry;
    const turns = Math.round((target.current.ry - t) / 360);
    target.current = { rx: VIEWS[v].rx, ry: t + turns * 360 };
    gl.current?.wake();
    setView(v);
  };

  // Flat front view (before WebGL): same footprint the camera fits.
  const aspect = outerW / outerH;
  const mouldPct = framed ? (mouldingCm / outerW) * 100 : 0;
  const openingW = outerW - 2 * (framed ? mouldingCm : 0);
  const matPct = matCm > 0 ? (matCm / openingW) * 100 : 0;

  return (
    <div>
    {/* Grey stage, like the catalog tiles, so a bare white sheet reads
        against it. */}
    <div data-no-save className="relative aspect-square overflow-hidden rounded-[16px] bg-card">
    <div
      ref={stageRef}
      // pan-y: a vertical swipe on a phone still scrolls the page;
      // horizontal drags turn the poster.
      className={`absolute inset-0 select-none touch-pan-y ${dragging ? "cursor-grabbing" : "cursor-grab"}`}
      style={{ containerType: "size" }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      role="group"
      aria-label={label}
    >
      {/* Contact shadow on the "floor". */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 -translate-x-1/2 rounded-[50%] bg-black/25 blur-xl pointer-events-none"
        style={{
          width: `calc(min(${FIT_W * 100}cqw, ${FIT_H * 100 * aspect}cqh) * 0.85)`,
          height: 20,
          top: `calc(${CENTER_Y * 100}cqh + min(${(FIT_W * 100) / aspect}cqw, ${FIT_H * 100}cqh) / 2 + 14px)`,
        }}
      />
      <div
        ref={imgHost}
        aria-hidden={ready || undefined}
        className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none transition-opacity duration-300"
        style={{
          top: `${CENTER_Y * 100}%`,
          width: `min(${FIT_W * 100}cqw, ${FIT_H * 100 * aspect}cqh)`,
          aspectRatio: `${aspect}`,
          opacity: ready ? 0 : 1,
          padding: `${mouldPct}%`,
          backgroundColor: framed ? frameColor : "transparent",
        }}
      >
        <div
          className="h-full w-full"
          style={{
            padding: `${matPct}%`,
            backgroundColor: matCm > 0 ? matColor : framed ? PAPER : "transparent",
          }}
        >
          {image}
        </div>
      </div>
      {/* A soft shadow from the object's outline (as on the thumbnails),
          so the sheet's edges stand off the stage. */}
      <div
        ref={canvasHost}
        className="absolute inset-0 pointer-events-none [filter:drop-shadow(0_6px_16px_rgba(0,0,0,0.16))]"
        aria-hidden="true"
      />

    </div>
    </div>

    {/* Views: thumbnails of the 3D scene from each preset angle. */}
    {!noGL && (
      <div role="group" aria-label="Görünüm" className="mt-3 flex justify-center gap-2">
        {VIEW_KEYS.map((v, i) => (
          <button
            key={v}
            type="button"
            onClick={() => goTo(v)}
            aria-pressed={view === v}
            aria-label={`${VIEWS[v].label} görünüm`}
            title={VIEWS[v].label}
            className={`h-16 w-16 md:h-[72px] md:w-[72px] overflow-hidden rounded-[10px] bg-card transition-shadow ${
              view === v ? "ring-2 ring-text" : "ring-1 ring-transparent hover:ring-black/20"
            }`}
          >
            <canvas
              ref={(el) => {
                thumbs.current[i] = el;
              }}
              className="block h-full w-full"
            />
          </button>
        ))}
      </div>
    )}
    </div>
  );
}

/* --------------------------------- WebGL --------------------------------- */

type GL = {
  build: (p: PosterPreview3DProps, img: HTMLImageElement) => Promise<boolean>;
  /** Draw the current object from each view into the given canvases. */
  snapshot: (views: { rx: number; ry: number }[], outs: (HTMLCanvasElement | null)[]) => void;
  wake: () => void;
  dispose: () => void;
};

function createGL(
  THREE: typeof THREE_NS,
  host: HTMLDivElement,
  stage: HTMLDivElement,
  target: React.RefObject<{ rx: number; ry: number }>,
): GL | null {
  let renderer: THREE_NS.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  } catch {
    return null;
  }
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor(0x000000, 0);
  renderer.domElement.style.width = "100%";
  renderer.domElement.style.height = "100%";
  renderer.domElement.style.display = "block";
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV, 1, 1, 2000);
  // Light from the upper left, a little in front. It shades the frame and
  // paper edges only; the print itself is unlit. (Intensities are in
  // physical units, where a diffuse surface reflects intensity / π.)
  // A face turned to the light comes out at ~1.0, sides facing away from
  // it at ~0.5, close to how the frames look in studio photos.
  scene.add(new THREE.AmbientLight(0xffffff, 0.5 * Math.PI));
  const sun = new THREE.DirectionalLight(0xffffff, 0.6 * Math.PI);
  sun.position.set(-0.6, 0.8, 1.6);
  scene.add(sun);
  const fill = new THREE.DirectionalLight(0xffffff, 0.12 * Math.PI);
  fill.position.set(0.8, -0.2, -1.4); // so the back isn't flat
  scene.add(fill);

  const group = new THREE.Group();
  scene.add(group);
  const cur = { rx: target.current.rx, ry: target.current.ry };
  let size = { w: 0, h: 0, W: 1, H: 1, D: 1 };
  let raf = 0;
  let disposed = false;
  let buildId = 0;
  const owned: { dispose: () => void }[] = [];
  const maxAniso = renderer.capabilities.getMaxAnisotropy();

  const fit = () => {
    const { w, h, W, H, D } = size;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const s = Math.min((FIT_H * h) / H, (FIT_W * w) / W); // px per cm, front view
    const dist = h / (2 * s * Math.tan(((FOV / 2) * Math.PI) / 180));
    camera.position.set(0, 0, dist + D / 2);
    camera.lookAt(0, 0, 0);
    // Put the object's centre at CENTER_Y of the stage instead of 50%.
    camera.setViewOffset(w, h, 0, (0.5 - CENTER_Y) * h, w, h);
    camera.updateProjectionMatrix();
  };

  const render = () => {
    raf = 0;
    if (disposed) return;
    const t = target.current;
    const k = 0.14;
    cur.rx += (t.rx - cur.rx) * k;
    cur.ry += (t.ry - cur.ry) * k;
    const settled = Math.abs(t.rx - cur.rx) < 0.02 && Math.abs(t.ry - cur.ry) < 0.02;
    if (settled) {
      cur.rx = t.rx;
      cur.ry = t.ry;
    }
    group.rotation.set((cur.rx * Math.PI) / 180, (cur.ry * Math.PI) / 180, 0);
    renderer.render(scene, camera);
    if (!settled) raf = requestAnimationFrame(render);
  };
  const wake = () => {
    if (!raf && !disposed) raf = requestAnimationFrame(render);
  };

  const measure = () => {
    size = { ...size, w: stage.clientWidth, h: stage.clientHeight };
    fit();
  };
  // Measure now, not only when the observer first fires: with the poster
  // image cached, build() can finish before that callback, and snapshot()
  // (which needs the size) would then skip the view thumbnails for good.
  measure();
  const ro = new ResizeObserver(() => {
    measure();
    wake();
  });
  ro.observe(stage);

  const clear = () => {
    group.clear();
    owned.splice(0).forEach((o) => o.dispose());
  };
  const own = <T extends { dispose: () => void }>(o: T): T => {
    owned.push(o);
    return o;
  };
  const tex = (canvas: HTMLCanvasElement | HTMLImageElement, repeat = false) => {
    const t = own(new THREE.CanvasTexture<HTMLCanvasElement | HTMLImageElement>(canvas));
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = maxAniso;
    if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  };
  // Wood: one tile per finish (120 × 15 cm, grain along x). Each moulding
  // gets its own window into it, so the four pieces don't repeat.
  const woodTexture = (tile: HTMLImageElement, along: number, across: number) => {
    const t = tex(tile, true);
    t.repeat.set(1 / WOOD_TILE_CM.along, 1 / WOOD_TILE_CM.across);
    t.offset.set(along, across);
    return t;
  };

  const build = async (p: PosterPreview3DProps, img: HTMLImageElement) => {
    const id = ++buildId;
    const finish = p.framed ? frameFinish(p.frameColor) : undefined;
    const [grain, source] = await Promise.all([
      finish ? woodImage(finish) : undefined,
      loadImage(img.currentSrc || img.src),
    ]);
    if (disposed || id !== buildId || !source) return false;
    clear();

    const W = p.outerW;
    const H = p.outerH;
    const D = p.framed ? p.depthCm : SHEET_CM;
    size = { ...size, W, H, D };

    if (p.framed) {
      const m = p.mouldingCm;
      // Offsets keep each piece's UVs (±L/2 along, ±D/2 across, in cm)
      // inside the tile, away from its wrap seams.
      const windows = [
        [0.5, 0.5],
        [0.38, 0.28],
        [0.62, 0.72],
        [0.45, 0.18],
      ];
      const frameMats = windows.map(([u, v]) =>
        own(
          grain
            ? new THREE.MeshStandardMaterial({ map: woodTexture(grain, u, v), roughness: 0.62, metalness: 0 })
            : new THREE.MeshStandardMaterial({ color: new THREE.Color(p.frameColor), roughness: 0.5, metalness: 0 }),
        ),
      );
      // Four mitred mouldings; each is built lying along x (so the grain
      // runs along it) and turned into place.
      const bar = (L: number) => {
        const s = new THREE.Shape();
        s.moveTo(-L / 2, m / 2);
        s.lineTo(L / 2, m / 2);
        s.lineTo(L / 2 - m, -m / 2);
        s.lineTo(-L / 2 + m, -m / 2);
        s.closePath();
        const bev = Math.min(0.06, m / 8);
        const geo = own(
          new THREE.ExtrudeGeometry(s, {
            depth: D - 2 * bev,
            bevelEnabled: true,
            bevelThickness: bev,
            bevelSize: bev,
            bevelSegments: 2,
            curveSegments: 1,
          }),
        );
        geo.translate(0, 0, -(D - 2 * bev) / 2);
        return geo;
      };
      let piece = 0;
      const place = (geo: THREE_NS.BufferGeometry, x: number, y: number, rz: number) => {
        const mesh = new THREE.Mesh(geo, frameMats[piece++]);
        mesh.position.set(x, y, 0);
        mesh.rotation.z = rz;
        group.add(mesh);
      };
      const hBar = bar(W);
      const vBar = bar(H);
      place(hBar, 0, H / 2 - m / 2, 0);
      place(hBar, 0, -(H / 2 - m / 2), Math.PI);
      place(vBar, -(W / 2 - m / 2), 0, Math.PI / 2);
      place(vBar, W / 2 - m / 2, 0, -Math.PI / 2);

      // Print (with mat or paper), set back from the frame face; it runs a
      // little under the mouldings like a real sheet.
      const ow = W - 2 * m;
      const oh = H - 2 * m;
      const tuck = Math.min(0.3, m / 3);
      const printTex = tex(printCanvas(source, ow + 2 * tuck, oh + 2 * tuck, tuck, p, true));
      const print = new THREE.Mesh(
        own(new THREE.PlaneGeometry(ow + 2 * tuck, oh + 2 * tuck)),
        // Unlit, so the artwork keeps its true colours at every angle;
        // only the frame and paper edges take the light.
        own(new THREE.MeshBasicMaterial({ map: printTex })),
      );
      print.position.z = D / 2 - p.recessCm;
      group.add(print);

      // Backing board with a hanger and turn clips.
      const board = new THREE.Mesh(
        own(new THREE.PlaneGeometry(ow + 2 * tuck, oh + 2 * tuck)),
        own(new THREE.MeshStandardMaterial({ map: tex(boardCanvas(ow + 2 * tuck, oh + 2 * tuck, tuck, p.boardInsetCm)), roughness: 1 })),
      );
      board.rotation.y = Math.PI;
      board.position.z = -D / 2 + p.boardInsetCm;
      group.add(board);
    } else {
      // Unlit front (see the framed print above): the same colours at every angle.
      const front = own(new THREE.MeshBasicMaterial({ map: tex(printCanvas(source, W, H, 0, p, false)) }));
      const edge = own(new THREE.MeshStandardMaterial({ color: new THREE.Color(PAPER_EDGE), roughness: 1 }));
      const back = own(new THREE.MeshStandardMaterial({ color: new THREE.Color("#F3F2EE"), roughness: 1 }));
      group.add(new THREE.Mesh(own(new THREE.BoxGeometry(W, H, D)), [edge, edge, edge, edge, front, back]));
    }

    fit();
    wake();
    return true;
  };

  const dispose = () => {
    disposed = true;
    cancelAnimationFrame(raf);
    ro.disconnect();
    clear();
    renderer.dispose();
    renderer.domElement.remove();
  };

  // Render each view and copy it straight away (the drawing buffer is only
  // valid until the frame is presented), then put the live view back.
  const snapshot = (views: { rx: number; ry: number }[], outs: (HTMLCanvasElement | null)[]) => {
    if (disposed || !size.w || !size.h) return;
    const src = renderer.domElement;
    views.forEach((v, i) => {
      const out = outs[i];
      if (!out) return;
      const px = Math.round(out.clientWidth * Math.min(window.devicePixelRatio || 1, 2));
      if (!px) return;
      out.width = out.height = px;
      group.rotation.set((v.rx * Math.PI) / 180, (v.ry * Math.PI) / 180, 0);
      renderer.render(scene, camera);
      // The stage is square, so the whole frame scales into the thumbnail.
      const side = Math.min(src.width, src.height);
      const ctx = out.getContext("2d")!;
      ctx.clearRect(0, 0, px, px);
      // A soft shadow from the object's outline, so a white sheet (the
      // back of a bare print) still reads on the grey tile.
      ctx.shadowColor = "rgba(0, 0, 0, 0.22)";
      ctx.shadowBlur = px * 0.05;
      ctx.shadowOffsetY = px * 0.015;
      ctx.drawImage(src, (src.width - side) / 2, (src.height - side) / 2, side, side, 0, 0, px, px);
    });
    group.rotation.set((cur.rx * Math.PI) / 180, (cur.ry * Math.PI) / 180, 0);
    renderer.render(scene, camera);
  };

  return { build, snapshot, wake, dispose };
}

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const im = new Image();
    im.decoding = "async";
    im.onload = () => resolve(im);
    im.onerror = () => resolve(null);
    im.src = src;
  });
}

// The print surface: paper (or mat) with the artwork in it, a fine paper
// grain, and — inside a frame — the soft shadow the mouldings cast onto it
// (light from the upper left). In a frame without a mat the artwork fills
// the opening edge to edge, so no paper shows beside it. The poster page
// sizes the opening to the artwork's proportions, so nothing is cropped;
// any other opening would be cropped to fit, centred. Bare prints keep the
// whole artwork.
function printCanvas(
  art: HTMLImageElement,
  wCm: number,
  hCm: number,
  tuckCm: number,
  p: PosterPreview3DProps,
  framed: boolean,
): HTMLCanvasElement {
  const ppc = texLongPx(art) / Math.max(wCm, hCm);
  const c = document.createElement("canvas");
  c.width = Math.round(wCm * ppc);
  c.height = Math.round(hCm * ppc);
  const ctx = c.getContext("2d")!;
  ctx.imageSmoothingQuality = "high";
  const matCm = p.matCm ?? 0;
  ctx.fillStyle = matCm > 0 ? p.matColor ?? "#FFFFFF" : PAPER;
  ctx.fillRect(0, 0, c.width, c.height);

  // Window the artwork sits in (inside the mat, if any).
  const inset = (tuckCm + matCm) * ppc;
  const ww = c.width - 2 * inset;
  const wh = c.height - 2 * inset;
  // Where the artwork lands: the whole window when it covers, else
  // contained (centred) in it.
  const cover = framed && matCm === 0;
  const a = p.artAspect;
  const [aw, ah] = cover ? [ww, wh] : a > ww / wh ? [ww, ww / a] : [wh * a, wh];
  const ax = (c.width - aw) / 2;
  const ay = (c.height - ah) / 2;
  if (cover) {
    // Crop the source, centred, to the window's proportions.
    const sw = art.naturalWidth;
    const sh = art.naturalHeight;
    const [cw, ch] = sw / sh > ww / wh ? [sh * (ww / wh), sh] : [sw, sw / (ww / wh)];
    ctx.drawImage(art, (sw - cw) / 2, (sh - ch) / 2, cw, ch, ax, ay, aw, ah);
  } else {
    ctx.drawImage(art, ax, ay, aw, ah);
  }

  // Paper grain.
  const n = document.createElement("canvas");
  n.width = n.height = 128;
  const nx = n.getContext("2d")!;
  const id = nx.createImageData(128, 128);
  for (let i = 0; i < id.data.length; i += 4) {
    const v = 200 + Math.random() * 55;
    id.data[i] = v;
    id.data[i + 1] = v - 2;
    id.data[i + 2] = v - 5;
    id.data[i + 3] = 255;
  }
  nx.putImageData(id, 0, 0);
  ctx.globalCompositeOperation = "multiply";
  ctx.globalAlpha = 0.12;
  ctx.fillStyle = ctx.createPattern(n, "repeat")!;
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.globalAlpha = 1;

  if (matCm > 0) {
    // Mat window: a thin shadow on the art's top and left edge.
    edgeShade(ctx, ax, ay, aw, ah, ppc, [0.22, 0.16, 0.05, 0.05], 0.35);
  }
  if (framed) {
    const t = tuckCm * ppc;
    // The mouldings' shadow on the print reaches about 1.1 × as far as the
    // print is set back.
    edgeShade(ctx, t, t, c.width - 2 * t, c.height - 2 * t, ppc, [0.3, 0.2, 0.06, 0.06], 1.1 * p.recessCm);
  }
  ctx.globalCompositeOperation = "source-over";
  return c;
}

// Darkens the inside edges of a rectangle: [top, left, right, bottom]
// strengths, fading out over `cm`.
function edgeShade(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  ppc: number,
  [top, left, right, bottom]: number[],
  cm: number,
) {
  const d = cm * ppc;
  const band = (x0: number, y0: number, x1: number, y1: number, a: number, rx: number, ry: number, rw: number, rh: number) => {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    g.addColorStop(0, `rgba(0,0,0,${a})`);
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(rx, ry, rw, rh);
  };
  ctx.globalCompositeOperation = "multiply";
  band(0, y, 0, y + d, top, x, y, w, d);
  band(x, 0, x + d * 0.8, 0, left, x, y, d * 0.8, h);
  band(x + w, 0, x + w - d * 0.4, 0, right, x + w - d * 0.4, y, d * 0.4, h);
  band(0, y + h, 0, y + h - d * 0.4, bottom, x, y + h - d * 0.4, w, d * 0.4);
}

// Kraft backing board seen from behind: hanger near the top, turn clips.
// `tuckCm`: how far the board runs under the mouldings; `insetCm`: how far
// it sits inside the frame's back edge, which sets the shadow the
// mouldings cast on it, so the back reads as deep as the front.
function boardCanvas(wCm: number, hCm: number, tuckCm: number, insetCm: number): HTMLCanvasElement {
  const ppc = 1024 / Math.max(wCm, hCm);
  const c = document.createElement("canvas");
  c.width = Math.round(wCm * ppc);
  c.height = Math.round(hCm * ppc);
  const ctx = c.getContext("2d")!;
  const g = ctx.createLinearGradient(0, 0, c.width, c.height);
  g.addColorStop(0, "#CDB894");
  g.addColorStop(1, "#B49E7A");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, c.width, c.height);
  const hw = c.width * 0.18;
  const hg = ctx.createLinearGradient(0, 0, 0, ppc * 0.8);
  hg.addColorStop(0, "#BDBDBD");
  hg.addColorStop(1, "#727272");
  ctx.fillStyle = hg;
  ctx.fillRect((c.width - hw) / 2, c.height * 0.06, hw, ppc * 0.8);
  ctx.fillStyle = "#6A6A6A";
  const cw = ppc * 2.2;
  const ch = ppc * 0.9;
  for (const fx of [0.2, 0.76]) {
    ctx.fillRect(c.width * fx, 0, cw, ch);
    ctx.fillRect(c.width * fx, c.height - ch, cw, ch);
  }
  for (const fy of [0.3, 0.66]) {
    ctx.fillRect(0, c.height * fy, ch, cw);
    ctx.fillRect(c.width - ch, c.height * fy, ch, cw);
  }
  const t = tuckCm * ppc;
  edgeShade(ctx, t, t, c.width - 2 * t, c.height - 2 * t, ppc, [0.45, 0.4, 0.4, 0.45], 1.1 * insetCm);
  ctx.globalCompositeOperation = "source-over";
  return c;
}
