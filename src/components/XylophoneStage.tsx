import { useRef, type PointerEvent } from 'react';
import { Star } from 'lucide-react';
import { MELODIC_NOTES_BY_PITCH } from '../music/instruments';
import { XylophoneFaceSvg } from './InstrumentFaces';

interface XylophoneStageProps {
  activeNoteIndex: number | null;
  highlightedNoteIndex: number | null;
  onNoteTrigger: (noteIndex: number, coords?: { x: number; y: number }) => void;
}

export function XylophoneStage({
  activeNoteIndex,
  highlightedNoteIndex,
  onNoteTrigger,
}: XylophoneStageProps) {
  const lastPointerTapRef = useRef<Record<number, number>>({});

  const handlePointerDown = (
    noteIndex: number,
    event: PointerEvent<HTMLButtonElement>,
  ) => {
    lastPointerTapRef.current[noteIndex] = Date.now();
    onNoteTrigger(noteIndex, { x: event.clientX, y: event.clientY });
  };

  const handleClick = (noteIndex: number) => {
    const lastPointerTime = lastPointerTapRef.current[noteIndex] ?? 0;
    if (Date.now() - lastPointerTime < 350) {
      return;
    }
    onNoteTrigger(noteIndex);
  };

  return (
    <section
      aria-label="彩虹木琴演奏台"
      className="relative mx-auto w-full max-w-5xl rounded-[2rem] border-4 border-amber-300 bg-gradient-to-b from-amber-100/95 to-orange-100/95 p-3 shadow-xl sm:p-5"
    >
      {/* Decorative wooden rails behind bars */}
      <div
        className="pointer-events-none absolute inset-x-6 top-1/3 hidden h-4 rounded-full bg-amber-600/30 md:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-6 bottom-1/4 hidden h-4 rounded-full bg-amber-600/30 md:block"
        aria-hidden="true"
      />

      <div className="relative grid grid-cols-4 gap-2.5 md:flex md:h-[310px] md:items-end md:gap-2 lg:gap-3">
        {MELODIC_NOTES_BY_PITCH.map((note) => {
          const isActive = activeNoteIndex === note.index;
          const isTarget = highlightedNoteIndex === note.index;

          return (
            <button
              key={note.index}
              type="button"
              onPointerDown={(e) => handlePointerDown(note.index, e)}
              onClick={() => handleClick(note.index)}
              style={{
                height: undefined,
                ['--bar-height' as string]: `${note.heightPercent}%`,
              }}
              aria-label={`${note.numberLabel} ${note.solfege} 彩虹木琴键`}
              data-testid={`xylo-key-${note.index}`}
              className={`group relative flex min-w-0 min-h-[112px] cursor-pointer flex-col items-center justify-between rounded-3xl border-4 border-b-8 px-1.5 py-3 text-white shadow-md transition-transform select-none md:min-h-0 md:flex-1 md:h-[var(--bar-height)] md:px-0.5 md:py-4 lg:px-1.5 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 ${
                note.bgClass
              } ${
                isActive
                  ? 'translate-y-1.5 scale-95 border-b-4 brightness-110'
                  : 'hover:-translate-y-0.5 active:translate-y-1.5 active:border-b-4'
              } ${isTarget ? 'animate-star-beacon ring-4 ring-yellow-300' : ''}`}
            >
              {/* Star target beacon */}
              {isTarget && (
                <span
                  data-testid={`star-guide-${note.index}`}
                  className="absolute -top-3.5 left-1/2 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border-2 border-amber-500 bg-yellow-300 text-amber-800 shadow-md"
                >
                  <Star className="h-5 w-5 fill-amber-500 text-amber-700" aria-hidden="true" />
                </span>
              )}

              {/* Top screw pin */}
              <span
                className="h-2.5 w-2.5 rounded-full bg-white/85 shadow-inner"
                aria-hidden="true"
              />

              {/* Cute character face */}
              <div className="my-1 transition-transform group-hover:scale-105">
                <XylophoneFaceSvg face={note.face} active={isActive} />
              </div>

              {/* Big solfege + number label */}
              <div className="flex flex-col items-center leading-none">
                <span className="whitespace-nowrap text-2xl font-black drop-shadow-sm lg:text-3xl">
                  {note.numberLabel}
                </span>
                <span className="mt-0.5 text-xs font-extrabold tracking-wide text-white/95 sm:text-sm">
                  {note.solfege}
                </span>
                <span className="mt-1 hidden rounded-full bg-black/15 px-2 py-0.5 text-[10px] font-bold text-white/90 lg:inline-block">
                  键 {note.shortcuts.at(-1)?.toUpperCase()}
                </span>
              </div>

              {/* Bottom screw pin */}
              <span
                className="h-2.5 w-2.5 rounded-full bg-white/85 shadow-inner"
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>
    </section>
  );
}
