"use client";

import { useState, type KeyboardEvent, type PointerEvent } from "react";
import { training } from "@/lib/content";

const ROUNDS = training[0].scores.length;
const MIN = 0.2;
const MAX = 0.8;
const TICKS = [0.2, 0.4, 0.6, 0.8];

const x = (i: number) => (i / (ROUNDS - 1)) * 100;
const y = (v: number) => ((MAX - v) / (MAX - MIN)) * 100;

const styles = [
  { stroke: "var(--accent)", width: 2.5, dash: undefined },
  { stroke: "var(--context)", width: 1.75, dash: undefined },
  { stroke: "var(--context)", width: 1.75, dash: "2 5" },
];

/**
 * The lines stretch with the box, while every label is ordinary HTML, so
 * text keeps its size on a phone.
 */
export default function TrainingChart() {
  const [round, setRound] = useState(ROUNDS - 1);

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const i = Math.round(((e.clientX - box.left) / box.width) * (ROUNDS - 1));
    setRound(Math.min(ROUNDS - 1, Math.max(0, i)));
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const next = {
      ArrowLeft: round - 1,
      ArrowDown: round - 1,
      ArrowRight: round + 1,
      ArrowUp: round + 1,
      Home: 0,
      End: ROUNDS - 1,
    }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setRound(Math.min(ROUNDS - 1, Math.max(0, next)));
  };

  return (
    <figure>
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-6">
        <span className="font-semibold">How well each strategy predicts income</span>
        <span className="text-small tabular-nums text-muted">Round {round + 1}</span>
      </figcaption>

      <dl className="mt-3 grid grid-cols-3 gap-x-4">
        {training.map((s, i) => (
          <div key={s.name}>
            <dt className="flex flex-col items-start gap-x-2 gap-y-1.5 text-small text-muted sm:flex-row sm:items-center">
              <svg aria-hidden viewBox="0 0 18 4" className="h-1 w-[18px] shrink-0">
                <line
                  x1="1"
                  x2="17"
                  y1="2"
                  y2="2"
                  stroke={styles[i].stroke}
                  strokeWidth={styles[i].width}
                  strokeDasharray={styles[i].dash}
                  strokeLinecap="round"
                />
              </svg>
              {s.name}
            </dt>
            <dd className="font-display text-lead font-bold tabular-nums">
              {s.scores[round].toFixed(2)}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-4 pl-9">
        <div
          role="slider"
          tabIndex={0}
          aria-label="Training round"
          aria-valuemin={1}
          aria-valuemax={ROUNDS}
          aria-valuenow={round + 1}
          aria-valuetext={`Round ${round + 1}: ${training
            .map((s) => `${s.name} ${s.scores[round].toFixed(2)}`)
            .join(", ")}`}
          onPointerMove={onPointerMove}
          onPointerDown={onPointerMove}
          onPointerLeave={() => setRound(ROUNDS - 1)}
          onKeyDown={onKeyDown}
          className="relative h-52 touch-pan-y sm:h-60"
        >
          {TICKS.map((t) => (
            <div
              key={t}
              aria-hidden
              className="absolute inset-x-0 border-t border-line"
              style={{ top: `${y(t)}%` }}
            >
              <span className="absolute -left-9 -top-2.5 text-small leading-5 tabular-nums text-muted">
                {t.toFixed(1)}
              </span>
            </div>
          ))}
          <div
            aria-hidden
            className="absolute inset-y-0 border-l border-muted opacity-50"
            style={{ left: `${x(round)}%` }}
          />
          <svg
            aria-hidden
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full overflow-visible"
          >
            {[...training.keys()].reverse().map((i) => (
              <polyline
                key={training[i].name}
                points={training[i].scores.map((v, r) => `${x(r)},${y(v)}`).join(" ")}
                fill="none"
                stroke={styles[i].stroke}
                strokeWidth={styles[i].width}
                strokeDasharray={styles[i].dash}
                strokeLinejoin="round"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>
          {training.map((s, i) => (
            <span
              key={s.name}
              aria-hidden
              className="absolute -ml-1 -mt-1 h-2 w-2 rounded-full ring-2 ring-sheet"
              style={{
                left: `${x(round)}%`,
                top: `${y(s.scores[round])}%`,
                background: styles[i].stroke,
              }}
            />
          ))}
        </div>
        <div aria-hidden className="mt-2 flex justify-between text-small tabular-nums text-muted">
          <span>Round 1</span>
          <span>Round {ROUNDS}</span>
        </div>
      </div>

      <p className="mt-3 text-small text-muted">
        R² score, averaged over three trials. Higher is better, and 1 is a perfect fit.
      </p>
      <details className="mt-1 text-small">
        <summary className="inline-block cursor-pointer py-2 font-medium text-accent">
          Show the numbers
        </summary>
        <div className="max-h-64 overflow-auto">
          <table className="w-full text-left tabular-nums">
            <thead className="sticky top-0 bg-sheet">
              <tr>
                <th scope="col" className="py-1.5 pr-3 font-medium">
                  Round
                </th>
                {training.map((s) => (
                  <th key={s.name} scope="col" className="py-1.5 pr-3 font-medium">
                    {s.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {training[0].scores.map((_, r) => (
                <tr key={r} className="border-t border-line text-muted">
                  <th scope="row" className="py-1 pr-3 font-normal">
                    {r + 1}
                  </th>
                  {training.map((s) => (
                    <td key={s.name} className="py-1 pr-3">
                      {s.scores[r].toFixed(3)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  );
}
