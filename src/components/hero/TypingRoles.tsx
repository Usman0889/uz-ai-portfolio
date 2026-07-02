"use client";

import { useEffect, useState } from "react";

const ROLES = [
  "AI Agents",
  "Voice Automation",
  "CRM Automation",
  "Workflow Systems",
  "AI Receptionists",
];

export default function TypingRoles() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = ROLES[roleIndex];
    const speed = deleting ? 35 : 65;
    const holdAtFull = 1200;
    const holdAtEmpty = 300;

    if (!deleting && text === current) {
      const t = setTimeout(() => setDeleting(true), holdAtFull);
      return () => clearTimeout(t);
    }
    if (deleting && text === "") {
      const t = setTimeout(() => {
        setDeleting(false);
        setRoleIndex((i) => (i + 1) % ROLES.length);
      }, holdAtEmpty);
      return () => clearTimeout(t);
    }

    const t = setTimeout(() => {
      setText((prev) =>
        deleting ? current.slice(0, prev.length - 1) : current.slice(0, prev.length + 1)
      );
    }, speed);
    return () => clearTimeout(t);
  }, [text, deleting, roleIndex]);

  return (
    <span className="text-gradient">
      {text}
      <span className="animate-pulse-dot inline-block w-[2px] translate-y-[2px] bg-accent" style={{ height: "1em", marginLeft: 3 }} />
    </span>
  );
}
