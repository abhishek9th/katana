import { EZGIF_FRAME_COUNT, getEzgifFramePath } from '@/lib/ezgif-frames';
import { preloadThemeMusic } from '@/lib/theme-music-player';

export function preloadSiteAssets(
  onProgress?: (percent: number) => void
): Promise<void> {
  const framePromises = Array.from({ length: EZGIF_FRAME_COUNT }, (_, index) => {
    const frameNumber = index + 1;

    return new Promise<void>((resolve) => {
      const image = new Image();
      let settled = false;

      const finish = () => {
        if (settled) return;
        settled = true;
        resolve();
      };

      image.onload = finish;
      image.onerror = finish;
      image.src = getEzgifFramePath(frameNumber);

      if (image.complete) {
        finish();
      }
    });
  });

  const audioPromise = preloadThemeMusic();

  const total = framePromises.length + 1;
  let completed = 0;

  const track = (promise: Promise<void>) =>
    promise.then(() => {
      completed += 1;
      onProgress?.(Math.round((completed / total) * 100));
    });

  return Promise.all([...framePromises.map(track), track(audioPromise)]).then(
    () => undefined
  );
}
