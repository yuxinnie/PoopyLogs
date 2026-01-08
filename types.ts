export type ViewState = 'home' | 'timer' | 'log' | 'result' | 'dashboard';

export enum BristolShape {
  HardLumps = 'hard-lumps',
  LumpySausage = 'lumpy-sausage',
  CrackedSausage = 'cracked-sausage',
  SmoothSausage = 'smooth-sausage',
  SoftBlobs = 'soft-blobs',
  Mushy = 'mushy',
  Liquid = 'liquid',
}

export type PoopColor = 'brown' | 'green' | 'yellow' | 'black' | 'red';

export interface LogEntry {
  id: string;
  timestamp: number;
  durationSeconds: number;
  shape: BristolShape;
  color: PoopColor;
  effort: number; // 1-10 slider
}

export interface Fact {
  id: number;
  text: string;
}
