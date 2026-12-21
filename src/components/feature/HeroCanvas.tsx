import { useEffect, useRef, useState } from "react";

const HERO_VIDEO =
  "https://public.readdy.ai/ai/video_res/019ef339-c5c9-77d3-a5e9-24fbc714b8a4.mp4";

// Number of frames to extract — more = smoother scrub, but longer prep time
const FRAME_COUNT = 80;

interface HeroCanvasProps {
  /** "section" = セクション内のスクロール量で再生 / "page" = ページスクロールで再生 */
  mode?: "section" | "page";
  /** 抽出するフレーム数。多いほど滑らかだが準備に時間がかかる */
  frameCount?: number;
}

export default function HeroCanvas({ mode = "section", frameCount }: HeroCanvasProps) {
  // スマホはメモリが少ないため、枚数と大きさをおさえる
  const small = window.matchMedia("(max-width: 767px)").matches;
  const totalFrames = Math.max(
    12,
    Math.round((frameCount ?? (mode === "page" ? 48 : FRAME_COUNT)) * (small ? 0.4 : 1)),
  );
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const framesRef = useRef<(ImageBitmap | HTMLCanvasElement)[]>([]);
  const targetIndexRef = useRef(0);
  const currentIndexRef = useRef(0);
  const lastDrawnRef = useRef(-1);
  const rafRef = useRef<number | null>(null);
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  // STEP 1: Preload the video and decode it into an array of image frames.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setFailed(true);
      return undefined;
    }
    let cancelled = false;
    const video = document.createElement("video");
    video.crossOrigin = "anonymous";
    video.muted = true;
    video.playsInline = true;
    video.preload = "auto";

    const closeFrames = () => {
      framesRef.current.forEach((frame) => {
        if (frame instanceof ImageBitmap) frame.close?.();
      });
      framesRef.current = [];
    };

    const init = async () => {
      try {
        const res = await fetch(HERO_VIDEO, { mode: "cors", credentials: "omit" });
        if (!res.ok) throw new Error("video fetch failed");
        if (cancelled) return;
        const blob = await res.blob();
        if (cancelled) return;
        const objectUrl = URL.createObjectURL(blob);
        video.src = objectUrl;

        await new Promise<void>((resolve, reject) => {
          const onMeta = () => {
            video.removeEventListener("loadedmetadata", onMeta);
            video.removeEventListener("error", onErr);
            resolve();
          };
          const onErr = () => {
            video.removeEventListener("loadedmetadata", onMeta);
            video.removeEventListener("error", onErr);
            reject(new Error("metadata failed"));
          };
          video.addEventListener("loadedmetadata", onMeta);
          video.addEventListener("error", onErr);
        });

        if (cancelled) return;
        const { duration, videoWidth, videoHeight } = video;
        if (!duration || !videoWidth || !videoHeight) {
          throw new Error("invalid video dimensions");
        }

        const maxLong = small ? 800 : 1600;
        const scale = Math.min(1, maxLong / Math.max(videoWidth, videoHeight));
        const targetW = Math.round(videoWidth * scale);
        const targetH = Math.round(videoHeight * scale);
        const supportsBitmap = typeof createImageBitmap === "function";

        const captureAt = (time: number) =>
          new Promise<ImageBitmap | HTMLCanvasElement>((resolve, reject) => {
            const onSeeked = async () => {
              video.removeEventListener("seeked", onSeeked);
              try {
                if (supportsBitmap) {
                  const bitmap = await createImageBitmap(video, {
                    resizeWidth: targetW,
                    resizeHeight: targetH,
                    resizeQuality: "medium",
                  });
                  resolve(bitmap);
                } else {
                  const buffer = document.createElement("canvas");
                  buffer.width = targetW;
                  buffer.height = targetH;
                  buffer.getContext("2d")?.drawImage(video, 0, 0, targetW, targetH);
                  resolve(buffer);
                }
              } catch (error) {
                reject(error);
              }
            };
            video.addEventListener("seeked", onSeeked);
            try {
              video.currentTime = Math.min(time, duration - 0.001);
            } catch (error) {
              video.removeEventListener("seeked", onSeeked);
              reject(error);
            }
          });

        const frames: (ImageBitmap | HTMLCanvasElement)[] = [];
        for (let index = 0; index < totalFrames; index += 1) {
          if (cancelled) break;
          const time = (index / (totalFrames - 1)) * duration;
          // eslint-disable-next-line no-await-in-loop
          const frame = await captureAt(time);
          frames.push(frame);
          if (!cancelled) setProgress((index + 1) / totalFrames);
        }

        if (cancelled) {
          frames.forEach((frame) => {
            if (frame instanceof ImageBitmap) frame.close?.();
          });
          URL.revokeObjectURL(objectUrl);
          return;
        }

        framesRef.current = frames;
        URL.revokeObjectURL(objectUrl);
        setReady(true);
      } catch {
        if (!cancelled) setFailed(true);
      }
    };

    init();

    return () => {
      cancelled = true;
      closeFrames();
      try {
        video.src = "";
      } catch {
        /* noop */
      }
    };
  }, [totalFrames, small]);

  // STEP 2: Size the canvas to its display size (devicePixelRatio aware)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      lastDrawnRef.current = -1;
    };

    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  // STEP 3: Scroll → frame index, draw via requestAnimationFrame
  useEffect(() => {
    if (!ready) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const section = canvas.closest("section");
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const computeTarget = () => {
      let ratio = 0;
      if (mode === "page") {
        if (section) {
          // ヒーローが画面から抜けていく途中でアニメーションが終わるようにする
          const rect = section.getBoundingClientRect();
          const range = Math.max(rect.height * 0.58, 180);
          ratio = Math.min(Math.max(-rect.top / range, 0), 1);
        } else {
          const range = Math.max(window.innerHeight, 360);
          ratio = Math.min(Math.max(window.scrollY / range, 0), 1);
        }
      } else if (section) {
        const rect = section.getBoundingClientRect();
        const total = section.offsetHeight - window.innerHeight;
        const scrolled = Math.min(Math.max(-rect.top, 0), Math.max(total, 1));
        ratio = total > 0 ? scrolled / total : 0;
      }
      targetIndexRef.current = ratio * (totalFrames - 1);
    };

    const drawFrame = (index: number) => {
      const frames = framesRef.current;
      if (!frames.length) return;
      const clamped = Math.max(0, Math.min(frames.length - 1, Math.round(index)));
      if (clamped === lastDrawnRef.current) return;
      const frame = frames[clamped];
      if (!frame) return;

      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;
      const frameWidth = (frame as { width: number }).width;
      const frameHeight = (frame as { height: number }).height;
      const cover = Math.max(canvasWidth / frameWidth, canvasHeight / frameHeight);
      const drawWidth = frameWidth * cover;
      const drawHeight = frameHeight * cover;
      const offsetX = (canvasWidth - drawWidth) / 2;
      const offsetY = (canvasHeight - drawHeight) / 2;

      ctx.clearRect(0, 0, canvasWidth, canvasHeight);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ctx.drawImage(frame as any, offsetX, offsetY, drawWidth, drawHeight);
      lastDrawnRef.current = clamped;
    };

    const tick = () => {
      const next =
        currentIndexRef.current + (targetIndexRef.current - currentIndexRef.current) * 0.22;
      currentIndexRef.current = next;
      drawFrame(next);
      rafRef.current = requestAnimationFrame(tick);
    };

    const onScroll = () => computeTarget();
    const onResize = () => computeTarget();

    computeTarget();
    currentIndexRef.current = targetIndexRef.current;
    drawFrame(currentIndexRef.current);
    rafRef.current = requestAnimationFrame(tick);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [ready, mode, totalFrames]);

  return (
    <div className="absolute inset-0" aria-hidden="true">
      <canvas ref={canvasRef} className="pointer-events-none block h-full w-full" />

      {!ready && !failed && (
        <div className="pointer-events-none absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2">
          <div className="h-[2px] w-32 overflow-hidden rounded-full bg-foreground-900/10">
            <div
              className="h-full bg-foreground-900/60 transition-[width] duration-150 ease-out"
              style={{ width: `${Math.round(progress * 100)}%` }}
            />
          </div>
          <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-foreground-500">
            Preparing
          </span>
        </div>
      )}
    </div>
  );
}