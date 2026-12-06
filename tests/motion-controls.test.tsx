import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { PetalStorm } from '../src/motion/PetalStorm';

const motion = vi.hoisted(() => ({
  setup: () => {},
  media: {
    conditions: {} as unknown,
    run: (): (() => void) | undefined => undefined,
  },
  ticker: { add: vi.fn(), remove: vi.fn() },
}));

vi.mock('react', async (original) => ({
  ...(await original<typeof import('react')>()),
  useRef: (current: unknown) => ({ current }),
}));

vi.mock('../src/motion/gsap', () => ({
  MOTION: '(prefers-reduced-motion: no-preference)',
  useGSAP: (setup: () => void) => {
    motion.setup = setup;
  },
  gsap: {
    matchMedia: () => ({
      add: (conditions: unknown, run: typeof motion.media.run) => {
        motion.media = { conditions, run };
      },
      revert() {},
    }),
    ticker: motion.ticker,
  },
  ScrollTrigger: { create: () => ({ isActive: true }) },
}));

beforeEach(() => vi.clearAllMocks());
afterEach(() => vi.unstubAllGlobals());

it('removes the storm drawing callback before rebuilding a still frame for reduced motion', () => {
  let reduced = false;
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: query.includes('reduced-motion') && reduced,
  }));
  vi.stubGlobal('getComputedStyle', () => ({ getPropertyValue: () => 'pink' }));
  vi.stubGlobal('document', { documentElement: {} });
  vi.stubGlobal('Path2D', class {});
  vi.stubGlobal('devicePixelRatio', 1);
  const disconnect = vi.fn();
  vi.stubGlobal(
    'ResizeObserver',
    class {
      observe() {}
      disconnect = disconnect;
    },
  );
  const draw = vi.fn();
  const ctx = {
    clearRect: draw,
    setTransform() {},
    save() {},
    translate() {},
    rotate() {},
    scale() {},
    fill() {},
    restore() {},
  };
  const canvas = { getContext: () => ctx };
  const parent = { addEventListener: vi.fn(), removeEventListener: vi.fn() };
  const storm = PetalStorm({});
  storm.props.ref.current = {
    querySelector: () => canvas,
    clientWidth: 1000,
    clientHeight: 700,
    parentElement: parent,
  };
  motion.setup();
  expect(motion.media.conditions).toEqual({
    reduce: '(prefers-reduced-motion: reduce)',
    motion: '(prefers-reduced-motion: no-preference)',
  });
  const cleanup = motion.media.run();
  const tick = motion.ticker.add.mock.calls[0][0];
  cleanup?.();
  expect(motion.ticker.remove).toHaveBeenCalledWith(tick);
  expect(disconnect).toHaveBeenCalled();
  expect(parent.removeEventListener).toHaveBeenCalled();
  reduced = true;
  vi.clearAllMocks();
  motion.media.run();
  expect(draw).toHaveBeenCalled();
  expect(motion.ticker.add).not.toHaveBeenCalled();
});
