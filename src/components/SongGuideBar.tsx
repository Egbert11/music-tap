import { Play, RotateCcw, Square, Star } from 'lucide-react';
import { MELODIC_NOTES } from '../music/instruments';
import {
  getCurrentTargetStep,
  getFollowProgressPercent,
  getSongConfig,
  type FollowGameState,
} from '../music/engine';
import { SONGS, type SongId } from '../music/songs';

interface SongGuideBarProps {
  followState: FollowGameState;
  isDemoPlaying: boolean;
  onSelectSong: (songId: SongId) => void;
  onToggleDemo: () => void;
  onRestartSong: () => void;
}

export function SongGuideBar({
  followState,
  isDemoPlaying,
  onSelectSong,
  onToggleDemo,
  onRestartSong,
}: SongGuideBarProps) {
  const song = getSongConfig(followState.songId);
  const currentStep = getCurrentTargetStep(followState);
  const progressPercent = getFollowProgressPercent(followState);
  const targetNote = currentStep ? MELODIC_NOTES[currentStep.noteIndex] : null;

  const upcomingSteps = song.steps.slice(
    followState.stepIndex,
    followState.stepIndex + 6,
  );

  return (
    <section
      aria-label="儿歌跟弹控制面板"
      className="mx-auto w-full max-w-5xl rounded-3xl border-3 border-amber-300 bg-white/90 p-3 shadow-md backdrop-blur-sm sm:p-4"
    >
      {/* Song selector pills */}
      <div className="flex flex-wrap items-center gap-2">
        {SONGS.map((item) => {
          const selected = item.id === followState.songId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectSong(item.id)}
              aria-pressed={selected}
              className={`min-h-[40px] cursor-pointer rounded-full border-2 border-b-4 px-3.5 py-1 text-sm font-black transition-all active:translate-y-0.5 active:border-b-2 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 ${
                selected
                  ? 'border-amber-500 bg-amber-400 text-amber-950 shadow-sm'
                  : 'border-amber-200 bg-amber-50 text-amber-900 hover:bg-amber-100'
              }`}
            >
              {item.title}
            </button>
          );
        })}
      </div>

      {/* Controls + current target */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onToggleDemo}
            className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-2xl border-2 border-b-4 px-4 py-2 text-sm font-black shadow-sm transition-all active:translate-y-0.5 active:border-b-2 focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-400 ${
              isDemoPlaying
                ? 'border-rose-500 bg-rose-500 text-white hover:bg-rose-600'
                : 'border-sky-500 bg-sky-500 text-white hover:bg-sky-600'
            }`}
          >
            {isDemoPlaying ? (
              <>
                <Square className="h-4 w-4 fill-current" aria-hidden="true" />
                <span>停止示范</span>
              </>
            ) : (
              <>
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                <span>示范听一遍</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onRestartSong}
            aria-label="重新开始这首歌"
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-2xl border-2 border-b-4 border-slate-300 bg-white px-3.5 py-2 text-sm font-black text-slate-700 shadow-sm transition-all hover:bg-slate-50 active:translate-y-0.5 active:border-b-2 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>重头弹</span>
          </button>
        </div>

        {/* Upcoming note bubbles */}
        <div className="flex flex-wrap items-center gap-1.5">
          {targetNote ? (
            <>
              <span className="mr-1 inline-flex items-center gap-1 text-xs font-extrabold text-amber-800 sm:text-sm">
                <Star className="h-4 w-4 fill-amber-400 text-amber-600" aria-hidden="true" />
                跟着星星敲：
              </span>
              {upcomingSteps.map((step, idx) => {
                const n = MELODIC_NOTES[step.noteIndex];
                const isFirst = idx === 0;
                return (
                  <span
                    key={`${followState.stepIndex + idx}-${step.noteIndex}`}
                    style={{ backgroundColor: n.colorHex }}
                    className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-1 text-xs font-black text-white shadow-sm ${
                      isFirst ? 'scale-110 ring-3 ring-yellow-300' : 'opacity-75'
                    }`}
                  >
                    <span>{n.numberLabel}</span>
                    <span>{step.lyric}</span>
                  </span>
                );
              })}
            </>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-sm font-black text-emerald-700">
              <Star className="h-4 w-4 fill-amber-400 text-amber-500" aria-hidden="true" />
              全曲弹完啦！
            </span>
          )}
        </div>
      </div>

      {/* Progress bar */}
      <div className="mt-3 flex items-center gap-3">
        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progressPercent}
          aria-label="儿歌完成进度"
          className="h-4 flex-1 overflow-hidden rounded-full bg-amber-100 p-0.5 shadow-inner"
        >
          <div
            style={{ width: `${progressPercent}%` }}
            className="h-full rounded-full bg-gradient-to-r from-amber-400 via-rose-400 to-emerald-400 transition-all duration-300"
          />
        </div>
        <span className="min-w-[68px] text-right text-xs font-black text-amber-900 sm:text-sm">
          {followState.stepIndex} / {followState.totalSteps}
        </span>
      </div>
    </section>
  );
}
