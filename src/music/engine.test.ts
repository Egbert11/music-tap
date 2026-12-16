import { describe, expect, it } from 'vitest';
import {
  ANIMAL_CHOIR,
  DRUM_PADS,
  MELODIC_NOTES,
  resolveDrumShortcut,
  resolveMelodicShortcut,
} from './instruments';
import {
  STARS_PER_SONG_COMPLETION,
  STARS_STORAGE_KEY,
  computeDemoStepDelays,
  createFollowState,
  getCurrentTargetStep,
  getFollowProgressPercent,
  handleFollowNoteTap,
  loadSavedStars,
  saveStars,
  type StorageLike,
} from './engine';
import { SONGS } from './songs';

describe('instruments configuration', () => {
  it('defines 8 graduated C5-C6 melodic notes for the xylophone and choir', () => {
    expect(MELODIC_NOTES).toHaveLength(8);
    expect(MELODIC_NOTES[0].pitch).toBe('C5');
    expect(MELODIC_NOTES[7].pitch).toBe('C6');

    for (let i = 1; i < MELODIC_NOTES.length; i += 1) {
      expect(MELODIC_NOTES[i].freq).toBeGreaterThan(MELODIC_NOTES[i - 1].freq);
      expect(MELODIC_NOTES[i].heightPercent).toBeLessThan(
        MELODIC_NOTES[i - 1].heightPercent,
      );
    }

    expect(ANIMAL_CHOIR).toHaveLength(8);
    ANIMAL_CHOIR.forEach((member, idx) => {
      expect(member.noteIndex).toBe(idx);
    });
  });

  it('defines all 5 dino drum kit pads', () => {
    expect(DRUM_PADS.map((p) => p.name)).toEqual([
      '大鼓',
      '小军鼓',
      '亮晶晶吊镲',
      '小木鱼',
      '摇摇沙锤',
    ]);
  });

  it('resolves keyboard shortcuts for melodic instruments and drums', () => {
    expect(resolveMelodicShortcut('1')).toBe(0);
    expect(resolveMelodicShortcut('a')).toBe(0);
    expect(resolveMelodicShortcut('K')).toBe(7);
    expect(resolveMelodicShortcut('z')).toBeNull();

    expect(resolveDrumShortcut(' ')).toBe('kick');
    expect(resolveDrumShortcut('S')).toBe('snare');
    expect(resolveDrumShortcut('5')).toBe('shaker');
    expect(resolveDrumShortcut('9')).toBeNull();
  });
});

describe('songs catalog', () => {
  it('includes all 5 required songs with valid note indices and lyrics', () => {
    expect(SONGS.map((s) => s.title)).toEqual([
      '《小星星》',
      '《两只老虎》',
      '《欢乐颂》',
      '《小蜜蜂》',
      '《祝你生日快乐》',
    ]);

    for (const song of SONGS) {
      expect(song.steps.length).toBeGreaterThan(10);
      expect(song.tempoMs).toBeGreaterThan(200);
      for (const step of song.steps) {
        expect(step.noteIndex).toBeGreaterThanOrEqual(0);
        expect(step.noteIndex).toBeLessThan(8);
        expect(step.lyric.trim().length).toBeGreaterThan(0);
        expect(step.durationBeats).toBeGreaterThan(0);
      }
    }
  });
});

describe('follow-along progression engine', () => {
  it('advances only on matching note taps without penalizing wrong taps', () => {
    let state = createFollowState('twinkle');
    expect(state.stepIndex).toBe(0);
    expect(getFollowProgressPercent(state)).toBe(0);

    const firstTarget = getCurrentTargetStep(state)!;
    const wrongNote = (firstTarget.noteIndex + 1) % 8;

    state = handleFollowNoteTap(state, wrongNote);
    expect(state.stepIndex).toBe(0);
    expect(state.lastAttemptMatched).toBe(false);
    expect(state.completed).toBe(false);

    state = handleFollowNoteTap(state, firstTarget.noteIndex);
    expect(state.stepIndex).toBe(1);
    expect(state.lastAttemptMatched).toBe(true);
    expect(getFollowProgressPercent(state)).toBeGreaterThan(0);
  });

  it('completes a song and awards stars once all steps are tapped', () => {
    const song = SONGS.find((s) => s.id === 'little-bee')!;
    let state = createFollowState('little-bee');

    for (const step of song.steps) {
      state = handleFollowNoteTap(state, step.noteIndex);
    }

    expect(state.completed).toBe(true);
    expect(state.stepIndex).toBe(song.steps.length);
    expect(state.earnedStars).toBe(STARS_PER_SONG_COMPLETION);
    expect(getFollowProgressPercent(state)).toBe(100);
    expect(getCurrentTargetStep(state)).toBeNull();

    // Extra taps after completion are ignored safely
    const afterExtra = handleFollowNoteTap(state, 0);
    expect(afterExtra).toBe(state);
  });

  it('computes strictly increasing demo delays for every song step', () => {
    const song = SONGS[0];
    const delays = computeDemoStepDelays(song);
    expect(delays).toHaveLength(song.steps.length);
    expect(delays[0]).toBe(0);
    for (let i = 1; i < delays.length; i += 1) {
      expect(delays[i]).toBeGreaterThan(delays[i - 1]);
    }
  });
});

describe('stars persistence helpers', () => {
  it('saves and loads star counts safely', () => {
    const store = new Map<string, string>();
    const memoryStorage: StorageLike = {
      getItem: (key) => store.get(key) ?? null,
      setItem: (key, value) => {
        store.set(key, value);
      },
    };

    expect(loadSavedStars(memoryStorage)).toBe(0);
    saveStars(12, memoryStorage);
    expect(store.get(STARS_STORAGE_KEY)).toBe('12');
    expect(loadSavedStars(memoryStorage)).toBe(12);
  });

  it('falls back to 0 when storage throws or contains invalid values', () => {
    const brokenStorage: StorageLike = {
      getItem: () => {
        throw new Error('Blocked');
      },
      setItem: () => {
        throw new Error('Blocked');
      },
    };
    expect(loadSavedStars(brokenStorage)).toBe(0);
    expect(saveStars(5, brokenStorage)).toBe(5);

    const corruptStorage: StorageLike = {
      getItem: () => 'not-a-number',
      setItem: () => {},
    };
    expect(loadSavedStars(corruptStorage)).toBe(0);
  });
});
