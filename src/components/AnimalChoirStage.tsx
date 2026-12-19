import { useRef, type PointerEvent } from 'react';
import { Star } from 'lucide-react';
import { ANIMAL_CHOIR, MELODIC_NOTES_BY_PITCH } from '../music/instruments';
import { AnimalChoirSvg } from './InstrumentFaces';

interface AnimalChoirStageProps {
  activeNoteIndex: number | null;
  highlightedNoteIndex: number | null;
  onAnimalTrigger: (noteIndex: number, coords?: { x: number; y: number }) => void;
}

export function AnimalChoirStage({
  activeNoteIndex,
  highlightedNoteIndex,
  onAnimalTrigger,
}: AnimalChoirStageProps) {
  const lastPointerTapRef = useRef<Record<number, number>>({});

  const handlePointerDown = (
    noteIndex: number,
    event: PointerEvent<HTMLButtonElement>,
  ) => {
    lastPointerTapRef.current[noteIndex] = Date.now();
    onAnimalTrigger(noteIndex, { x: event.clientX, y: event.clientY });
  };

  const handleClick = (noteIndex: number) => {
    const lastPointerTime = lastPointerTapRef.current[noteIndex] ?? 0;
    if (Date.now() - lastPointerTime < 350) {
      return;
    }
    onAnimalTrigger(noteIndex);
  };

  return (
    <section
      aria-label="动物合唱团演奏台"
      className="mx-auto w-full max-w-5xl rounded-[2rem] border-4 border-emerald-200 bg-gradient-to-b from-emerald-50/95 to-sky-100/90 p-3 shadow-xl sm:p-5"
    >
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3.5">
        {MELODIC_NOTES_BY_PITCH.map(({ index }) => {
          const member = ANIMAL_CHOIR[index];
          const isSinging = activeNoteIndex === member.noteIndex;
          const isTarget = highlightedNoteIndex === member.noteIndex;

          return (
            <button
              key={member.noteIndex}
              type="button"
              onPointerDown={(e) => handlePointerDown(member.noteIndex, e)}
              onClick={() => handleClick(member.noteIndex)}
              aria-label={`${member.name} ${member.numberLabel} ${member.solfege}`}
              data-testid={`choir-note-${member.noteIndex}`}
              className={`relative flex min-h-[126px] cursor-pointer flex-col items-center justify-center rounded-3xl border-4 border-b-8 bg-gradient-to-b px-2 py-2.5 text-slate-800 shadow-md transition-transform select-none sm:min-h-[148px] focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-400 ${
                member.bgClass
              } ${
                isSinging
                  ? 'animate-animal-sing brightness-105'
                  : 'hover:-translate-y-0.5 active:translate-y-1.5 active:border-b-4'
              } ${isTarget ? 'animate-star-beacon ring-4 ring-yellow-300' : ''}`}
            >
              {isTarget && (
                <span
                  data-testid={`star-guide-${member.noteIndex}`}
                  className="absolute -top-3 right-3 z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 border-amber-500 bg-yellow-300 text-amber-800 shadow-md"
                >
                  <Star className="h-5 w-5 fill-amber-500 text-amber-700" aria-hidden="true" />
                </span>
              )}

              {isSinging && (
                <span className="animate-pop-badge pointer-events-none absolute -top-2 left-3 z-20 rounded-full border-2 border-rose-300 bg-white px-2.5 py-0.5 text-sm font-black text-rose-600 shadow">
                  {member.soundWord}
                </span>
              )}

              <AnimalChoirSvg animalId={member.id} singing={isSinging} />

              <div className="mt-1 flex items-center gap-1.5">
                <span className="text-base font-black text-slate-800 sm:text-lg">
                  {member.name}
                </span>
                <span className="rounded-full bg-white/80 px-2 py-0.5 text-xs font-extrabold text-slate-700">
                  {member.numberLabel} {member.solfege}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
