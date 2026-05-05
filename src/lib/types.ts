export type WallItem = {
  id: string;
  src: string;
  name?: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  frameColor: string;
  frameWidth: number;
  matColor: string;
  matWidth: number;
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
