export interface FloatingNoteParticle {
  id: number;
  x: number;
  y: number;
  symbol: string;
  color: string;
}

interface FloatingNotesLayerProps {
  particles: readonly FloatingNoteParticle[];
}

export function FloatingNotesLayer({ particles }: FloatingNotesLayerProps) {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
      aria-hidden="true"
    >
      {particles.map((p) => (
        <span
          key={p.id}
          style={{
            left: `${p.x}px`,
            top: `${p.y}px`,
            color: p.color,
          }}
          className="animate-note-float absolute select-none text-3xl font-black drop-shadow-sm sm:text-4xl"
        >
          {p.symbol}
        </span>
      ))}
    </div>
  );
}
