"use client";

import { motion } from "framer-motion";

type NodeDef = {
  id: string;
  x: number;
  y: number;
  label: string;
};

const nodes: NodeDef[] = [
  { id: "lead", x: 40, y: 60, label: "Lead In" },
  { id: "ai", x: 220, y: 40, label: "AI Agent" },
  { id: "crm", x: 400, y: 90, label: "CRM" },
  { id: "voice", x: 90, y: 220, label: "Voice AI" },
  { id: "calendar", x: 260, y: 260, label: "Calendar" },
  { id: "email", x: 420, y: 220, label: "Email" },
];

const edges: [string, string][] = [
  ["lead", "ai"],
  ["ai", "crm"],
  ["ai", "voice"],
  ["voice", "calendar"],
  ["ai", "email"],
  ["calendar", "email"],
];

function getNode(id: string) {
  return nodes.find((n) => n.id === id)!;
}

export default function WorkflowCanvas() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-lg">
      <div className="glass animate-float-slow relative overflow-hidden rounded-3xl p-4 shadow-2xl shadow-black/40">
        <div className="mb-3 flex items-center gap-2 text-xs text-text-dim">
          <span className="h-2 w-2 rounded-full bg-accent" />
          Live automation canvas
        </div>
        <svg
          viewBox="0 0 460 300"
          className="w-full"
          role="img"
          aria-label="Animated diagram of an automation workflow connecting a lead, an AI agent, a CRM, a voice AI, a calendar, and email"
        >
          <defs>
            <linearGradient id="edgeGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#0077B6" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#CAF0F8" stopOpacity="0.9" />
            </linearGradient>
          </defs>

          {edges.map(([from, to], i) => {
            const a = getNode(from);
            const b = getNode(to);
            const pathId = `edge-${i}`;
            return (
              <g key={pathId}>
                <line
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke="url(#edgeGrad)"
                  strokeWidth={1.5}
                  strokeOpacity={0.35}
                />
                <motion.circle
                  r={3.5}
                  fill="#CAF0F8"
                  initial={{ offsetDistance: "0%" }}
                  animate={{ offsetDistance: "100%" }}
                  transition={{
                    duration: 2.6,
                    repeat: Infinity,
                    ease: "linear",
                    delay: i * 0.45,
                  }}
                  style={{
                    offsetPath: `path("M${a.x},${a.y} L${b.x},${b.y}")`,
                  }}
                />
              </g>
            );
          })}

          {nodes.map((n, i) => (
            <g key={n.id}>
              <motion.circle
                cx={n.x}
                cy={n.y}
                r={22}
                fill="#02031E"
                stroke="#0077B6"
                strokeWidth={1.5}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.15 * i, duration: 0.5 }}
              />
              <circle cx={n.x} cy={n.y} r={4} fill="#CAF0F8" className="animate-pulse-dot" />
              <text
                x={n.x}
                y={n.y + 38}
                textAnchor="middle"
                fill="#A7B0D8"
                fontSize="10"
                fontFamily="var(--font-body)"
              >
                {n.label}
              </text>
            </g>
          ))}
        </svg>
      </div>

      {/* floating AI cards */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="glass absolute -left-6 -top-6 hidden rounded-xl px-4 py-2 text-xs shadow-lg md:block"
      >
        <p className="font-semibold text-white">Workflow deployed</p>
        <p className="text-text-dim">3 agents · live</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="glass absolute -bottom-4 -right-4 hidden rounded-xl px-4 py-2 text-xs shadow-lg md:block"
      >
        <p className="font-semibold text-accent">99.2% uptime</p>
        <p className="text-text-dim">Last 30 days</p>
      </motion.div>
    </div>
  );
}
