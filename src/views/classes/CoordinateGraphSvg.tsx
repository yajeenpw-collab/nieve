/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { CoordinateGraphData, GraphLine } from '../../data/cgbseClass10MathPolynomialsData';

interface CoordinateGraphSvgProps {
  data: CoordinateGraphData;
}

const LINE_COLORS: Record<
  GraphLine['color'],
  { stroke: string; fill: string; swatch: string; labelText: string }
> = {
  blue: {
    stroke: '#2563eb',
    fill: '#1d4ed8',
    swatch: 'bg-blue-600',
    labelText: 'text-blue-900',
  },
  indigo: {
    stroke: '#4f46e5',
    fill: '#4338ca',
    swatch: 'bg-indigo-600',
    labelText: 'text-indigo-900',
  },
  emerald: {
    stroke: '#059669',
    fill: '#047857',
    swatch: 'bg-emerald-600',
    labelText: 'text-emerald-900',
  },
  rose: {
    stroke: '#e11d48',
    fill: '#be123c',
    swatch: 'bg-rose-600',
    labelText: 'text-rose-900',
  },
};

function computeExtendedEndpoints(
  points: { x: number; y: number }[],
  xRange: [number, number],
  yRange: [number, number]
): [{ x: number; y: number }, { x: number; y: number }] | null {
  if (points.length < 2) return null;
  const p1 = points[0];
  const p2 = points[points.length - 1];
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;

  if (Math.abs(dx) < 1e-9 && Math.abs(dy) < 1e-9) return null;

  if (Math.abs(dx) < 1e-9) {
    return [
      { x: p1.x, y: yRange[0] },
      { x: p1.x, y: yRange[1] },
    ];
  }

  const slope = dy / dx;
  const intercept = p1.y - slope * p1.x;
  return [
    { x: xRange[0], y: slope * xRange[0] + intercept },
    { x: xRange[1], y: slope * xRange[1] + intercept },
  ];
}

function formatCoord(value: number): string {
  return Number.isInteger(value) ? String(value) : String(Number(value.toFixed(2)));
}

export const CoordinateGraphSvg: React.FC<CoordinateGraphSvgProps> = ({ data }) => {
  const { title, xRange, yRange, lines, intersection, note } = data;
  const [xMin, xMax] = xRange;
  const [yMin, yMax] = yRange;

  const width = 420;
  const height = 290;
  const padLeft = 36;
  const padRight = 24;
  const padTop = 22;
  const padBottom = 30;

  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const toSvgX = (x: number) => padLeft + ((x - xMin) / (xMax - xMin)) * plotW;
  const toSvgY = (y: number) => padTop + ((yMax - y) / (yMax - yMin)) * plotH;

  const xTicks: number[] = [];
  for (let x = Math.ceil(xMin); x <= Math.floor(xMax); x++) {
    xTicks.push(x);
  }
  const yTicks: number[] = [];
  for (let y = Math.ceil(yMin); y <= Math.floor(yMax); y++) {
    yTicks.push(y);
  }

  const axisY = yMin <= 0 && yMax >= 0 ? toSvgY(0) : padTop + plotH;
  const axisX = xMin <= 0 && xMax >= 0 ? toSvgX(0) : padLeft;

  const clipId = `graph-clip-${xMin}-${xMax}-${yMin}-${yMax}`.replace(/[^a-zA-Z0-9-]/g, '_');

  const ariaSummary = lines
    .map((line) => line.label)
    .join(' and ');

  return (
    <div className="rounded-xl bg-white border border-slate-200/90 p-3 sm:p-4 space-y-2.5 max-w-full overflow-hidden">
      {title && (
        <div className="text-xs font-semibold text-slate-700 tracking-tight">{title}</div>
      )}

      <div className="w-full max-w-lg mx-auto overflow-hidden">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto block"
          role="img"
          aria-label={`Coordinate graph showing ${ariaSummary}${
            intersection ? `, intersecting at (${formatCoord(intersection.x)}, ${formatCoord(intersection.y)})` : ''
          }`}
        >
          <defs>
            <clipPath id={clipId}>
              <rect x={padLeft} y={padTop} width={plotW} height={plotH} />
            </clipPath>
          </defs>

          {/* Plot background */}
          <rect
            x={padLeft}
            y={padTop}
            width={plotW}
            height={plotH}
            fill="#f8fafc"
            stroke="#cbd5e1"
            strokeWidth="1"
          />

          {/* Minor gridlines */}
          {xTicks.map((x) => {
            const sx = toSvgX(x);
            return (
              <line
                key={`gx-${x}`}
                x1={sx}
                y1={padTop}
                x2={sx}
                y2={padTop + plotH}
                stroke={x === 0 ? '#475569' : '#e2e8f0'}
                strokeWidth={x === 0 ? '1.6' : '1'}
              />
            );
          })}
          {yTicks.map((y) => {
            const sy = toSvgY(y);
            return (
              <line
                key={`gy-${y}`}
                x1={padLeft}
                y1={sy}
                x2={padLeft + plotW}
                y2={sy}
                stroke={y === 0 ? '#475569' : '#e2e8f0'}
                strokeWidth={y === 0 ? '1.6' : '1'}
              />
            );
          })}

          {/* Axis arrows and labels */}
          <text
            x={padLeft + plotW + 8}
            y={axisY + 4}
            fill="#334155"
            fontSize="11"
            fontWeight="700"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          >
            x
          </text>
          <text
            x={axisX - 3}
            y={padTop - 8}
            fill="#334155"
            fontSize="11"
            fontWeight="700"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
          >
            y
          </text>

          {/* Numbered x ticks */}
          {xTicks.map((x) => {
            if (x === 0 && xMin <= 0 && xMax >= 0 && yMin <= 0 && yMax >= 0) return null;
            const sx = toSvgX(x);
            const labelY = Math.min(padTop + plotH + 13, axisY + 13);
            return (
              <text
                key={`tx-${x}`}
                x={sx}
                y={labelY}
                textAnchor="middle"
                fill="#475569"
                fontSize="9.5"
                fontWeight="600"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              >
                {x}
              </text>
            );
          })}

          {/* Numbered y ticks */}
          {yTicks.map((y) => {
            if (y === 0) return null;
            const sy = toSvgY(y);
            const labelX = axisX - 6 < 16 ? padLeft - 6 : axisX - 6;
            return (
              <text
                key={`ty-${y}`}
                x={labelX}
                y={sy + 3}
                textAnchor="end"
                fill="#475569"
                fontSize="9.5"
                fontWeight="600"
                fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
              >
                {y}
              </text>
            );
          })}

          {/* Origin label */}
          {xMin <= 0 && xMax >= 0 && yMin <= 0 && yMax >= 0 && (
            <text
              x={axisX - 5}
              y={axisY + 12}
              textAnchor="end"
              fill="#64748b"
              fontSize="9"
              fontWeight="600"
              fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            >
              0
            </text>
          )}

          {/* Lines clipped to plot area */}
          <g clipPath={`url(#${clipId})`}>
            {lines.map((line) => {
              const endpoints = computeExtendedEndpoints(line.points, xRange, yRange);
              if (!endpoints) return null;
              const style = LINE_COLORS[line.color];
              return (
                <line
                  key={line.id}
                  x1={toSvgX(endpoints[0].x)}
                  y1={toSvgY(endpoints[0].y)}
                  x2={toSvgX(endpoints[1].x)}
                  y2={toSvgY(endpoints[1].y)}
                  stroke={style.stroke}
                  strokeWidth={line.dashed ? '2.5' : '2.75'}
                  strokeDasharray={line.dashed ? '6 4' : undefined}
                  strokeLinecap="round"
                />
              );
            })}
          </g>

          {/* Plotted points */}
          {lines.map((line) => {
            const style = LINE_COLORS[line.color];
            return line.points.map((pt, idx) => {
              const isIntersectionPt =
                intersection &&
                Math.abs(pt.x - intersection.x) < 1e-6 &&
                Math.abs(pt.y - intersection.y) < 1e-6;
              if (isIntersectionPt) return null;

              const cx = toSvgX(pt.x);
              const cy = toSvgY(pt.y);
              const labelOffsetY = cy < padTop + 18 ? 13 : -7;
              const labelOffsetX = cx > padLeft + plotW - 28 ? -18 : 6;
              const coordText =
                pt.label || `(${formatCoord(pt.x)}, ${formatCoord(pt.y)})`;

              return (
                <g key={`${line.id}-pt-${idx}`}>
                  <circle
                    cx={cx}
                    cy={cy}
                    r="3.8"
                    fill={style.fill}
                    stroke="#ffffff"
                    strokeWidth="1.5"
                  />
                  <text
                    x={cx + labelOffsetX}
                    y={cy + labelOffsetY}
                    textAnchor={cx > padLeft + plotW - 28 ? 'end' : 'start'}
                    fill="#334155"
                    fontSize="8.5"
                    fontWeight="600"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                  >
                    {coordText}
                  </text>
                </g>
              );
            });
          })}

          {/* Highlighted intersection point */}
          {intersection && (() => {
            const ix = toSvgX(intersection.x);
            const iy = toSvgY(intersection.y);
            const intText =
              intersection.label ||
              `(${formatCoord(intersection.x)}, ${formatCoord(intersection.y)})`;
            const textAnchor = ix > padLeft + plotW - 60 ? 'end' : 'start';
            const textX = textAnchor === 'end' ? ix - 10 : ix + 10;
            const textY = iy < padTop + 20 ? iy + 14 : iy - 9;

            return (
              <g>
                <circle
                  cx={ix}
                  cy={iy}
                  r="8"
                  fill="#10b981"
                  fillOpacity="0.2"
                  stroke="#059669"
                  strokeWidth="1.5"
                />
                <circle
                  cx={ix}
                  cy={iy}
                  r="4.5"
                  fill="#059669"
                  stroke="#ffffff"
                  strokeWidth="1.75"
                />
                <rect
                  x={textAnchor === 'end' ? textX - 42 : textX - 3}
                  y={textY - 10}
                  width="46"
                  height="14"
                  rx="3"
                  fill="#ecfdf5"
                  stroke="#a7f3d0"
                  strokeWidth="0.75"
                />
                <text
                  x={textAnchor === 'end' ? textX - 19 : textX + 20}
                  y={textY}
                  textAnchor="middle"
                  fill="#065f46"
                  fontSize="9.5"
                  fontWeight="700"
                  fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                >
                  {intText}
                </text>
              </g>
            );
          })()}
        </svg>
      </div>

      {/* Color-coded legend */}
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 pt-1 text-xs">
        {lines.map((line) => {
          const style = LINE_COLORS[line.color];
          return (
            <div key={`leg-${line.id}`} className="flex items-center gap-1.5 whitespace-nowrap">
              <span
                className={`inline-block w-4 h-0.5 rounded-full ${style.swatch}`}
                style={line.dashed ? { borderTop: `2px dashed ${style.stroke}`, backgroundColor: 'transparent', height: 0 } : undefined}
                aria-hidden="true"
              />
              <span className={`font-mono font-semibold ${style.labelText}`}>
                {line.label}
              </span>
            </div>
          );
        })}
        {intersection && (
          <div className="flex items-center gap-1.5 whitespace-nowrap">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-600 ring-2 ring-emerald-200" aria-hidden="true" />
            <span className="font-mono font-semibold text-emerald-800">
              Intersection ({formatCoord(intersection.x)}, {formatCoord(intersection.y)})
            </span>
          </div>
        )}
      </div>

      {note && (
        <p className="text-[11px] text-center text-slate-600">{note}</p>
      )}
    </div>
  );
};
