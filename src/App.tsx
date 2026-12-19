import { useCallback, useEffect, useRef, useState } from 'react';
import { resolvePlaygroundUrl } from './lib/portal';
import confetti from 'canvas-confetti';
import {
  Drum,
  Home,
  Music,
  Sparkles,
  Star,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AnimalChoirStage } from './components/AnimalChoirStage';
import { CelebrationBanner } from './components/CelebrationBanner';
import { DrumKitStage } from './components/DrumKitStage';
import {
  FloatingNotesLayer,
  type FloatingNoteParticle,
} from './components/FloatingNotesLayer';
import { SongGuideBar } from './components/SongGuideBar';
import { XylophoneStage } from './components/XylophoneStage';
import { musicAudio } from './music/audio';
import {
  computeDemoStepDelays,
  createFollowState,
  getCurrentTargetStep,
  getSongConfig,
  handleFollowNoteTap,
  loadSavedStars,
  saveStars,
  type FollowGameState,
} from './music/engine';
import {
  ANIMAL_CHOIR,
  DRUM_PADS,
  INSTRUMENTS,
  MELODIC_NOTES,
  resolveDrumShortcut,
  resolveMelodicShortcut,
  type DrumPadId,
  type InstrumentId,
  type PlayMode,
} from './music/instruments';
import { SONGS, type SongId } from './music/songs';

const NOTE_SYMBOLS = ['♪', '♫', '★', '♬', '✦'] as const;

export function App() {
  const [instrument, setInstrument] = useState<InstrumentId>('xylophone');
  const [mode, setMode] = useState<PlayMode>('free');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [volume, setVolume] = useState(0.8);
  const [totalStars, setTotalStars] = useState<number>(() => loadSavedStars());
  const [followState, setFollowState] = useState<FollowGameState>(() =>
    createFollowState('twinkle'),
  );
  const [activeNoteIndex, setActiveNoteIndex] = useState<number | null>(null);
  const [demoNoteIndex, setDemoNoteIndex] = useState<number | null>(null);
  const [isDemoPlaying, setIsDemoPlaying] = useState(false);
  const [activeDrumId, setActiveDrumId] = useState<DrumPadId | null>(null);
  const [drumHitTick, setDrumHitTick] = useState(0);
  const [particles, setParticles] = useState<FloatingNoteParticle[]>([]);
  const [stageBanner, setStageBanner] = useState<string>(
    '点一点彩色音条，弹奏你的第一段小旋律！',
  );

  const stageRef = useRef<HTMLDivElement | null>(null);
  const particleIdRef = useRef(0);
  const activeNoteTimerRef = useRef<number | null>(null);
  const activeDrumTimerRef = useRef<number | null>(null);
  const demoTimersRef = useRef<number[]>([]);
  const particleTimersRef = useRef<Set<number>>(new Set());

  const clearDemoPlayback = useCallback(() => {
    for (const timer of demoTimersRef.current) {
      window.clearTimeout(timer);
    }
    demoTimersRef.current = [];
    setIsDemoPlaying(false);
    setDemoNoteIndex(null);
  }, []);

  useEffect(() => {
    const particleTimers = particleTimersRef.current;
    return () => {
      if (activeNoteTimerRef.current !== null) {
        window.clearTimeout(activeNoteTimerRef.current);
      }
      if (activeDrumTimerRef.current !== null) {
        window.clearTimeout(activeDrumTimerRef.current);
      }
      for (const timer of demoTimersRef.current) {
        window.clearTimeout(timer);
      }
      for (const timer of particleTimers) {
        window.clearTimeout(timer);
      }
      particleTimers.clear();
    };
  }, []);

  const spawnNoteParticles = useCallback(
    (color: string, coords?: { x: number; y: number }) => {
      let baseX = coords?.x ?? 0;
      let baseY = coords?.y ?? 0;

      if (!coords || (coords.x === 0 && coords.y === 0)) {
        const rect = stageRef.current?.getBoundingClientRect();
        if (rect) {
          baseX = rect.left + rect.width * (0.25 + Math.random() * 0.5);
          baseY = rect.top + rect.height * 0.45;
        } else {
          baseX = 240;
          baseY = 260;
        }
      }

      const createdIds: number[] = [];
      const newParticles: FloatingNoteParticle[] = [0, 1].map((offsetIdx) => {
        particleIdRef.current += 1;
        const id = particleIdRef.current;
        createdIds.push(id);
        return {
          id,
          x: baseX + (offsetIdx === 0 ? -16 : 18),
          y: baseY - offsetIdx * 10,
          symbol: NOTE_SYMBOLS[(id + offsetIdx) % NOTE_SYMBOLS.length],
          color,
        };
      });

      setParticles((prev) => [...prev.slice(-18), ...newParticles]);

      const cleanupTimer = window.setTimeout(() => {
        particleTimersRef.current.delete(cleanupTimer);
        setParticles((prev) => prev.filter((p) => !createdIds.includes(p.id)));
      }, 950);
      particleTimersRef.current.add(cleanupTimer);
    },
    [],
  );

  const playInstrumentNoteSound = useCallback(
    (targetInstrument: InstrumentId, noteIndex: number) => {
      const audioOptions = { enabled: soundEnabled, volume };
      if (targetInstrument === 'choir') {
        const animal = ANIMAL_CHOIR[noteIndex];
        if (animal) {
          musicAudio.playAnimalNote(animal.id, noteIndex, audioOptions);
        }
      } else {
        musicAudio.playXylophoneNote(noteIndex, audioOptions);
      }
    },
    [soundEnabled, volume],
  );

  const handleMelodicNoteTrigger = useCallback(
    (noteIndex: number, coords?: { x: number; y: number }) => {
      musicAudio.unlock();
      if (isDemoPlaying) {
        clearDemoPlayback();
      }

      const note = MELODIC_NOTES[noteIndex];
      if (!note) return;

      playInstrumentNoteSound(instrument, noteIndex);

      setActiveNoteIndex(noteIndex);
      if (activeNoteTimerRef.current !== null) {
        window.clearTimeout(activeNoteTimerRef.current);
      }
      activeNoteTimerRef.current = window.setTimeout(() => {
        setActiveNoteIndex((prev) => (prev === noteIndex ? null : prev));
      }, 320);

      spawnNoteParticles(note.colorHex, coords);

      if (mode === 'follow') {
        const prev = followState;
        const next = handleFollowNoteTap(prev, noteIndex);
        setFollowState(next);

        if (next.completed && !prev.completed) {
          const updatedTotal = saveStars(totalStars + next.earnedStars);
          setTotalStars(updatedTotal);
          setStageBanner(`太棒啦！你弹完了 ${getSongConfig(prev.songId).title}！`);
          musicAudio.playCelebrationChime({ enabled: soundEnabled, volume });
          try {
            void confetti({
              particleCount: 85,
              spread: 75,
              origin: { y: 0.58 },
            });
          } catch {
            // Ignore confetti error in non-canvas environments
          }
        } else if (next.lastAttemptMatched) {
          const nextStep = getCurrentTargetStep(next);
          if (nextStep) {
            const targetNote = MELODIC_NOTES[nextStep.noteIndex];
            setStageBanner(
              `真棒！下一个音：${targetNote.numberLabel} ${targetNote.solfege}「${nextStep.lyric}」`,
            );
          }
        } else {
          const currentTarget = getCurrentTargetStep(prev);
          if (currentTarget) {
            const targetNote = MELODIC_NOTES[currentTarget.noteIndex];
            setStageBanner(
              `声音真好听！跟着金色星星敲 ${targetNote.numberLabel} ${targetNote.solfege} 哦`,
            );
          }
        }
      } else {
        if (instrument === 'choir') {
          const animal = ANIMAL_CHOIR[noteIndex];
          setStageBanner(`${animal.name}唱出 ${animal.soundWord} (${note.numberLabel} ${note.solfege})`);
        } else {
          setStageBanner(`叮咚！${note.numberLabel} ${note.solfege} (${note.pitch})`);
        }
      }
    },
    [
      clearDemoPlayback,
      followState,
      instrument,
      isDemoPlaying,
      mode,
      playInstrumentNoteSound,
      soundEnabled,
      spawnNoteParticles,
      totalStars,
      volume,
    ],
  );

  const handleDrumTrigger = useCallback(
    (padId: DrumPadId, coords?: { x: number; y: number }) => {
      musicAudio.unlock();
      const pad = DRUM_PADS.find((p) => p.id === padId);
      if (!pad) return;

      musicAudio.playDrumPad(padId, { enabled: soundEnabled, volume });
      setActiveDrumId(padId);
      setDrumHitTick((tick) => tick + 1);

      if (activeDrumTimerRef.current !== null) {
        window.clearTimeout(activeDrumTimerRef.current);
      }
      activeDrumTimerRef.current = window.setTimeout(() => {
        setActiveDrumId((prev) => (prev === padId ? null : prev));
      }, 280);

      spawnNoteParticles(pad.colorHex, coords);
      setStageBanner(`${pad.name}：${pad.soundWord}`);
    },
    [soundEnabled, spawnNoteParticles, volume],
  );

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.repeat || event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT')
      ) {
        return;
      }

      if (instrument === 'drums') {
        const padId = resolveDrumShortcut(event.key);
        if (padId) {
          if (event.key === ' ') {
            event.preventDefault();
          }
          handleDrumTrigger(padId);
        }
        return;
      }

      const noteIndex = resolveMelodicShortcut(event.key);
      if (noteIndex !== null) {
        handleMelodicNoteTrigger(noteIndex);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleDrumTrigger, handleMelodicNoteTrigger, instrument]);

  const handleSelectInstrument = (nextInstrument: InstrumentId) => {
    musicAudio.unlock();
    clearDemoPlayback();
    setInstrument(nextInstrument);

    if (nextInstrument === 'drums') {
      if (mode === 'follow') {
        setMode('free');
      }
      setStageBanner('恐龙架子鼓准备好啦！咚咚嗒敲起来！');
    } else if (nextInstrument === 'choir') {
      setStageBanner(
        mode === 'follow'
          ? '动物合唱团跟着金色星星一起唱儿歌吧！'
          : '点一点小动物，听听大家唱歌的声音！',
      );
    } else {
      setStageBanner(
        mode === 'follow'
          ? '跟着闪烁的金色星星敲响彩虹木琴吧！'
          : '点一点彩色音条，弹奏你的第一段小旋律！',
      );
    }
  };

  const handleSelectMode = (nextMode: PlayMode) => {
    musicAudio.unlock();
    clearDemoPlayback();
    setMode(nextMode);

    if (nextMode === 'follow') {
      if (instrument === 'drums') {
        setInstrument('xylophone');
      }
      setFollowState((prev) => createFollowState(prev.songId));
      setStageBanner('跟着亮晶晶的金色星星一起弹儿歌吧！');
    } else {
      setStageBanner('自由敲敲乐模式：想怎么敲就怎么敲！');
    }
  };

  const handleSelectSong = (songId: SongId) => {
    musicAudio.unlock();
    clearDemoPlayback();
    const nextState = createFollowState(songId);
    setFollowState(nextState);
    const first = getCurrentTargetStep(nextState);
    if (first) {
      const note = MELODIC_NOTES[first.noteIndex];
      setStageBanner(
        `已切换 ${getSongConfig(songId).title}，先敲 ${note.numberLabel} ${note.solfege}「${first.lyric}」！`,
      );
    }
  };

  const handleRestartSong = () => {
    musicAudio.unlock();
    clearDemoPlayback();
    setFollowState((prev) => createFollowState(prev.songId));
    setStageBanner('重新开始！跟着金色星星慢慢敲！');
  };

  const handleNextSong = () => {
    const currentIdx = SONGS.findIndex((s) => s.id === followState.songId);
    const nextSong = SONGS[(currentIdx + 1) % SONGS.length];
    handleSelectSong(nextSong.id);
  };

  const handleToggleDemo = () => {
    musicAudio.unlock();
    if (isDemoPlaying) {
      clearDemoPlayback();
      setStageBanner('示范已暂停，轮到宝宝试试看啦！');
      return;
    }

    const song = getSongConfig(followState.songId);
    const delays = computeDemoStepDelays(song);
    setIsDemoPlaying(true);
    setStageBanner(`正在示范演奏 ${song.title}，仔细听哦！`);

    const timers: number[] = [];
    song.steps.forEach((step, idx) => {
      const delay = delays[idx];
      const timer = window.setTimeout(() => {
        playInstrumentNoteSound(instrument, step.noteIndex);
        setDemoNoteIndex(step.noteIndex);
        const note = MELODIC_NOTES[step.noteIndex];
        spawnNoteParticles(note.colorHex);
      }, delay);
      timers.push(timer);
    });

    const lastStep = song.steps[song.steps.length - 1];
    const totalDuration =
      (delays[delays.length - 1] ?? 0) +
      Math.round((lastStep?.durationBeats ?? 1) * song.tempoMs) +
      160;

    const endTimer = window.setTimeout(() => {
      clearDemoPlayback();
      setStageBanner('示范完啦，跟着金色星星自己弹一遍吧！');
    }, totalDuration);
    timers.push(endTimer);

    demoTimersRef.current = timers;
  };

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    if (next) {
      musicAudio.unlock();
      musicAudio.playXylophoneNote(0, { enabled: true, volume });
    } else {
      clearDemoPlayback();
    }
  };

  const unlockStageAudio = () => {
    if (soundEnabled && volume > 0) musicAudio.unlock();
  };

  const targetStep = mode === 'follow' ? getCurrentTargetStep(followState) : null;
  const highlightedNoteIndex = isDemoPlaying
    ? demoNoteIndex
    : targetStep
      ? targetStep.noteIndex
      : null;

  return (
    <div className="safe-pad relative flex min-h-dvh flex-col justify-between gap-3 sm:gap-4">
      <FloatingNotesLayer particles={particles} />

      {/* Top Navigation & Audio Controls */}
      <header className="relative z-20 mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2">
          <a
            href={resolvePlaygroundUrl()}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border-2 border-b-4 border-sky-300 bg-white/90 px-3.5 py-1.5 text-sm font-black text-sky-700 shadow-sm transition-all hover:bg-sky-50 active:translate-y-0.5 active:border-b-2 focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-400"
          >
            <Home className="h-4 w-4 text-sky-500" aria-hidden="true" />
            <span>乐园首页</span>
          </a>

          <div
            aria-label={`已收集 ${totalStars} 颗星星`}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border-2 border-amber-300 bg-amber-50/95 px-3.5 py-1.5 text-sm font-black text-amber-800 shadow-sm"
          >
            <Star
              className="h-4 w-4 fill-amber-400 text-amber-500"
              aria-hidden="true"
            />
            <span data-testid="star-count">{totalStars}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <label className="hidden items-center gap-2 rounded-full border-2 border-white/80 bg-white/85 px-3 py-1.5 text-xs font-extrabold text-slate-600 shadow-sm sm:inline-flex">
            <span>音量</span>
            <input
              type="range"
              min={0}
              max={100}
              value={Math.round(volume * 100)}
              onChange={(e) => {
                const nextVol = Number(e.target.value) / 100;
                setVolume(nextVol);
                if (nextVol > 0 && !soundEnabled) {
                  setSoundEnabled(true);
                }
              }}
              aria-label="主音量"
              className="h-2 w-20 cursor-pointer accent-amber-500"
            />
          </label>

          <button
            type="button"
            onClick={handleToggleSound}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? '关闭声音' : '开启声音'}
            className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full border-2 border-b-4 px-3.5 py-1.5 text-sm font-black shadow-sm transition-all active:translate-y-0.5 active:border-b-2 focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 ${
              soundEnabled
                ? 'border-amber-300 border-b-amber-400 bg-amber-50/95 text-amber-800 hover:bg-amber-100'
                : 'border-slate-300 border-b-slate-400 bg-white/90 text-slate-500 hover:bg-slate-50'
            }`}
          >
            {soundEnabled ? (
              <>
                <Volume2 className="h-5 w-5 text-amber-500" aria-hidden="true" />
                <span>声音开</span>
              </>
            ) : (
              <>
                <VolumeX className="h-5 w-5 text-slate-400" aria-hidden="true" />
                <span>已静音</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Music Stage */}
      <main
        ref={stageRef}
        onPointerUpCapture={(event) => {
          // Touch and pen can grant audio activation only after release.
          if (event.pointerType !== 'mouse') unlockStageAudio();
        }}
        onClickCapture={unlockStageAudio}
        className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center gap-3 sm:gap-4"
      >
        {/* Title & Switchers */}
        <div className="flex w-full flex-col items-center gap-2.5 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/75 px-4 py-1 text-xs font-black text-rose-600 shadow-xs sm:text-sm">
            <Music className="h-4 w-4 text-rose-500" aria-hidden="true" />
            <span>音乐敲敲乐 · 宝宝小小演奏家</span>
          </div>

          {/* Instrument Tabs + Mode Switcher */}
          <div className="flex w-full flex-wrap items-center justify-center gap-2">
            {/* 3 Instruments */}
            <div
              role="group"
              aria-label="选择乐器"
              className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-3xl border-2 border-white/80 bg-white/75 p-1.5 shadow-sm backdrop-blur-xs"
            >
              {INSTRUMENTS.map((item) => {
                const selected = item.id === instrument;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectInstrument(item.id)}
                    aria-pressed={selected}
                    className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-2xl px-3.5 py-2 text-sm font-black transition-all sm:px-4 sm:text-base focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 ${
                      selected
                        ? `bg-gradient-to-r ${item.accentClass} text-white shadow`
                        : 'text-slate-700 hover:bg-amber-50'
                    }`}
                  >
                    {item.id === 'drums' ? (
                      <Drum className="h-4 w-4" aria-hidden="true" />
                    ) : item.id === 'choir' ? (
                      <Sparkles className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Music className="h-4 w-4" aria-hidden="true" />
                    )}
                    <span>{item.name}</span>
                  </button>
                );
              })}
            </div>

            {/* 2 Modes */}
            <div
              role="group"
              aria-label="选择玩法模式"
              className="inline-flex items-center gap-1.5 rounded-3xl border-2 border-white/80 bg-white/75 p-1.5 shadow-sm backdrop-blur-xs"
            >
              <button
                type="button"
                onClick={() => handleSelectMode('free')}
                aria-pressed={mode === 'free'}
                className={`min-h-[44px] cursor-pointer rounded-2xl px-3.5 py-2 text-sm font-black transition-all sm:text-base focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-400 ${
                  mode === 'free'
                    ? 'bg-sky-500 text-white shadow'
                    : 'text-slate-700 hover:bg-sky-50'
                }`}
              >
                自由敲敲乐
              </button>
              <button
                type="button"
                onClick={() => handleSelectMode('follow')}
                aria-pressed={mode === 'follow'}
                className={`inline-flex min-h-[44px] cursor-pointer items-center gap-1 rounded-2xl px-3.5 py-2 text-sm font-black transition-all sm:text-base focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 ${
                  mode === 'follow'
                    ? 'bg-amber-400 text-amber-950 shadow'
                    : 'text-slate-700 hover:bg-amber-50'
                }`}
              >
                <Star className="h-4 w-4 fill-current" aria-hidden="true" />
                <span>跟着星星弹儿歌</span>
              </button>
            </div>
          </div>

          {/* Live feedback banner */}
          <p
            role="status"
            aria-live="polite"
            className="rounded-full bg-white/85 px-4 py-1.5 text-sm font-extrabold text-slate-700 shadow-xs sm:text-base"
          >
            {stageBanner}
          </p>
        </div>

        {/* Song Guide Panel when in Follow mode */}
        {mode === 'follow' && instrument !== 'drums' && (
          <SongGuideBar
            followState={followState}
            isDemoPlaying={isDemoPlaying}
            onSelectSong={handleSelectSong}
            onToggleDemo={handleToggleDemo}
            onRestartSong={handleRestartSong}
          />
        )}

        {/* Active Instrument Stage */}
        {instrument === 'xylophone' && (
          <XylophoneStage
            activeNoteIndex={isDemoPlaying ? demoNoteIndex : activeNoteIndex}
            highlightedNoteIndex={highlightedNoteIndex}
            onNoteTrigger={handleMelodicNoteTrigger}
          />
        )}

        {instrument === 'drums' && (
          <DrumKitStage
            activePadId={activeDrumId}
            hitTick={drumHitTick}
            onDrumTrigger={handleDrumTrigger}
          />
        )}

        {instrument === 'choir' && (
          <AnimalChoirStage
            activeNoteIndex={isDemoPlaying ? demoNoteIndex : activeNoteIndex}
            highlightedNoteIndex={highlightedNoteIndex}
            onAnimalTrigger={handleMelodicNoteTrigger}
          />
        )}
      </main>

      {/* Footer hint */}
      <footer className="relative z-10 mx-auto w-full max-w-5xl text-center text-xs font-bold text-slate-500">
        支持多指触控敲击，电脑端也可用键盘 <span className="font-black">1-8</span> 或{' '}
        <span className="font-black">A S D F G H J K</span> 演奏，低音用 <span className="font-black">Z X C</span>
      </footer>

      {/* Song completion celebration */}
      {mode === 'follow' && followState.completed && (
        <CelebrationBanner
          songId={followState.songId}
          earnedStars={followState.earnedStars}
          onReplay={handleRestartSong}
          onNextSong={handleNextSong}
        />
      )}
    </div>
  );
}
