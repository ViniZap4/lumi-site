// Motion for the site: the same named springs as the apps
// (docs/DESIGN-LANGUAGE.md §6.1, lumi-web src/lib/motion.ts), copied,
// never imported across repos. CSS gets the sampled `linear()` strings
// from styles/tokens.css; JS-driven travel uses the integrator below.
//
// Rules carried over from the apps:
// - nothing moves unless something happened (a key, a click, the
//   section scrolling into view);
// - the shared rAF loop stops as soon as every spring rests (zero
//   frames at rest);
// - prefers-reduced-motion → no transforms: things jump into place.

export interface SpringParams {
  stiffness: number;
  damping: number;
}

/** The canonical table (spec/vectors/motion/springs.json). */
export const SPRING = {
  snappy: { stiffness: 700, damping: 42 },
  glide: { stiffness: 420, damping: 30 },
  gentle: { stiffness: 260, damping: 30 },
  bouncy: { stiffness: 420, damping: 26 },
  soft: { stiffness: 150, damping: 22 },
} as const satisfies Record<string, SpringParams>;

export type SpringName = keyof typeof SPRING;

export function reducedMotion(): boolean {
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
}

/** A value that travels on a spring. Mass 1, semi-implicit Euler with
 *  ≤ 4 ms sub-steps (frame-rate independent), interruptible: a new
 *  target keeps position and velocity. */
export class Spring {
  x: number;
  v = 0;
  target: number;
  p: SpringParams;
  onFrame: (x: number) => void;

  constructor(x: number, onFrame: (x: number) => void, spring: SpringName = 'glide') {
    this.x = x;
    this.target = x;
    this.p = SPRING[spring];
    this.onFrame = onFrame;
  }

  set(target: number, spring?: SpringName): void {
    if (spring) this.p = SPRING[spring];
    this.target = target;
    if (reducedMotion()) {
      this.x = target;
      this.v = 0;
      this.onFrame(this.x);
      active.delete(this);
      return;
    }
    active.add(this);
    kick();
  }

  jump(x: number): void {
    this.x = this.target = x;
    this.v = 0;
    active.delete(this);
    this.onFrame(x);
  }

  /** Advance dt seconds; true when at rest. */
  step(dt: number): boolean {
    let left = dt;
    while (left > 0) {
      const h = Math.min(left, 0.004);
      const a = -this.p.stiffness * (this.x - this.target) - this.p.damping * this.v;
      this.v += a * h;
      this.x += this.v * h;
      left -= h;
    }
    const rest = Math.abs(this.x - this.target) < 0.01 && Math.abs(this.v) < 0.05;
    if (rest) {
      this.x = this.target;
      this.v = 0;
    }
    this.onFrame(this.x);
    return rest;
  }
}

const active = new Set<Spring>();
let raf = 0;
let last = 0;

function kick(): void {
  if (raf) return;
  last = performance.now();
  raf = requestAnimationFrame(tick);
}

function tick(now: number): void {
  const dt = Math.min(0.064, (now - last) / 1000);
  last = now;
  for (const s of active) if (s.step(dt)) active.delete(s);
  raf = active.size ? requestAnimationFrame(tick) : 0;
}

/** Svelte action: sets `data-inview` while the element is on screen (and
 *  `data-seen` for good after the first time) and
 *  calls `enter` the first time (and every time, if `repeat`). Demos run
 *  only while visible, so offscreen sections cost nothing. */
export function inview(
  node: HTMLElement,
  opts: { enter?: () => void; leave?: () => void; threshold?: number } = {},
) {
  let o = opts;
  if (typeof IntersectionObserver === 'undefined') {
    node.dataset.inview = '';
    node.dataset.seen = '';
    o.enter?.();
    return {};
  }
  const io = new IntersectionObserver(
    ([e]) => {
      if (e.isIntersecting) {
        node.dataset.inview = '';
        node.dataset.seen = '';
        o.enter?.();
      } else if ('inview' in node.dataset) {
        delete node.dataset.inview;
        o.leave?.();
      }
    },
    { threshold: o.threshold ?? 0.35 },
  );
  io.observe(node);
  return {
    update(n: typeof opts) {
      o = n;
    },
    destroy() {
      io.disconnect();
    },
  };
}

/** setTimeout that the caller can cancel as a group (a demo's script). */
export class Timeline {
  private ids: number[] = [];
  at(ms: number, fn: () => void): void {
    this.ids.push(window.setTimeout(fn, ms));
  }
  clear(): void {
    for (const id of this.ids) clearTimeout(id);
    this.ids = [];
  }
}
