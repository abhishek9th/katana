export const EZGIF_FRAME_COUNT = 240;

export function getEzgifFramePath(frameIndex: number): string {
  const clamped = Math.min(Math.max(frameIndex, 1), EZGIF_FRAME_COUNT);
  return `/ezgif-frames/ezgif-frame-${String(clamped).padStart(3, '0')}.jpg`;
}
