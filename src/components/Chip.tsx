export function Chip({
  selected,
  onClick,
  children,
  disabled,
}: {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={selected}
      disabled={disabled}
      onClick={onClick}
      className={`press min-h-11 rounded-full border-[1.5px] px-4 text-[16px] disabled:cursor-not-allowed disabled:opacity-40 ${
        selected ? "border-strong bg-strong text-white" : "border-strong/35 text-fg hover:border-strong"
      }`}
    >
      {children}
    </button>
  );
}
