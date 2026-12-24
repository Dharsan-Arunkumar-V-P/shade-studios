"use client";

import dynamic from "next/dynamic";
import { Component, Suspense, useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { ErrorInfo, PointerEvent, ReactNode, MutableRefObject } from "react";

type Pointer = { x: number; y: number };
type SceneProps = {
  pointer: MutableRefObject<Pointer>;
  invalidateRef: MutableRefObject<(() => void) | null>;
  onReady: () => void;
};

const CrescentCanvas = dynamic<SceneProps>(() => import("./crescent-canvas"), {
  ssr: false,
  loading: () => null,
});

type BoundaryState = { failed: boolean };
class CanvasBoundary extends Component<{ children: ReactNode; onFail: () => void }, BoundaryState> {
  state: BoundaryState = { failed: false };

  static getDerivedStateFromError(): BoundaryState {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.warn("The celestial canvas fell back to its static rendering.", error, info.componentStack);
    this.props.onFail();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function CrescentExperience() {
  const host = useRef<HTMLDivElement>(null);
  const pointer = useRef<Pointer>({ x: 0, y: 0 });
  const invalidateRef = useRef<(() => void) | null>(null);
  const [active, setActive] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const reduced = useSyncExternalStore(
    (callback) => {
      const query = window.matchMedia("(prefers-reduced-motion: reduce)");
      query.addEventListener("change", callback);
      return () => query.removeEventListener("change", callback);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => true,
  );
  const finePointer = useSyncExternalStore(
    (callback) => {
      const query = window.matchMedia("(pointer: fine)");
      query.addEventListener("change", callback);
      return () => query.removeEventListener("change", callback);
    },
    () => window.matchMedia("(pointer: fine)").matches,
    () => false,
  );

  const markReady = useCallback(() => setReady(true), []);
  const markFailed = useCallback(() => setFailed(true), []);

  useEffect(() => {
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("webgl2");
    const supported = Boolean(context);
    context?.getExtension("WEBGL_lose_context")?.loseContext();

    if (supported && !reduced && host.current) {
      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      }, { rootMargin: "180px" });
      observer.observe(host.current);
      return () => observer.disconnect();
    }

    return undefined;
  }, [reduced]);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    if (!finePointer || reduced || !invalidateRef.current) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointer.current.x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1;
    pointer.current.y = -(((event.clientY - bounds.top) / bounds.height) * 2 - 1);
    invalidateRef.current();
  }

  function handlePointerLeave() {
    pointer.current = { x: 0, y: 0 };
    invalidateRef.current?.();
  }

  return (
    <div
      className={`crescent-experience${ready && !failed ? " is-ready" : ""}`}
      ref={host}
      aria-hidden="true"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <div className="crescent-experience__fallback"><span /></div>
      <div className="crescent-experience__canvas">
        {active && !failed ? (
          <CanvasBoundary onFail={markFailed}>
            <Suspense fallback={null}>
              <CrescentCanvas pointer={pointer} invalidateRef={invalidateRef} onReady={markReady} />
            </Suspense>
          </CanvasBoundary>
        ) : null}
      </div>
      <svg className="crescent-constellation" viewBox="0 0 460 420" fill="none" aria-hidden="true">
        <path d="M42 310 115 256 174 274 234 198 310 213 380 125" />
        <circle cx="42" cy="310" r="2" /><circle cx="115" cy="256" r="2.5" />
        <circle cx="174" cy="274" r="1.7" /><circle cx="234" cy="198" r="2.4" />
        <circle cx="310" cy="213" r="1.8" /><circle cx="380" cy="125" r="2.8" />
      </svg>
      <span className="celestial-caption">A practice in orbit</span>
    </div>
  );
}
