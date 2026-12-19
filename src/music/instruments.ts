export type InstrumentId = 'xylophone' | 'drums' | 'choir';

export type PlayMode = 'free' | 'follow';

export type DrumPadId = 'kick' | 'snare' | 'cymbal' | 'woodblock' | 'shaker';

export type AnimalId =
  | 'cat'
  | 'dog'
  | 'duck'
  | 'frog'
  | 'sheep'
  | 'cow'
  | 'bird'
  | 'dino';

export type XylophoneFaceId =
  | 'star'
  | 'cat'
  | 'bear'
  | 'frog'
  | 'duck'
  | 'rabbit'
  | 'dino'
  | 'crown-star';

export interface MelodicNote {
  index: number;
  numberLabel: string;
  solfege: string;
  pitch: string;
  freq: number;
  shortcuts: readonly string[];
  colorHex: string;
  borderHex: string;
  bgClass: string;
  face: XylophoneFaceId;
  heightPercent: number;
}

export interface DrumPadConfig {
  id: DrumPadId;
  name: string;
  subtitle: string;
  soundWord: string;
  shortcuts: readonly string[];
  colorHex: string;
  bgClass: string;
  badgeText: string;
}

export interface AnimalChoirMember {
  id: AnimalId;
  noteIndex: number;
  name: string;
  soundWord: string;
  solfege: string;
  numberLabel: string;
  shortcuts: readonly string[];
  colorHex: string;
  bgClass: string;
}

export interface InstrumentTabConfig {
  id: InstrumentId;
  name: string;
  shortName: string;
  supportsFollowMode: boolean;
  accentClass: string;
}

export const INSTRUMENTS: readonly InstrumentTabConfig[] = [
  {
    id: 'xylophone',
    name: '彩虹木琴',
    shortName: '木琴',
    supportsFollowMode: true,
    accentClass: 'from-rose-400 to-amber-400',
  },
  {
    id: 'drums',
    name: '恐龙架子鼓',
    shortName: '架子鼓',
    supportsFollowMode: false,
    accentClass: 'from-orange-400 to-red-500',
  },
  {
    id: 'choir',
    name: '动物合唱团',
    shortName: '合唱团',
    supportsFollowMode: true,
    accentClass: 'from-emerald-400 to-sky-500',
  },
] as const;

const melodicNotes = [
  {
    index: 0,
    numberLabel: '1',
    solfege: 'Do',
    pitch: 'C5',
    freq: 523.25,
    shortcuts: ['1', 'a'],
    colorHex: '#fb7185',
    borderHex: '#e11d48',
    bgClass: 'bg-gradient-to-b from-rose-400 to-rose-500 border-rose-700',
    face: 'star',
    heightPercent: 88,
  },
  {
    index: 1,
    numberLabel: '2',
    solfege: 'Re',
    pitch: 'D5',
    freq: 587.33,
    shortcuts: ['2', 's'],
    colorHex: '#fb923c',
    borderHex: '#ea580c',
    bgClass: 'bg-gradient-to-b from-orange-400 to-orange-500 border-orange-700',
    face: 'cat',
    heightPercent: 84,
  },
  {
    index: 2,
    numberLabel: '3',
    solfege: 'Mi',
    pitch: 'E5',
    freq: 659.25,
    shortcuts: ['3', 'd'],
    colorHex: '#facc15',
    borderHex: '#ca8a04',
    bgClass: 'bg-gradient-to-b from-amber-300 to-amber-400 border-amber-600',
    face: 'duck',
    heightPercent: 80,
  },
  {
    index: 3,
    numberLabel: '4',
    solfege: 'Fa',
    pitch: 'F5',
    freq: 698.46,
    shortcuts: ['4', 'f'],
    colorHex: '#4ade80',
    borderHex: '#16a34a',
    bgClass: 'bg-gradient-to-b from-emerald-400 to-emerald-500 border-emerald-700',
    face: 'frog',
    heightPercent: 76,
  },
  {
    index: 4,
    numberLabel: '5',
    solfege: 'Sol',
    pitch: 'G5',
    freq: 783.99,
    shortcuts: ['5', 'g'],
    colorHex: '#2dd4bf',
    borderHex: '#0d9488',
    bgClass: 'bg-gradient-to-b from-teal-400 to-teal-500 border-teal-700',
    face: 'bear',
    heightPercent: 72,
  },
  {
    index: 5,
    numberLabel: '6',
    solfege: 'La',
    pitch: 'A5',
    freq: 880.0,
    shortcuts: ['6', 'h'],
    colorHex: '#38bdf8',
    borderHex: '#0284c7',
    bgClass: 'bg-gradient-to-b from-sky-400 to-sky-500 border-sky-700',
    face: 'rabbit',
    heightPercent: 68,
  },
  {
    index: 6,
    numberLabel: '7',
    solfege: 'Si',
    pitch: 'B5',
    freq: 987.77,
    shortcuts: ['7', 'j'],
    colorHex: '#818cf8',
    borderHex: '#4f46e5',
    bgClass: 'bg-gradient-to-b from-indigo-400 to-indigo-500 border-indigo-700',
    face: 'dino',
    heightPercent: 64,
  },
  {
    index: 7,
    numberLabel: '8',
    solfege: "Do'",
    pitch: 'C6',
    freq: 1046.5,
    shortcuts: ['8', 'k'],
    colorHex: '#e879f9',
    borderHex: '#c026d3',
    bgClass: 'bg-gradient-to-b from-fuchsia-400 to-fuchsia-500 border-fuchsia-700',
    face: 'crown-star',
    heightPercent: 60,
  },
  {
    index: 8,
    numberLabel: '低5',
    solfege: 'Sol',
    pitch: 'G4',
    freq: 392.0,
    shortcuts: ['z'],
    colorHex: '#0f766e',
    borderHex: '#134e4a',
    bgClass: 'bg-gradient-to-b from-teal-600 to-teal-700 border-teal-900',
    face: 'bear',
    heightPercent: 100,
  },
  {
    index: 9,
    numberLabel: '低6',
    solfege: 'La',
    pitch: 'A4',
    freq: 440.0,
    shortcuts: ['x'],
    colorHex: '#0369a1',
    borderHex: '#0c4a6e',
    bgClass: 'bg-gradient-to-b from-sky-600 to-sky-700 border-sky-900',
    face: 'rabbit',
    heightPercent: 96,
  },
  {
    index: 10,
    numberLabel: '低7',
    solfege: 'Si',
    pitch: 'B4',
    freq: 493.88,
    shortcuts: ['c'],
    colorHex: '#4338ca',
    borderHex: '#312e81',
    bgClass: 'bg-gradient-to-b from-indigo-600 to-indigo-700 border-indigo-900',
    face: 'dino',
    heightPercent: 92,
  },
] as const satisfies readonly MelodicNote[];

export type MelodicPitch = (typeof melodicNotes)[number]['pitch'];
export const MELODIC_NOTES: readonly MelodicNote[] = melodicNotes;
export const MELODIC_NOTES_BY_PITCH = [...MELODIC_NOTES].sort((a, b) => a.freq - b.freq);

export const DRUM_PADS: readonly DrumPadConfig[] = [
  {
    id: 'kick',
    name: '大鼓',
    subtitle: '霸王龙重低音',
    soundWord: '咚！',
    shortcuts: ['1', 'a', ' '],
    colorHex: '#f97316',
    bgClass: 'from-orange-400 to-red-500 border-red-700',
    badgeText: '1 / 空格',
  },
  {
    id: 'snare',
    name: '小军鼓',
    subtitle: '清脆嗒嗒鼓',
    soundWord: '嗒！',
    shortcuts: ['2', 's'],
    colorHex: '#38bdf8',
    bgClass: 'from-sky-400 to-blue-500 border-blue-700',
    badgeText: '2 / S',
  },
  {
    id: 'cymbal',
    name: '亮晶晶吊镲',
    subtitle: '金色星星铜镲',
    soundWord: '锵~',
    shortcuts: ['3', 'd'],
    colorHex: '#facc15',
    bgClass: 'from-yellow-300 to-amber-400 border-amber-600',
    badgeText: '3 / D',
  },
  {
    id: 'woodblock',
    name: '小木鱼',
    subtitle: '咚咚鼓敲敲',
    soundWord: '笃笃！',
    shortcuts: ['4', 'f'],
    colorHex: '#4ade80',
    bgClass: 'from-emerald-400 to-green-500 border-green-700',
    badgeText: '4 / F',
  },
  {
    id: 'shaker',
    name: '摇摇沙锤',
    subtitle: '沙沙响不停',
    soundWord: '沙沙~',
    shortcuts: ['5', 'g'],
    colorHex: '#c084fc',
    bgClass: 'from-purple-400 to-fuchsia-500 border-purple-700',
    badgeText: '5 / G',
  },
] as const;

const choirVoices: readonly AnimalChoirMember[] = [
  {
    id: 'cat',
    noteIndex: 0,
    name: '小猫',
    soundWord: '喵~',
    solfege: 'Do',
    numberLabel: '1',
    shortcuts: ['1', 'a'],
    colorHex: '#fb7185',
    bgClass: 'from-rose-200 to-rose-300 border-rose-500',
  },
  {
    id: 'dog',
    noteIndex: 1,
    name: '小狗',
    soundWord: '汪~',
    solfege: 'Re',
    numberLabel: '2',
    shortcuts: ['2', 's'],
    colorHex: '#fb923c',
    bgClass: 'from-orange-200 to-orange-300 border-orange-500',
  },
  {
    id: 'duck',
    noteIndex: 2,
    name: '小鸭',
    soundWord: '嘎~',
    solfege: 'Mi',
    numberLabel: '3',
    shortcuts: ['3', 'd'],
    colorHex: '#facc15',
    bgClass: 'from-amber-200 to-amber-300 border-amber-500',
  },
  {
    id: 'frog',
    noteIndex: 3,
    name: '青蛙',
    soundWord: '呱~',
    solfege: 'Fa',
    numberLabel: '4',
    shortcuts: ['4', 'f'],
    colorHex: '#4ade80',
    bgClass: 'from-emerald-200 to-emerald-300 border-emerald-500',
  },
  {
    id: 'sheep',
    noteIndex: 4,
    name: '小羊',
    soundWord: '咩~',
    solfege: 'Sol',
    numberLabel: '5',
    shortcuts: ['5', 'g'],
    colorHex: '#2dd4bf',
    bgClass: 'from-teal-200 to-teal-300 border-teal-500',
  },
  {
    id: 'cow',
    noteIndex: 5,
    name: '小牛',
    soundWord: '哞~',
    solfege: 'La',
    numberLabel: '6',
    shortcuts: ['6', 'h'],
    colorHex: '#38bdf8',
    bgClass: 'from-sky-200 to-sky-300 border-sky-500',
  },
  {
    id: 'bird',
    noteIndex: 6,
    name: '小鸟',
    soundWord: '啾~',
    solfege: 'Si',
    numberLabel: '7',
    shortcuts: ['7', 'j'],
    colorHex: '#818cf8',
    bgClass: 'from-indigo-200 to-indigo-300 border-indigo-500',
  },
  {
    id: 'dino',
    noteIndex: 7,
    name: '小恐龙',
    soundWord: '吼~',
    solfege: "Do'",
    numberLabel: '8',
    shortcuts: ['8', 'k'],
    colorHex: '#e879f9',
    bgClass: 'from-fuchsia-200 to-fuchsia-300 border-fuchsia-500',
  },
] as const;

export const ANIMAL_CHOIR: readonly AnimalChoirMember[] = [
  ...choirVoices,
  ...[choirVoices[4], choirVoices[5], choirVoices[6]].map((voice, index) => {
    const note = MELODIC_NOTES[choirVoices.length + index];
    return {
      ...voice,
      noteIndex: note.index,
      numberLabel: note.numberLabel,
      shortcuts: note.shortcuts,
      colorHex: note.colorHex,
    };
  }),
];

export function resolveMelodicShortcut(key: string): number | null {
  const normalized = key.toLowerCase();
  const note = MELODIC_NOTES.find((n) => n.shortcuts.includes(normalized));
  return note ? note.index : null;
}

export function resolveDrumShortcut(key: string): DrumPadId | null {
  const normalized = key.toLowerCase();
  const pad = DRUM_PADS.find((p) => p.shortcuts.includes(normalized));
  return pad ? pad.id : null;
}
