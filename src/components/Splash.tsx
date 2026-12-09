/** Enquanto o app lê o perfil e o clima. Aparece com um pequeno atraso: se for rápido, ninguém vê. */
export function Splash({ label }: { label?: string }) {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-paper2" aria-busy="true" aria-label={label}>
      <p className="display splash text-[clamp(30px,4vw,52px)]">Receita da Hora</p>
    </div>
  );
}
