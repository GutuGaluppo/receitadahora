import { LibraryStack } from "./icons";

/** Ícone da Biblioteca (marcações empilhadas). Cor = accentStrong da receita; o disco claro a mantém legível sobre a cena. */
export function LibraryButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Abrir biblioteca"
      className="press -mr-2 flex h-11 w-11 items-center justify-center rounded-full bg-sheet text-strong"
    >
      <LibraryStack size={25} />
    </button>
  );
}
