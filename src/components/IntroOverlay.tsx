import React, { useEffect, useRef, useState } from 'react';
import { createTimeline } from 'animejs';

interface IntroOverlayProps {
  readonly name: string;
  readonly targetNameRef: React.RefObject<HTMLHeadingElement | null>;
  readonly onRevealStart: () => void;
  readonly onComplete: () => void;
}

const IntroOverlay: React.FC<IntroOverlayProps> = ({
  name,
  targetNameRef,
  onRevealStart,
  onComplete,
}) => {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const wordmarkWrapRef = useRef<HTMLDivElement | null>(null);
  const fillTextRef = useRef<HTMLSpanElement | null>(null);
  const percentRef = useRef<HTMLDivElement | null>(null);
  const [percent, setPercent] = useState(0);
  const finishedRef = useRef(false);

  useEffect(() => {
    let cancelled = false;
    let activeTimeline: { cancel: () => void } | null = null;
    let revealTriggered = false;

    const finish = () => {
      if (finishedRef.current || cancelled) {
        return;
      }
      finishedRef.current = true;
      onComplete();
    };

    const start = async () => {
      if (document.fonts && document.fonts.ready) {
        try {
          await document.fonts.ready;
        } catch {
          // Continue even if font readiness rejects.
        }
      }

      if (cancelled || finishedRef.current) {
        return;
      }

      const overlay = overlayRef.current;
      const wrap = wordmarkWrapRef.current;
      const fill = fillTextRef.current;
      const percentEl = percentRef.current;
      const target = targetNameRef.current;

      if (!overlay || !wrap || !fill || !percentEl || !target) {
        onRevealStart();
        finish();
        return;
      }

      const startRect = wrap.getBoundingClientRect();
      const targetRect = target.getBoundingClientRect();

      const scale =
        startRect.height > 0 && targetRect.height > 0
          ? targetRect.height / startRect.height
          : 1;
      const deltaX = targetRect.left - startRect.left;
      const deltaY = targetRect.top - startRect.top;

      const progressState = { value: 0 };

      const tl = createTimeline({
        onComplete: () => {
          finish();
        },
      });

      // 0–150ms: hold muted centered wordmark & counter
      // 150–1250ms: sweep clip-path left-to-right synced with 000%–100%
      tl.add(
        progressState,
        {
          value: 100,
          duration: 1100,
          ease: 'inOutCubic',
          onUpdate: () => {
            const current = Math.round(progressState.value);
            const rightClip = Math.max(0, 100 - progressState.value);
            fill.style.clipPath = `inset(0 ${rightClip}% 0 0)`;
            setPercent(current);
          },
        },
        150,
      );

      // 1250–1400ms: fade out counter
      tl.add(
        percentEl,
        {
          opacity: [1, 0],
          duration: 150,
          ease: 'outQuad',
        },
        1250,
      );

      // 1400–2100ms: FLIP wordmark into measured header position & fade backdrop
      tl.add(
        wrap,
        {
          translateX: [0, deltaX],
          translateY: [0, deltaY],
          scale: [1, scale],
          duration: 700,
          ease: 'inOutCubic',
        },
        1400,
      );

      tl.add(
        overlay,
        {
          backgroundColor: 'rgba(0, 0, 0, 0)',
          duration: 420,
          ease: 'outCubic',
          onBegin: () => {
            if (!revealTriggered) {
              revealTriggered = true;
              onRevealStart();
            }
          },
        },
        1750,
      );

      activeTimeline = tl;
    };

    void start();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (activeTimeline) {
          activeTimeline.cancel();
        }
        onRevealStart();
        finish();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      cancelled = true;
      window.removeEventListener('keydown', handleKeyDown);
      if (activeTimeline) {
        activeTimeline.cancel();
      }
    };
  }, [onComplete, onRevealStart, targetNameRef]);

  const handleSkip = () => {
    if (finishedRef.current) {
      return;
    }
    finishedRef.current = true;
    onRevealStart();
    onComplete();
  };

  return (
    <div
      ref={overlayRef}
      className="intro-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio introduction"
    >
      <div ref={wordmarkWrapRef} className="intro-wordmark-wrap">
        <span className="intro-wordmark intro-wordmark--muted" aria-hidden="true">
          {name}
        </span>
        <span ref={fillTextRef} className="intro-wordmark intro-wordmark--fill">
          {name}
        </span>
      </div>

      <div ref={percentRef} className="intro-percent" aria-live="off">
        {String(percent).padStart(3, '0')}%
      </div>

      <button type="button" className="intro-skip" onClick={handleSkip}>
        Skip intro
      </button>
    </div>
  );
};

export default IntroOverlay;
