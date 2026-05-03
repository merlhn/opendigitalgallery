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
};

export type WallSize = {
  width: number;
  height: number;
};
