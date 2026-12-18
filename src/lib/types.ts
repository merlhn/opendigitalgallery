export type WallItem = {
  id: string;
  // Optional: items without a src are EMPTY FRAMES — they render as a
  // placeholder inside the frame chrome and accept image drops to be
  // filled. Used by the "Add Frame" workflow in PropertiesPanel.
  src?: string;
  name?: string;
  // x, y are the IMAGE (print) top-left position on the wall in cm. The
  // frame extends OUTWARD from the image by `frameWidth` on every side, so
  // the rendered outer rect lives at (x - off, y - off) sized
  // (width + 2·off) × (height + 2·off).
  x: number;
  y: number;
  // Width / height of the IMAGE (print) in cm — what the user actually
  // pays to print. The frame is added OUTSIDE this rect; it never crops
  // into it. The rendered outer rect on the wall is therefore larger than
  // width × height by 2·frameWidth.
  width: number;
  height: number;
  rotation: number;
  // Optional horizontal flip applied via `scaleX(-1)` on the rendered
  // frame. Mirrors content (and the frame chrome) without changing
  // logical dimensions or position.
  flipH?: boolean;
  // One of the four frames we sell (lib/frames.ts), as on the product
  // page: frameWidth is FRAME_MOULDING_CM when framed, 0 for a bare print.
  // There is no mat.
  frameColor: string;
  frameWidth: number;
  // Source-image pixel dimensions, kept on the item so PropertiesPanel can
  // compute effective print DPI (naturalWidth ÷ width × 2.54). Optional
  // because shared imports don't carry pixel size.
  naturalWidth?: number;
  naturalHeight?: number;
};

export type WallSize = {
  width: number;
  height: number;
};
