// src/types.ts

export type VideoFileState = {
  file: File | null;
  url: string | null;
  duration: number | null;
  width: number | null;
  height: number | null;
};

export type PromoTextSettings = {
  code: string;
  fontFamily: string;
  fontSize: number;
  color: string;
  backgroundColor: string;
  backgroundOpacity: number;
  fontWeight: 'normal' | 'bold';
  align: 'left' | 'center' | 'right';
};

export type PromoPosition = {
  xPercent: number;
  yPercent: number;
};

export type PromoTiming = {
  startTime: number;
  duration: number;
};

export type RenderStatus = 'idle' | 'rendering' | 'success' | 'error';
