"use client";

import { useState } from "react";
import type { FeedbackReason } from "@/types";
import { Check } from "./icons";

const REASONS: { id: FeedbackReason | undefined; label: string }[] = [
  { id: "too-slow", label: "Demora demais" },
  { id: "too-heavy", label: "Muito pesada" },
  { id: "ingredients", label: "Não curto os ingredientes" },
  { id: "not-now", label: "Agora não" },
  { id: undefined, label: "Só não é pra mim" },
];

/** Feedback discreto, junto do "Salvar"; "Outra sugestão" entra como último item. */
export function FeedbackButtons({
  onLike,
  onDislike,
  onOther,
  align = "center",
  initialLiked = false,
}: {
  onLike: () => void;
  onDislike: (reason?: FeedbackReason) => void;
  onOther: () => void;
  align?: "center" | "start";
  /** Já curtiu esta receita antes: o chip aparece marcado. */
  initialLiked?: boolean;
}) {
  const justify = align === "start" ? "justify-start" : "justify-center";
  const [liked, setLiked] = useState(initialLiked);
  const [asking, setAsking] = useState(false);

  if (asking) {
    return (
      <div role="group" aria-label="Por que não é pra você?" className={`arrive flex flex-wrap gap-2 ${justify}`}>
        {REASONS.map((r) => (
          <button
            key={r.label}
            type="button"
            onClick={() => onDislike(r.id)}
            className="press min-h-11 rounded-full bg-fg/8 px-4 text-[16px] hover:bg-fg/15"
          >
            {r.label}
          </button>
        ))}
      </div>
    );
  }

  const chip = "press inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-[16px] hover:bg-fg/8";
  return (
    <div className={`flex flex-wrap items-center gap-1 ${justify}`}>
      <button
        type="button"
        aria-pressed={liked}
        onClick={() => {
          if (liked) return;
          setLiked(true);
          onLike();
        }}
        className={`${chip} ${liked ? "font-semibold text-strong" : ""}`}
      >
        {liked && <Check size={17} />} Gostei
      </button>
      <button type="button" onClick={() => setAsking(true)} className={chip}>
        Não é pra mim
      </button>
      <button type="button" onClick={onOther} className={chip}>
        Outra sugestão
      </button>
    </div>
  );
}
