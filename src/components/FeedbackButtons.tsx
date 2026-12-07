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

/** Feedback em chips do mesmo tamanho; "Outra sugestão" entra como último item. */
export function FeedbackButtons({
  onLike,
  onDislike,
  onOther,
  align = "center",
  initialLiked = false,
  compact = false,
}: {
  onLike: () => void;
  onDislike: (reason?: FeedbackReason) => void;
  onOther: () => void;
  align?: "center" | "start";
  /** Já curtiu esta receita antes: o chip aparece marcado. */
  initialLiked?: boolean;
  /** Versão discreta, embaixo do "Salvar" (as refs não destacam o feedback). */
  compact?: boolean;
}) {
  const justify = align === "start" ? "justify-start" : "justify-center";
  const [liked, setLiked] = useState(initialLiked);
  const [asking, setAsking] = useState(false);

  if (asking) {
    return (
      <div role="group" aria-label="Por que não é pra você?" className={`flex flex-wrap gap-2 ${justify}`}>
        {REASONS.map((r) => (
          <button
            key={r.label}
            type="button"
            onClick={() => onDislike(r.id)}
            className="themed min-h-11 rounded-full border border-strong/30 px-4 text-sm hover:border-strong hover:bg-strong/5"
          >
            {r.label}
          </button>
        ))}
      </div>
    );
  }

  const chip = compact
    ? "themed inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-[15px] text-muted transition-colors hover:bg-strong/5 hover:text-fg"
    : "themed inline-flex min-h-11 items-center gap-2 rounded-full border border-strong/25 px-4 text-[15px] text-fg transition-colors hover:border-strong/60 hover:bg-strong/5";
  return (
    <div className={`flex flex-wrap items-center ${compact ? "gap-1" : "gap-2"} ${justify}`}>
      <button
        type="button"
        aria-pressed={liked}
        onClick={() => {
          if (liked) return;
          setLiked(true);
          onLike();
        }}
        className={`${chip} ${liked ? "border-strong bg-strong/10 font-medium text-strong" : ""}`}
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
