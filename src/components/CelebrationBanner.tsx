import { PartyPopper, RotateCcw, Sparkles, Star } from 'lucide-react';
import { getSongConfig } from '../music/engine';
import type { SongId } from '../music/songs';

interface CelebrationBannerProps {
  songId: SongId;
  earnedStars: number;
  onReplay: () => void;
  onNextSong: () => void;
}

export function CelebrationBanner({
  songId,
  earnedStars,
  onReplay,
  onNextSong,
}: CelebrationBannerProps) {
  const song = getSongConfig(songId);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="儿歌演奏完成庆祝"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/35 p-4 backdrop-blur-xs"
    >
      <div className="w-full max-w-md rounded-[2rem] border-4 border-amber-300 bg-gradient-to-b from-amber-50 to-white p-6 text-center shadow-2xl">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-100 text-amber-600 shadow-inner">
          <PartyPopper className="h-9 w-9" aria-hidden="true" />
        </div>

        <h2 className="mt-3 text-2xl font-black text-slate-800">
          太棒啦！小小演奏家！
        </h2>
        <p className="mt-1 text-base font-bold text-amber-800">
          你成功弹完了 {song.title}
        </p>

        <div className="mt-4 flex items-center justify-center gap-2">
          {Array.from({ length: earnedStars }).map((_, idx) => (
            <Star
              key={idx}
              className="h-10 w-10 fill-amber-400 text-amber-500 drop-shadow-sm"
              aria-hidden="true"
            />
          ))}
        </div>
        <p className="mt-1 text-sm font-extrabold text-emerald-700">
          获得 +{earnedStars} 颗星星！
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onReplay}
            className="inline-flex min-h-[48px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-b-4 border-sky-600 bg-sky-500 px-4 py-2.5 text-base font-black text-white shadow transition-all hover:bg-sky-600 active:translate-y-0.5 active:border-b-2"
          >
            <RotateCcw className="h-5 w-5" aria-hidden="true" />
            <span>再弹一遍</span>
          </button>
          <button
            type="button"
            onClick={onNextSong}
            className="inline-flex min-h-[48px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-b-4 border-amber-600 bg-amber-400 px-4 py-2.5 text-base font-black text-amber-950 shadow transition-all hover:bg-amber-300 active:translate-y-0.5 active:border-b-2"
          >
            <Sparkles className="h-5 w-5" aria-hidden="true" />
            <span>换下一首</span>
          </button>
        </div>
      </div>
    </div>
  );
}
