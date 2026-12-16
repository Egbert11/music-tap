import { useRef, type PointerEvent } from 'react';
import { DRUM_PADS, type DrumPadId } from '../music/instruments';
import { DrumPadSvg } from './InstrumentFaces';

interface DrumKitStageProps {
  activePadId: DrumPadId | null;
  hitTick: number;
  onDrumTrigger: (padId: DrumPadId, coords?: { x: number; y: number }) => void;
}

export function DrumKitStage({
  activePadId,
  hitTick,
  onDrumTrigger,
}: DrumKitStageProps) {
  const lastPointerTapRef = useRef<Partial<Record<DrumPadId, number>>>({});

  const handlePointerDown = (
    padId: DrumPadId,
    event: PointerEvent<HTMLButtonElement>,
  ) => {
    lastPointerTapRef.current[padId] = Date.now();
    onDrumTrigger(padId, { x: event.clientX, y: event.clientY });
  };

  const handleClick = (padId: DrumPadId) => {
    const lastPointerTime = lastPointerTapRef.current[padId] ?? 0;
    if (Date.now() - lastPointerTime < 350) {
      return;
    }
    onDrumTrigger(padId);
  };

  const topPads = DRUM_PADS.slice(2); // cymbal, woodblock, shaker
  const mainPads = DRUM_PADS.slice(0, 2); // kick, snare

  const renderPad = (pad: (typeof DRUM_PADS)[number], isLarge = false) => {
    const isHit = activePadId === pad.id;
    return (
      <button
        key={pad.id}
        type="button"
        onPointerDown={(e) => handlePointerDown(pad.id, e)}
        onClick={() => handleClick(pad.id)}
        aria-label={`${pad.name} ${pad.subtitle}`}
        data-testid={`drum-pad-${pad.id}`}
        className={`relative flex cursor-pointer flex-col items-center justify-center rounded-[2rem] border-4 border-b-8 bg-gradient-to-b p-3 text-white shadow-lg transition-transform select-none focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 ${
          pad.bgClass
        } ${
          isLarge ? 'min-h-[146px] sm:min-h-[168px]' : 'min-h-[126px] sm:min-h-[146px]'
        } ${
          isHit
            ? 'animate-pad-hit brightness-110'
            : 'hover:-translate-y-0.5 active:translate-y-1.5 active:border-b-4'
        }`}
      >
        {isHit && (
          <span
            key={`${pad.id}-${hitTick}`}
            className="animate-pop-badge pointer-events-none absolute -top-4 z-20 rounded-full border-2 border-amber-400 bg-white px-3 py-0.5 text-base font-black text-rose-600 shadow-md"
          >
            {pad.soundWord}
          </span>
        )}

        <DrumPadSvg padId={pad.id} />

        <span className="mt-1.5 text-xl font-black tracking-wide drop-shadow-sm sm:text-2xl">
          {pad.name}
        </span>
        <span className="text-xs font-bold text-white/95 sm:text-sm">
          {pad.subtitle}
        </span>
        <span className="mt-1 hidden rounded-full bg-black/15 px-2.5 py-0.5 text-[11px] font-bold text-white/90 lg:inline-block">
          {pad.badgeText}
        </span>
      </button>
    );
  };

  return (
    <section
      aria-label="恐龙架子鼓演奏台"
      className="mx-auto w-full max-w-4xl rounded-[2rem] border-4 border-orange-200 bg-gradient-to-b from-amber-50/95 to-orange-100/90 p-3 shadow-xl sm:p-5"
    >
      <div className="grid grid-cols-3 gap-2.5 sm:gap-4">
        {topPads.map((pad) => renderPad(pad, false))}
      </div>
      <div className="mt-3 grid grid-cols-2 gap-3 sm:mt-4 sm:gap-5">
        {mainPads.map((pad) => renderPad(pad, true))}
      </div>
    </section>
  );
}
