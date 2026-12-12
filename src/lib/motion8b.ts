// React-safe port of the 8B HTML template inline motion kit (data-8b-part="8b").
// Runs only when prefers-reduced-motion: no-preference and CSS scroll-driven animations + sibling-index() are supported.

declare global {
  interface Window {
    motionReady?: Promise<void>;
    motion8bWheel?: { stop: () => void; start: () => void };
  }
}

export function initMotion8b(options: { enableWheel?: boolean } = {}): () => void {
  const { enableWheel = true } = options;
  const root = document.documentElement;
  const live =
    window.matchMedia('(prefers-reduced-motion: no-preference)').matches &&
    CSS.supports('animation-timeline: view()') &&
    CSS.supports('order: sibling-index()');

  if (live) {
    root.setAttribute('data-8b-live', '');
  }

  const cleanups: Array<() => void> = [];
  const measures = new Set<() => void>();
  let queued = false;
  let disposed = false;

  const guard = (name: string, fn: () => void) => {
    try {
      fn();
    } catch (error) {
      console.error(`[8b] ${name} failed`, error);
    }
  };

  const measure = (fn: () => void) => {
    measures.add(fn);
    guard('measure', fn);
  };

  const remeasure = () => {
    if (disposed || queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      if (disposed) return;
      measures.forEach((fn) => guard('measure', fn));
    });
  };

  const box = (element: Element) => {
    if (!(element instanceof HTMLElement)) {
      const r = element.getBoundingClientRect();
      return { x: r.left + window.scrollX, y: r.top + window.scrollY, w: r.width, h: r.height };
    }
    let x = 0;
    let y = 0;
    let node: HTMLElement | null = element;
    while (node) {
      x += node.offsetLeft;
      y += node.offsetTop;
      node = node.offsetParent as HTMLElement | null;
    }
    return { x, y, w: element.offsetWidth, h: element.offsetHeight };
  };

  // Fallback --i / --n assignment for [data-8b-items]
  measure(() => {
    document.querySelectorAll('[data-8b-items]').forEach((group) => {
      const children = Array.from(group.children) as HTMLElement[];
      children.forEach((child, index) => {
        child.style.setProperty('--i', String(index));
        child.style.setProperty('--n', String(children.length));
      });
    });
  });

  // Measure [data-8b-box] elements and write CSS custom properties
  guard('box', () => {
    const boxes = Array.from(document.querySelectorAll('[data-8b-box]'));
    measure(() => {
      const writes: Array<[HTMLElement, string, string]> = [
        [root, '--doc-h', `${root.scrollHeight}px`]
      ];
      const bases = new Map<Element, { x: number; y: number; w: number; h: number }>();

      for (const element of boxes) {
        const section = element.closest('[data-8b-section]') || root;
        if (!bases.has(section)) bases.set(section, box(section));
        const own = box(element);
        const base = bases.get(section)!;
        const values: Record<string, number> = {
          x: own.x - base.x,
          y: own.y - base.y,
          px: own.x,
          py: own.y,
          w: own.w,
          h: own.h,
          cw: element.clientWidth,
          ch: element.clientHeight,
          sw: element.scrollWidth,
          sh: element.scrollHeight
        };

        const attr = element.getAttribute('data-8b-box') || '';
        for (const token of attr.trim().split(/\s+/)) {
          if (!token) continue;
          const [name, where] = token.split('@');
          const target = (
            where === 'section' ? section : where === 'html' ? root : element
          ) as HTMLElement;
          for (const [key, value] of Object.entries(values)) {
            const rounded = Math.round(value * 100) / 100;
            writes.push(
              [target, `--${name}-${key}`, `${rounded}px`],
              [target, `--${name}-${key}-n`, String(rounded)]
            );
          }
        }
      }

      for (const [target, name, value] of writes) {
        target.style.setProperty(name, value);
      }
    });
  });

  const resizeObserver = new ResizeObserver(remeasure);
  resizeObserver.observe(document.body);
  document.querySelectorAll('[data-8b-box]').forEach((el) => resizeObserver.observe(el));
  requestAnimationFrame(remeasure);
  cleanups.push(() => resizeObserver.disconnect());

  document.fonts.ready.then(remeasure);
  window.addEventListener('load', remeasure);
  window.addEventListener('resize', remeasure, { passive: true });
  cleanups.push(() => {
    window.removeEventListener('load', remeasure);
    window.removeEventListener('resize', remeasure);
  });

  // Smooth wheel scrolling (only when live and fine pointer)
  if (live && enableWheel && window.matchMedia('(pointer: fine)').matches) {
    guard('wheel', () => {
      let target = window.scrollY;
      let current = window.scrollY;
      let last = 0;
      let running = false;
      let paused = false;
      let rafId = 0;

      const inner = (node: EventTarget | null, dy: number) => {
        let el = node instanceof HTMLElement ? node : null;
        for (; el && el !== document.body && el !== root; el = el.parentElement) {
          if (!/(auto|scroll)/.test(getComputedStyle(el).overflowY) || el.scrollHeight <= el.clientHeight) {
            continue;
          }
          if (dy > 0 ? el.scrollTop + el.clientHeight < el.scrollHeight - 1 : el.scrollTop > 0) {
            return true;
          }
        }
        return false;
      };

      const step = (now: number) => {
        if (disposed || paused) {
          running = false;
          return;
        }
        current += (target - current) * (1 - Math.exp(-5.3 * Math.min(0.05, (now - last) / 1000)));
        last = now;
        if (Math.abs(target - current) < 0.5) current = target;
        window.scrollTo({ top: current, behavior: 'instant' as ScrollBehavior });
        if (current !== target) {
          rafId = requestAnimationFrame(step);
        } else {
          running = false;
        }
      };

      const onWheel = (event: WheelEvent) => {
        if (
          paused ||
          event.ctrlKey ||
          document.querySelector('#navigation[data-open], :popover-open') ||
          Math.abs(event.deltaX) > Math.abs(event.deltaY) ||
          inner(event.target, event.deltaY)
        ) {
          return;
        }
        event.preventDefault();
        if (!running) {
          target = current = window.scrollY;
        }
        const unit = event.deltaMode === 1 ? 40 : event.deltaMode === 2 ? window.innerHeight : 1;
        target = Math.max(
          0,
          Math.min(root.scrollHeight - window.innerHeight, target + event.deltaY * unit * 0.95)
        );
        if (!running) {
          running = true;
          last = performance.now();
          rafId = requestAnimationFrame(step);
        }
      };

      window.addEventListener('wheel', onWheel, { passive: false });
      window.motion8bWheel = {
        stop: () => {
          paused = true;
          running = false;
          if (rafId) cancelAnimationFrame(rafId);
        },
        start: () => {
          paused = false;
        }
      };

      cleanups.push(() => {
        window.removeEventListener('wheel', onWheel);
        if (rafId) cancelAnimationFrame(rafId);
        delete window.motion8bWheel;
      });
    });
  }

  // Reveal elements with [data-8b-motion]
  if (live) {
    guard('enter', () => {
      const at = (element: Element) => {
        const own = parseFloat(element.getAttribute('data-8b-enter') || '');
        return own >= 0 && own <= 100 ? own / 100 : 0.88;
      };
      let pending = Array.from(document.querySelectorAll('[data-8b-motion]')).map((element) => ({
        element,
        y: 0,
        at: at(element),
        back: /\btoggle\b/.test(element.getAttribute('data-8b-enter') || '')
      }));
      let checking = false;
      const check = () => {
        checking = false;
        if (disposed) return;
        pending = pending.filter((item) => {
          const out = item.y >= window.scrollY + window.innerHeight * item.at;
          item.element.classList.toggle('is-in', !out);
          return out || item.back;
        });
      };
      const queue = () => {
        if (!checking && !disposed) {
          checking = true;
          requestAnimationFrame(check);
        }
      };
      measure(() => {
        pending.forEach((item) => {
          item.y = box(item.element).y;
        });
        queue();
      });
      window.addEventListener('scroll', queue, { passive: true });
      cleanups.push(() => window.removeEventListener('scroll', queue));
    });

    // Pause infinite loop animations when offscreen
    guard('loops', () => {
      const sheet = new CSSStyleSheet();
      sheet.replaceSync(
        '[data-8b-off],[data-8b-off]::before,[data-8b-off]::after{animation-play-state:paused!important}'
      );
      if (!document.adoptedStyleSheets.some((s) => s === sheet)) {
        document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
      }

      const seen = new Set<Element>();
      const loops = new Map<Element, Element>();
      const started = new Set<Element>();
      let looking = false;

      const watch = new IntersectionObserver((entries) => {
        entries.forEach((entry) =>
          entry.isIntersecting ? seen.add(entry.target) : seen.delete(entry.target)
        );
        loops.forEach((section, element) =>
          element.toggleAttribute('data-8b-off', !seen.has(element) && !seen.has(section))
        );
      });

      const look = (animations: Animation[]) =>
        animations.forEach((animation) => {
          const effect = animation.effect as KeyframeEffect | null;
          const element = effect?.target;
          if (
            !element ||
            loops.has(element) ||
            animation.timeline !== document.timeline ||
            effect?.getTiming().iterations !== Infinity
          ) {
            return;
          }
          const section = element.closest('[data-8b-section],section,header,footer') || element;
          loops.set(element, section);
          watch.observe(element);
          watch.observe(section);
        });

      look(document.getAnimations());
      const onLoad = () => look(document.getAnimations());
      const onAnimStart = (event: Event) => {
        if (!(event.target instanceof Element)) return;
        started.add(event.target);
        if (!looking) {
          looking = true;
          requestAnimationFrame(() => {
            looking = false;
            if (disposed) return;
            started.forEach((el) => look(el.getAnimations({ subtree: true })));
            started.clear();
          });
        }
      };

      window.addEventListener('load', onLoad);
      document.addEventListener('animationstart', onAnimStart, true);

      cleanups.push(() => {
        watch.disconnect();
        window.removeEventListener('load', onLoad);
        document.removeEventListener('animationstart', onAnimStart, true);
      });
    });
  }

  window.motionReady = live
    ? document.fonts.ready.then(
        () => new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())))
      )
    : Promise.resolve();

  return () => {
    disposed = true;
    measures.clear();
    cleanups.forEach((fn) => guard('cleanup', fn));
  };
}
