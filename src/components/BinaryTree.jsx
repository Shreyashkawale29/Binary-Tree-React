// src/components/BinaryTree.jsx
import React from "react";

/**
 * Simple binary tree as SVG.
 * - nodes: array of { id, x, y, label }
 * - links: array of { from: id, to: id }
 *
 * Coordinates use an arbitrary canvas (you can scale).
 */

const nodes = [
  { id: "A", label: "You", x: 300, y: 40 },
  { id: "B", label: "P1", x: 160, y: 150 },
  { id: "C", label: "P2", x: 440, y: 150 },
  { id: "D", label: "X1", x: 100, y: 260 },
  { id: "E", label: "X2", x: 220, y: 260 },
  { id: "F", label: "Y1", x: 380, y: 260 },
  { id: "G", label: "Y2", x: 500, y: 260 },
];

const links = [
  { from: "A", to: "B" },
  { from: "A", to: "C" },
  { from: "B", to: "D" },
  { from: "B", to: "E" },
  { from: "C", to: "F" },
  { from: "C", to: "G" },
];

function findNode(id) {
  return nodes.find((n) => n.id === id);
}

export default function BinaryTree({ width = 700, height = 700 }) {
  const circleR = 50;
  const fontSize = 22;

  return (
    <div className="ml-[20px] p-[20px]">
      <div className="p-6 flex justify-center items-start">
        <div className="w-full max-w-3xl bg-white rounded-md p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-center mb-6">
            MLM Binary Tree
          </h2>

          <div className="overflow-auto">
            <svg viewBox={`0 0 ${width} ${height}`} width="100%" height="auto">
              {/* draw links (lines) */}
              <defs>
                <linearGradient id="lineGrad" x1="0" x2="1">
                  <stop offset="0%" stopColor="#0f172a" stopOpacity="0.7" />
                  <stop offset="100%" stopColor="#0f172a" stopOpacity="0.7" />
                </linearGradient>

                {/* node gradient */}
                <linearGradient id="nodeGrad" x1="0" x2="1" y1="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#0ea5e9" />
                </linearGradient>

                <filter
                  id="dropShadow"
                  x="-50%"
                  y="-50%"
                  width="200%"
                  height="200%"
                >
                  <feDropShadow
                    dx="0"
                    dy="2"
                    stdDeviation="3"
                    floodColor="#000"
                    floodOpacity="0.15"
                  />
                </filter>
              </defs>

              {/* Links as lines with slight stroke */}
              {links.map((l, idx) => {
                const a = findNode(l.from);
                const b = findNode(l.to);
                if (!a || !b) return null;

                // draw a straight line, offset to circle edge
                const dx = b.x - a.x;
                const dy = b.y - a.y;
                const len = Math.sqrt(dx * dx + dy * dy) || 1;
                const ax = a.x + (dx / len) * circleR * 0.9;
                const ay = a.y + (dy / len) * circleR * 0.9;
                const bx = b.x - (dx / len) * circleR * 0.9;
                const by = b.y - (dy / len) * circleR * 0.9;

                return (
                  <line
                    key={idx}
                    x1={ax}
                    y1={ay}
                    x2={bx}
                    y2={by}
                    stroke="url(#lineGrad)"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                );
              })}

              {/* Draw nodes */}
              {nodes.map((n) => (
                <g key={n.id}>
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r={circleR}
                    fill="url(#nodeGrad)"
                    filter="url(#dropShadow)"
                  />
                  {/* white letter text */}
                  <text
                    x={n.x}
                    y={n.y + fontSize / 3}
                    textAnchor="middle"
                    fontSize={fontSize}
                    fontWeight="700"
                    fill="white"
                    style={{ fontFamily: "Inter, sans-serif" }}
                  >
                    {n.label}
                  </text>
                </g>
              ))}

              {/* footer label: Leaf Nodes */}
              <g>
                <rect
                  x={60}
                  y={height - 48}
                  width={width - 120}
                  height="36"
                  rx="6"
                  fill="transparent"
                />
                <text
                  x={width / 2}
                  y={height - 22}
                  textAnchor="middle"
                  fontSize="14"
                  fill="#0f172a"
                  fontWeight="600"
                >
                  Leaf Nodes
                </text>
              </g>
            </svg>
          </div>

          <div className="mt-4 text-sm text-gray-600">
            <p>Created by sk...</p>
          </div>
        </div>
      </div>
    </div>
  );
}
