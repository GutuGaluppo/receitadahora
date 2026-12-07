"use client";

import { useEffect, useState, type KeyboardEvent } from "react";

/**
 * Teclado + ARIA de um combobox simples (campo de texto com lista de sugestões):
 * setas navegam, Enter escolhe, Esc fecha. O foco fica sempre no campo
 * (aria-activedescendant aponta a opção ativa), como no padrão WAI-ARIA.
 */
export function useCombobox<T>({ id, items, onPick, onClose }: { id: string; items: T[]; onPick: (item: T) => void; onClose: () => void }) {
  const [active, setActive] = useState(-1);
  const open = items.length > 0;

  // Lista nova → nenhuma opção ativa até o usuário usar as setas.
  // eslint-disable-next-line react-hooks/set-state-in-effect -- reset deliberado quando as sugestões mudam
  useEffect(() => setActive(-1), [items]);

  const listId = `${id}-list`;
  const optionId = (i: number) => `${id}-opt-${i}`;

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (!open) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => (a + 1) % items.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => (a <= 0 ? items.length - 1 : a - 1));
    } else if (e.key === "Enter" && active >= 0) {
      e.preventDefault();
      onPick(items[active]);
    } else if (e.key === "Escape") {
      // não deixa o Esc fechar a biblioteca/receita por trás
      e.preventDefault();
      e.stopPropagation();
      onClose();
    }
  };

  return {
    active,
    inputProps: {
      role: "combobox" as const,
      "aria-autocomplete": "list" as const,
      "aria-expanded": open,
      "aria-controls": listId,
      "aria-activedescendant": open && active >= 0 ? optionId(active) : undefined,
      onKeyDown,
    },
    listProps: { id: listId, role: "listbox" as const },
    optionProps: (i: number) => ({
      id: optionId(i),
      role: "option" as const,
      "aria-selected": i === active,
      // mousedown, não click: escolhe antes de o campo perder o foco
      onMouseDown: (e: React.MouseEvent) => {
        e.preventDefault();
        onPick(items[i]);
      },
    }),
  };
}
