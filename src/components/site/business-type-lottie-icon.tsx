"use client";

import { useEffect, useRef, useState } from "react";
import {
  Goal,
  Hospital,
  House,
  Scissors,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export type BusinessTypeIconId =
  | "clinic"
  | "salon"
  | "coaching-center"
  | "repair-shop"
  | "real-estate";

type DotLottiePlayer = {
  addEventListener: (eventName: string, listener: () => void) => void;
  destroy: () => void;
};

type Shape = Record<string, unknown>;

const cyan = [0.08, 0.76, 1, 1];
const blue = [0.27, 0.56, 1, 1];
const pink = [1, 0.28, 0.6, 1];
const amber = [1, 0.68, 0.26, 1];
const white = [0.9, 0.98, 1, 1];
const slate = [0.06, 0.13, 0.23, 1];

function value<T>(k: T) {
  return { a: 0, k };
}

function animatedScale() {
  return {
    a: 1,
    k: [
      {
        t: 0,
        s: [88, 88],
        i: { x: [0.667], y: [1] },
        o: { x: [0.333], y: [0] },
      },
      {
        t: 45,
        s: [108, 108],
        i: { x: [0.667], y: [1] },
        o: { x: [0.333], y: [0] },
      },
      { t: 90, s: [88, 88] },
    ],
  };
}

function animatedOpacity() {
  return {
    a: 1,
    k: [
      { t: 0, s: [42], i: { x: [0.667], y: [1] }, o: { x: [0.333], y: [0] } },
      { t: 45, s: [78], i: { x: [0.667], y: [1] }, o: { x: [0.333], y: [0] } },
      { t: 90, s: [42] },
    ],
  };
}

function fill(color: number[]): Shape {
  return { ty: "fl", c: value(color), o: value(100), r: 1 };
}

function stroke(color: number[], width: number, opacity = 100): Shape {
  return {
    ty: "st",
    c: value(color),
    o: value(opacity),
    w: value(width),
    lc: 2,
    lj: 2,
  };
}

function rect(
  x: number,
  y: number,
  width: number,
  height: number,
  radius = 4,
): Shape {
  return {
    ty: "rc",
    d: 1,
    s: value([width, height]),
    p: value([x, y]),
    r: value(radius),
  };
}

function ellipse(x: number, y: number, width: number, height = width): Shape {
  return {
    ty: "el",
    d: 1,
    s: value([width, height]),
    p: value([x, y]),
  };
}

function path(points: Array<[number, number]>, closed = true): Shape {
  return {
    ty: "sh",
    ks: value({
      i: points.map(() => [0, 0]),
      o: points.map(() => [0, 0]),
      v: points,
      c: closed,
    }),
  };
}

function transform(
  input: {
    x?: number;
    y?: number;
    rotate?: number;
    opacity?: number | Record<string, unknown>;
    scale?: number[] | Record<string, unknown>;
  } = {},
): Shape {
  return {
    ty: "tr",
    p: value([input.x ?? 0, input.y ?? 0]),
    a: value([0, 0]),
    s: Array.isArray(input.scale)
      ? value(input.scale)
      : (input.scale ?? value([100, 100])),
    r: value(input.rotate ?? 0),
    o:
      typeof input.opacity === "object"
        ? input.opacity
        : value(input.opacity ?? 100),
    sk: value(0),
    sa: value(0),
  };
}

function group(name: string, items: Shape[], tr: Shape = transform()): Shape {
  return { ty: "gr", nm: name, it: [...items, tr] };
}

function layer(name: string, shapes: Shape[]) {
  return {
    ddd: 0,
    ind: 1,
    ty: 4,
    nm: name,
    sr: 1,
    ks: {
      o: value(100),
      r: value(0),
      p: value([48, 48, 0]),
      a: value([0, 0, 0]),
      s: value([100, 100, 100]),
    },
    ao: 0,
    shapes,
    ip: 0,
    op: 90,
    st: 0,
    bm: 0,
  };
}

function makeAnimation(name: string, iconShapes: Shape[]) {
  return {
    v: "5.7.4",
    fr: 30,
    ip: 0,
    op: 90,
    w: 96,
    h: 96,
    nm: name,
    ddd: 0,
    assets: [],
    layers: [
      layer(`${name} glow`, [
        group(
          "pulse",
          [ellipse(0, 0, 70), stroke(cyan, 2, 42)],
          transform({ scale: animatedScale(), opacity: animatedOpacity() }),
        ),
        group("core", [
          ellipse(0, 0, 58),
          fill([0.02, 0.17, 0.28, 0.55]),
          stroke(cyan, 1.5, 70),
        ]),
      ]),
      layer(`${name} mark`, iconShapes),
    ],
  };
}

const animations: Record<BusinessTypeIconId, Record<string, unknown>> = {
  clinic: makeAnimation("Clinic", [
    group("building", [
      rect(0, 10, 34, 38, 5),
      fill([0.72, 0.82, 1, 1]),
      stroke(cyan, 2),
      rect(0, 34, 10, 10, 2),
      fill(slate),
      rect(-10, 8, 6, 6, 2),
      rect(10, 8, 6, 6, 2),
      fill(blue),
      rect(0, -15, 22, 14, 3),
      fill(white),
      stroke(cyan, 1.5),
      rect(0, -15, 4, 12, 1),
      rect(0, -15, 12, 4, 1),
      fill(pink),
    ]),
  ]),
  salon: makeAnimation("Salon", [
    group("face", [
      ellipse(-2, 4, 28),
      fill(amber),
      ellipse(-8, 0, 4),
      ellipse(5, 0, 4),
      fill(slate),
      rect(-2, 12, 14, 4, 2),
      fill(pink),
    ]),
    group("hair", [
      ellipse(-5, -13, 25, 20),
      fill([1, 0.5, 0.22, 1]),
      ellipse(9, -9, 13),
      fill([1, 0.5, 0.22, 1]),
    ]),
    group("scissor handle a", [
      ellipse(19, -17, 10),
      stroke(pink, 3),
      fill([0, 0, 0, 0]),
    ]),
    group("scissor handle b", [
      ellipse(29, -23, 10),
      stroke(cyan, 3),
      fill([0, 0, 0, 0]),
    ]),
    group(
      "scissor blade a",
      [rect(24, -20, 22, 3, 2), fill(cyan)],
      transform({ rotate: -38 }),
    ),
    group(
      "scissor blade b",
      [rect(25, -21, 20, 3, 2), fill(pink)],
      transform({ rotate: 34 }),
    ),
  ]),
  "coaching-center": makeAnimation("Coaching", [
    group("target", [
      ellipse(0, 0, 44),
      stroke(pink, 5),
      ellipse(0, 0, 28),
      stroke(cyan, 4),
      ellipse(0, 0, 12),
      fill(pink),
    ]),
    group(
      "arrow shaft",
      [rect(10, -12, 32, 5, 3), fill(blue)],
      transform({ rotate: -35 }),
    ),
    group("arrow head", [
      path([
        [26, -29],
        [39, -22],
        [28, -16],
      ]),
      fill(cyan),
    ]),
  ]),
  "repair-shop": makeAnimation("Repair", [
    group(
      "wrench handle",
      [rect(0, 6, 46, 9, 4), fill([0.74, 0.78, 0.9, 1])],
      transform({ rotate: 45 }),
    ),
    group("wrench head", [
      ellipse(-18, -18, 24),
      stroke([0.74, 0.78, 0.9, 1], 7),
      path([
        [-28, -28],
        [-17, -18],
        [-28, -8],
      ]),
      fill(slate),
    ]),
    group("spark", [
      rect(28, -18, 4, 14, 2),
      rect(28, -18, 14, 4, 2),
      fill(cyan),
    ]),
  ]),
  "real-estate": makeAnimation("Real Estate", [
    group("home body", [
      rect(0, 12, 38, 30, 5),
      fill([0.98, 0.68, 0.42, 1]),
      stroke(cyan, 2),
      rect(-9, 18, 9, 14, 2),
      fill(slate),
      rect(10, 8, 9, 8, 2),
      fill(blue),
    ]),
    group("roof", [
      path([
        [-24, 2],
        [0, -22],
        [24, 2],
      ]),
      fill(pink),
      stroke([1, 0.72, 0.4, 1], 2),
    ]),
    group("ground", [rect(0, 32, 48, 5, 3), fill(cyan)]),
  ]),
};

const fallbackInitials: Record<BusinessTypeIconId, string> = {
  clinic: "CL",
  salon: "SA",
  "coaching-center": "CC",
  "repair-shop": "RS",
  "real-estate": "RE",
};

const iconMap: Record<BusinessTypeIconId, LucideIcon> = {
  clinic: Hospital,
  salon: Scissors,
  "coaching-center": Goal,
  "repair-shop": Wrench,
  "real-estate": House,
};

function isDisableLottieEnabled() {
  return ["1", "true", "yes", "on"].includes(
    (process.env.NEXT_PUBLIC_DISABLE_LOTTIE ?? "").trim().toLowerCase(),
  );
}

export function BusinessTypeLottieIcon({ type }: { type: BusinessTypeIconId }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isReady, setIsReady] = useState(false);
  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const disableLottie = isDisableLottieEnabled();
  const Icon = iconMap[type];

  useEffect(() => {
    if (!window.matchMedia) {
      return;
    }

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () =>
      setIsReducedMotion(motionQuery.matches);

    updateMotionPreference();
    motionQuery.addEventListener("change", updateMotionPreference);
    return () =>
      motionQuery.removeEventListener("change", updateMotionPreference);
  }, []);

  useEffect(() => {
    if (disableLottie || isReducedMotion || !canvasRef.current) {
      return;
    }

    let cancelled = false;
    let player: DotLottiePlayer | undefined;

    void import("@lottiefiles/dotlottie-web")
      .then(({ DotLottie }) => {
        if (cancelled || !canvasRef.current) {
          return;
        }

        DotLottie.setWasmUrl("/assets/lottie/dotlottie-player.wasm");

        player = new DotLottie({
          autoplay: true,
          canvas: canvasRef.current,
          data: JSON.stringify(animations[type]),
          loop: true,
          renderConfig: {
            autoResize: true,
            devicePixelRatio: Math.min(window.devicePixelRatio || 1, 2),
            freezeOnOffscreen: true,
          },
        }) as DotLottiePlayer;

        player.addEventListener("load", () => {
          if (!cancelled) {
            setIsReady(true);
          }
        });

        player.addEventListener("loadError", () => {
          if (!cancelled) {
            setIsReady(false);
          }
        });
      })
      .catch(() => {
        if (!cancelled) {
          setIsReady(false);
        }
      });

    return () => {
      cancelled = true;
      player?.destroy();
      setIsReady(false);
    };
  }, [disableLottie, isReducedMotion, type]);

  if (disableLottie || isReducedMotion) {
    return (
      <span className="grid size-16 place-items-center rounded-2xl border border-sky-300/25 bg-sky-300/10 text-sky-500 dark:text-sky-100">
        <Icon className="size-8" strokeWidth={1.8} aria-hidden="true" />
        <span className="sr-only">{fallbackInitials[type]}</span>
      </span>
    );
  }

  return (
    <span
      className="relative grid size-20 place-items-center"
      aria-hidden="true"
    >
      <canvas
        ref={canvasRef}
        className={`size-20 transition-opacity duration-300 ${
          isReady ? "opacity-100" : "opacity-0"
        }`}
        width={96}
        height={96}
      />
      {!isReady ? (
        <span className="absolute inset-2 rounded-2xl border border-sky-300/25 bg-sky-300/10" />
      ) : null}
      <Icon
        className="absolute size-8 text-sky-500 drop-shadow-[0_0_14px_rgba(14,165,233,0.55)] dark:text-sky-100"
        strokeWidth={1.8}
        aria-hidden="true"
      />
    </span>
  );
}
