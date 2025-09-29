"use client";

import { useState } from "react";

export const ContactTopicButtons = () => {
  const [active, setActive] = useState<"problema" | "general" | "negocios" | null>(null);

  const base =
    "inline-flex items-center justify-center px-4 py-2 rounded-lg font-semibold transition-transform duration-200 border focus-ring";

  const classes = {
    problema:
      "text-white border-sky-500 bg-sky-600/90 hover:bg-sky-600 active:scale-95 shadow-[0_8px_24px_rgba(2,132,199,0.35)]",
    general:
      "text-white border-red-500 bg-red-600/90 hover:bg-red-600 active:scale-95 shadow-[0_8px_24px_rgba(244,67,54,0.35)]",
    negocios:
      "text-white border-emerald-500 bg-emerald-600/90 hover:bg-emerald-600 active:scale-95 shadow-[0_8px_24px_rgba(16,185,129,0.35)]",
  } as const;

  const inactive = "opacity-80 hover:opacity-100";
  const activeRing = "ring-2 ring-offset-0 ring-white/20";

  return (
    <div className="mb-6 flex flex-wrap gap-3">
      <button
        type="button"
        onClick={() => setActive("problema")}
        className={`${base} ${classes.problema} ${active === "problema" ? activeRing : inactive}`}
      >
        Problema
      </button>
      <button
        type="button"
        onClick={() => setActive("general")}
        className={`${base} ${classes.general} ${active === "general" ? activeRing : inactive}`}
      >
        General
      </button>
      <button
        type="button"
        onClick={() => setActive("negocios")}
        className={`${base} ${classes.negocios} ${active === "negocios" ? activeRing : inactive}`}
      >
        Negocios
      </button>
    </div>
  );
};

export default ContactTopicButtons;