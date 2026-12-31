import { animate, stagger } from 'animejs';
import prefersReducedMotion from './prefersReducedMotion';

type Cancelable = { cancel: () => void };

function runPageReveal(root: HTMLElement | null): () => void {
  if (!root || prefersReducedMotion()) {
    return () => {};
  }

  const animations: Cancelable[] = [];
  const introLines = root.querySelectorAll<HTMLElement>('[data-reveal-intro="true"]');
  const rules = root.querySelectorAll<HTMLElement>('[data-reveal-rule="true"]');
  const labels = root.querySelectorAll<HTMLElement>('[data-reveal-label="true"]');
  const dots = root.querySelectorAll<HTMLElement>('[data-reveal-dots="true"]');
  const values = root.querySelectorAll<HTMLElement>('[data-reveal-value="true"]');

  if (introLines.length > 0) {
    animations.push(
      animate(introLines, {
        opacity: [0, 1],
        translateY: [8, 0],
        duration: 420,
        delay: stagger(90),
        ease: 'outCubic',
      }),
    );
  }

  if (rules.length > 0) {
    animations.push(
      animate(rules, {
        scaleX: [0, 1],
        opacity: [0.4, 1],
        duration: 350,
        delay: stagger(60, { start: 80 }),
        ease: 'outCubic',
      }),
    );
  }

  if (labels.length > 0) {
    animations.push(
      animate(labels, {
        opacity: [0, 1],
        duration: 260,
        delay: stagger(18, { start: 100 }),
        ease: 'outCubic',
      }),
    );
  }

  if (dots.length > 0) {
    animations.push(
      animate(dots, {
        scaleX: [0, 1],
        opacity: [0, 1],
        duration: 300,
        delay: stagger(18, { start: 140 }),
        ease: 'outCubic',
      }),
    );
  }

  if (values.length > 0) {
    animations.push(
      animate(values, {
        opacity: [0, 1],
        duration: 260,
        delay: stagger(18, { start: 180 }),
        ease: 'outCubic',
      }),
    );
  }

  return () => {
    for (const anim of animations) {
      anim.cancel();
    }
  };
}

export default runPageReveal;
