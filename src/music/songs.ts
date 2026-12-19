import { MELODIC_NOTES, type MelodicPitch } from './instruments';

export type SongId =
  | 'twinkle'
  | 'two-tigers'
  | 'ode-to-joy'
  | 'little-bee'
  | 'happy-birthday';

export interface SongStep {
  noteIndex: number;
  lyric: string;
  durationBeats: number;
}

export interface SongConfig {
  id: SongId;
  title: string;
  subtitle: string;
  tempoMs: number;
  steps: readonly SongStep[];
}

function buildSteps(
  entries: readonly (readonly [MelodicPitch, string, number])[],
): readonly SongStep[] {
  return entries.map(([pitch, lyric, durationBeats]) => {
    const note = MELODIC_NOTES.find((entry) => entry.pitch === pitch);
    if (!note) throw new Error(`Unsupported song pitch: ${pitch}`);
    return { noteIndex: note.index, lyric, durationBeats };
  });
}

export const SONGS: readonly SongConfig[] = [
  {
    id: 'twinkle',
    title: '《小星星》',
    subtitle: '一闪一闪亮晶晶',
    tempoMs: 440,
    steps: buildSteps([
      ['C5', '一', 1],
      ['C5', '闪', 1],
      ['G5', '一', 1],
      ['G5', '闪', 1],
      ['A5', '亮', 1],
      ['A5', '晶', 1],
      ['G5', '晶', 2],
      ['F5', '满', 1],
      ['F5', '天', 1],
      ['E5', '都', 1],
      ['E5', '是', 1],
      ['D5', '小', 1],
      ['D5', '星', 1],
      ['C5', '星', 2],
      ['G5', '挂', 1],
      ['G5', '在', 1],
      ['F5', '天', 1],
      ['F5', '上', 1],
      ['E5', '放', 1],
      ['E5', '光', 1],
      ['D5', '明', 2],
      ['G5', '好', 1],
      ['G5', '像', 1],
      ['F5', '许', 1],
      ['F5', '多', 1],
      ['E5', '小', 1],
      ['E5', '眼', 1],
      ['D5', '睛', 2],
      ['C5', '一', 1],
      ['C5', '闪', 1],
      ['G5', '一', 1],
      ['G5', '闪', 1],
      ['A5', '亮', 1],
      ['A5', '晶', 1],
      ['G5', '晶', 2],
      ['F5', '满', 1],
      ['F5', '天', 1],
      ['E5', '都', 1],
      ['E5', '是', 1],
      ['D5', '小', 1],
      ['D5', '星', 1],
      ['C5', '星', 2],
    ]),
  },
  {
    id: 'two-tigers',
    title: '《两只老虎》',
    subtitle: '跑得快，跑得快',
    tempoMs: 410,
    steps: buildSteps([
      ['C5', '两', 1],
      ['D5', '只', 1],
      ['E5', '老', 1],
      ['C5', '虎', 1],
      ['C5', '两', 1],
      ['D5', '只', 1],
      ['E5', '老', 1],
      ['C5', '虎', 1],
      ['E5', '跑', 1],
      ['F5', '得', 1],
      ['G5', '快', 2],
      ['E5', '跑', 1],
      ['F5', '得', 1],
      ['G5', '快', 2],
      ['G5', '一', 0.75],
      ['A5', '只', 0.75],
      ['G5', '没', 0.75],
      ['F5', '有', 0.75],
      ['E5', '耳', 1],
      ['C5', '朵', 1],
      ['G5', '一', 0.75],
      ['A5', '只', 0.75],
      ['G5', '没', 0.75],
      ['F5', '有', 0.75],
      ['E5', '尾', 1],
      ['C5', '巴', 1],
      ['C5', '真', 1],
      ['G4', '奇', 1],
      ['C5', '怪', 2],
      ['C5', '真', 1],
      ['G4', '奇', 1],
      ['C5', '怪', 2],
    ]),
  },
  {
    id: 'ode-to-joy',
    title: '《欢乐颂》',
    subtitle: '快乐欢唱小乐章',
    tempoMs: 410,
    steps: buildSteps([
      ['E5', '欢', 1],
      ['E5', '乐', 1],
      ['F5', '歌', 1],
      ['G5', '声', 1],
      ['G5', '飞', 1],
      ['F5', '上', 1],
      ['E5', '蓝', 1],
      ['D5', '天', 1],
      ['C5', '快', 1],
      ['C5', '乐', 1],
      ['D5', '音', 1],
      ['E5', '符', 1],
      ['E5', '跳', 1.5],
      ['D5', '起', 0.75],
      ['D5', '舞', 1.75],
      ['E5', '拍', 1],
      ['E5', '拍', 1],
      ['F5', '小', 1],
      ['G5', '手', 1],
      ['G5', '笑', 1],
      ['F5', '眯', 1],
      ['E5', '眯', 1],
      ['D5', '呀', 1],
      ['C5', '大', 1],
      ['C5', '家', 1],
      ['D5', '一', 1],
      ['E5', '起', 1],
      ['D5', '唱', 1.5],
      ['C5', '歌', 0.75],
      ['C5', '啦', 1.75],
    ]),
  },
  {
    id: 'little-bee',
    title: '《小蜜蜂》',
    subtitle: '嗡嗡嗡，采花蜜',
    tempoMs: 400,
    steps: buildSteps([
      ['G5', '嗡', 1],
      ['E5', '嗡', 1],
      ['E5', '嗡', 2],
      ['F5', '嗡', 1],
      ['D5', '嗡', 1],
      ['D5', '嗡', 2],
      ['C5', '大', 1],
      ['D5', '家', 1],
      ['E5', '一', 1],
      ['F5', '起', 1],
      ['G5', '勤', 1],
      ['G5', '做', 1],
      ['G5', '工', 2],
      ['G5', '来', 1],
      ['E5', '匆', 1],
      ['E5', '匆', 2],
      ['F5', '去', 1],
      ['D5', '匆', 1],
      ['D5', '匆', 2],
      ['C5', '做', 1],
      ['E5', '工', 1],
      ['G5', '兴', 1],
      ['G5', '味', 1],
      ['C5', '浓', 2],
    ]),
  },
  {
    id: 'happy-birthday',
    title: '《祝你生日快乐》',
    subtitle: '甜甜祝福送给你',
    tempoMs: 450,
    steps: buildSteps([
      ['G4', '祝', 0.75],
      ['G4', '你', 0.75],
      ['A4', '生', 1],
      ['G4', '日', 1],
      ['C5', '快', 1],
      ['B4', '乐', 2],
      ['G4', '祝', 0.75],
      ['G4', '你', 0.75],
      ['A4', '生', 1],
      ['G4', '日', 1],
      ['D5', '快', 1],
      ['C5', '乐', 2],
      ['G4', '祝', 0.75],
      ['G4', '你', 0.75],
      ['G5', '生', 1],
      ['E5', '日', 1],
      ['C5', '快', 1],
      ['B4', '乐', 1],
      ['A4', '呀', 2],
      ['F5', '祝', 0.75],
      ['F5', '你', 0.75],
      ['E5', '永', 1],
      ['C5', '远', 1],
      ['D5', '快', 1],
      ['C5', '乐', 2],
    ]),
  },
] as const;

export const SONG_MAP: Record<SongId, SongConfig> = SONGS.reduce(
  (acc, song) => {
    acc[song.id] = song;
    return acc;
  },
  {} as Record<SongId, SongConfig>,
);
