"use client";

// Adapted from https://smoothui.dev/r/coverflow-carousel.json (see SmoothUI-LICENSE.txt).
import { useCallback, useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform, type MotionValue } from "motion/react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import CustomImage from "../CustomImage";
import { Button } from "@/components/ui/button";
import { usePreferences } from "@/components/providers/PreferencesProvider";

const clampIndex = (index: number, total: number) => Math.max(0, Math.min(index, total - 1));

function railPose(offset: number) {
  const distance = Math.abs(offset);
  return {
    angle: -Math.sign(offset) * Math.min(74, distance * 42),
    opacity: Math.max(0, Math.min(1, (2 - distance) * 2.3)),
    scale: Math.max(.47, 1 - distance * .15),
    x: offset * 40,
    z: -distance * 165,
  };
}

function Slide({ index, src, alt, active, cursor, direction, single }: {
  index: number; src: string; alt: string; active: boolean;
  cursor: MotionValue<number>; direction: number; single: boolean;
}) {
  const pose = useTransform(cursor, value => railPose((index - value) * direction));
  const transform = useTransform(pose, ({ angle, scale, x, z }) =>
    `translate3d(${x}cqw,0,${z}px) rotateY(${angle}deg) scale(${scale})`);
  const opacity = useTransform(pose, value => value.opacity);
  const zIndex = useTransform(pose, value => Math.round(2000 + value.z));
  return (
    <motion.div className="coverflow-slide" style={{ transform, opacity, zIndex }}
      data-slide-active={active} aria-hidden={!active} inert={!active}>
      <CustomImage src={src} alt={alt} fill draggable={false} preload={index === 0}
        sizes={single ? "(max-width: 1023px) 92vw, 680px" : "(max-width: 1023px) 70vw, 520px"}
        className="object-contain" />
    </motion.div>
  );
}

export default function CoverflowCarousel({ images, title }: { images: {src: string; alt: string}[]; title: string }) {
  const { dir, t } = usePreferences();
  const rtl = dir === "rtl";
  const direction = rtl ? -1 : 1;
  const total = images.length;
  const [active, setActive] = useState(0);
  const cursor = useMotionValue(0);
  const reduce = useReducedMotion();
  const region = useRef<HTMLElement>(null);
  const gesture = useRef<{ baseline: number; pixels: number } | null>(null);
  const snap = useCallback((index: number) => {
    cursor.stop();
    if (reduce) cursor.jump(index);
    else animate(cursor, index, { type: "spring", stiffness: 280, damping: 32 });
  }, [cursor, reduce]);

  useEffect(() => {
    snap(active);
    return () => cursor.stop();
  }, [active, cursor, snap]);

  function goTo(index: number) {
    const next = clampIndex(index, total);
    if (next === active) snap(active);
    else setActive(next);
  }

  if (!total) return null;
  const caption = (index: number) => images[index].alt;
  const controls = total > 1 && (
    <div className="flex items-center justify-center gap-4 pt-3">
      <Button size="icon" variant="paper" aria-label={t.aria.previousSlide} disabled={!active}
        onClick={() => goTo(active - 1)}><ArrowLeft className="rtl:rotate-180" /></Button>
      <span aria-live="polite" aria-atomic dir="ltr" className="font-mono text-sm">{active + 1} / {total}</span>
      <Button size="icon" variant="paper" aria-label={t.aria.nextSlide} disabled={active === total - 1}
        onClick={() => goTo(active + 1)}><ArrowRight className="rtl:rotate-180" /></Button>
    </div>
  );

  return (
    <section ref={region} aria-label={title} aria-roledescription={rtl ? "معرض صور" : "carousel"}
      tabIndex={total > 1 ? 0 : undefined} className="min-w-0"
      onKeyDown={event => {
        if (event.key === "Escape" && gesture.current) {
          gesture.current = null;
          snap(active);
        }
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault();
          goTo(active + (event.key === "ArrowRight" ? direction : -direction));
        }
      }}>
      <Dialog.Root>
        <div className="relative isolate overflow-hidden select-none [container-type:inline-size]">
          <motion.div className="coverflow-stage" data-single={total === 1}
            onPanStart={() => {
              if (total < 2) return;
              cursor.stop();
              region.current?.focus({ preventScroll: true });
              gesture.current = { baseline: cursor.get(), pixels: Math.max(100, Math.min(280, (region.current?.clientWidth ?? 220) * .46)) };
            }}
            onPan={(_, info) => {
              const drag = gesture.current;
              if (!drag || reduce) return;
              const relative = Math.max(-1.16, Math.min(1.16, -direction * info.offset.x / drag.pixels));
              const candidate = drag.baseline + relative;
              const edge = clampIndex(candidate, total);
              cursor.set(edge + (candidate - edge) * .2);
            }}
            onPanEnd={(event, info) => {
              const drag = gesture.current;
              if (!drag) return;
              gesture.current = null;
              const intention = info.offset.x + .13 * info.velocity.x;
              if (event.type === "pointercancel" || Math.abs(intention) < drag.pixels * .31) snap(active);
              else goTo(active - direction * Math.sign(intention));
            }}>
            {images.map(({src}, index) => (
              <Slide key={src} src={src} alt={caption(index)} index={index} active={active === index}
                cursor={cursor} direction={direction} single={total === 1} />
            ))}
          </motion.div>
          <Dialog.Trigger asChild>
            <Button size="icon" className="absolute bottom-0 end-0 z-10" aria-label={rtl ? "تكبير الصورة" : "Expand image"}><Expand size={19} /></Button>
          </Dialog.Trigger>
        </div>
        {controls}
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-60 bg-[var(--veil)]" />
          <Dialog.Content dir={dir} aria-describedby={undefined}
            className="fixed inset-2 z-70 flex flex-col bg-background p-3 sm:inset-6">
            <div className="mb-2 flex items-center justify-between gap-2">
              <Dialog.Title className="text-base">{caption(active)}</Dialog.Title>
              <Dialog.Close asChild><Button size="icon" variant="paper" aria-label={rtl ? "إغلاق" : "Close"}><X /></Button></Dialog.Close>
            </div>
            <div className="relative flex-1">
              <CustomImage key={images[active].src} src={images[active].src} alt={caption(active)} fill sizes="100vw" className="object-contain" />
            </div>
            {controls}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
