import { act, fireEvent, render, screen, within } from '@testing-library/react';
import confetti from 'canvas-confetti';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';
import { musicAudio } from './music/audio';
import { STARS_STORAGE_KEY } from './music/engine';
import { SONGS } from './music/songs';

vi.mock('canvas-confetti', () => ({
  default: vi.fn(),
}));

describe('App music stage', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.restoreAllMocks();
    window.localStorage.clear();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders home link, audio controls, 3 instruments, and 2 modes', () => {
    render(<App />);

    const homeLink = screen.getByRole('link', { name: /乐园首页/ });
    expect(homeLink).toHaveAttribute('href', 'https://game.kvlab.cn/');

    expect(screen.getByRole('button', { name: '彩虹木琴' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(screen.getByRole('button', { name: '恐龙架子鼓' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '动物合唱团' })).toBeInTheDocument();

    expect(screen.getByRole('button', { name: '自由敲敲乐' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    expect(
      screen.getByRole('button', { name: '跟着星星弹儿歌' }),
    ).toBeInTheDocument();

    expect(screen.getByLabelText('主音量')).toBeInTheDocument();
  });

  it('plays xylophone notes on pointer tap and keyboard shortcuts', () => {
    const xyloSpy = vi
      .spyOn(musicAudio, 'playXylophoneNote')
      .mockImplementation(() => {});

    render(<App />);

    fireEvent.pointerDown(screen.getByTestId('xylo-key-0'), {
      clientX: 100,
      clientY: 200,
    });
    expect(xyloSpy).toHaveBeenCalledWith(0, { enabled: true, volume: 0.8 });

    fireEvent.keyDown(window, { key: 'd' });
    expect(xyloSpy).toHaveBeenLastCalledWith(2, { enabled: true, volume: 0.8 });
    expect(screen.getByRole('status')).toHaveTextContent('3 Mi');
  });

  it('switches to Dino Drum Kit and Animal Choir with dedicated audio synths', () => {
    const drumSpy = vi
      .spyOn(musicAudio, 'playDrumPad')
      .mockImplementation(() => {});
    const animalSpy = vi
      .spyOn(musicAudio, 'playAnimalNote')
      .mockImplementation(() => {});

    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: '恐龙架子鼓' }));
    expect(screen.getByTestId('drum-pad-kick')).toBeInTheDocument();
    expect(screen.getByTestId('drum-pad-snare')).toBeInTheDocument();
    expect(screen.getByTestId('drum-pad-cymbal')).toBeInTheDocument();
    expect(screen.getByTestId('drum-pad-woodblock')).toBeInTheDocument();
    expect(screen.getByTestId('drum-pad-shaker')).toBeInTheDocument();

    fireEvent.pointerDown(screen.getByTestId('drum-pad-kick'), {
      clientX: 120,
      clientY: 240,
    });
    expect(drumSpy).toHaveBeenCalledWith('kick', { enabled: true, volume: 0.8 });

    fireEvent.click(screen.getByRole('button', { name: '动物合唱团' }));
    fireEvent.pointerDown(screen.getByTestId('choir-note-0'), {
      clientX: 80,
      clientY: 180,
    });
    expect(animalSpy).toHaveBeenCalledWith('cat', 0, {
      enabled: true,
      volume: 0.8,
    });
  });

  it('supports Follow-the-Star Song Mode, auto-demo, and song completion stars', () => {
    const xyloSpy = vi
      .spyOn(musicAudio, 'playXylophoneNote')
      .mockImplementation(() => {});
    const chimeSpy = vi
      .spyOn(musicAudio, 'playCelebrationChime')
      .mockImplementation(() => {});

    render(<App />);

    // Enter follow mode from drums -> switches to xylophone automatically
    fireEvent.click(screen.getByRole('button', { name: '恐龙架子鼓' }));
    fireEvent.click(screen.getByRole('button', { name: '跟着星星弹儿歌' }));
    expect(screen.getByTestId('xylo-key-0')).toBeInTheDocument();

    // Select 《小蜜蜂》 and verify star guide highlights first note (noteIndex 4)
    fireEvent.click(screen.getByRole('button', { name: '《小蜜蜂》' }));
    expect(screen.getByTestId('star-guide-4')).toBeInTheDocument();

    // Test Auto-Demo button
    fireEvent.click(screen.getByRole('button', { name: '示范听一遍' }));
    expect(screen.getByRole('button', { name: '停止示范' })).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(xyloSpy).toHaveBeenCalled();

    fireEvent.click(screen.getByRole('button', { name: '停止示范' }));
    expect(screen.getByRole('button', { name: '示范听一遍' })).toBeInTheDocument();

    // Tapping a non-target key plays sound but does not advance step
    fireEvent.pointerDown(screen.getByTestId('xylo-key-0'));
    expect(screen.getByRole('progressbar')).toHaveAttribute(
      'aria-valuenow',
      '0',
    );

    // Complete 《小蜜蜂》
    const littleBee = SONGS.find((s) => s.id === 'little-bee')!;
    for (const step of littleBee.steps) {
      fireEvent.pointerDown(screen.getByTestId(`xylo-key-${step.noteIndex}`));
    }

    expect(chimeSpy).toHaveBeenCalled();
    expect(confetti).toHaveBeenCalled();
    expect(screen.getByRole('dialog', { name: '儿歌演奏完成庆祝' })).toBeInTheDocument();
    expect(screen.getByTestId('star-count')).toHaveTextContent('3');
    expect(window.localStorage.getItem(STARS_STORAGE_KEY)).toBe('3');
  });

  it.each(['彩虹木琴', '动物合唱团'])('guides and plays the correct register on %s', (instrument) => {
    const xyloSpy = vi.spyOn(musicAudio, 'playXylophoneNote').mockImplementation(() => {});
    const animalSpy = vi.spyOn(musicAudio, 'playAnimalNote').mockImplementation(() => {});

    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: instrument }));
    fireEvent.click(screen.getByRole('button', { name: '跟着星星弹儿歌' }));
    fireEvent.click(screen.getByRole('button', { name: '《祝你生日快乐》' }));

    const lowSol = screen.getByRole('button', { name: /低5 Sol/ });
    expect(within(lowSol).getByTestId('star-guide-8')).toBeInTheDocument();
    fireEvent.pointerDown(screen.getByRole('button', { name: /(?:^| )5 Sol/ }));
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '0');

    fireEvent.pointerDown(lowSol);
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '4');

    fireEvent.click(screen.getByRole('button', { name: '示范听一遍' }));
    act(() => vi.advanceTimersByTime(0));
    if (instrument === '彩虹木琴') {
      expect(xyloSpy.mock.calls.map(([index]) => index)).toEqual([4, 8, 8]);
    } else {
      expect(animalSpy.mock.calls.map(([id, index]) => [id, index])).toEqual([
        ['sheep', 4], ['sheep', 8], ['sheep', 8],
      ]);
    }
  });

  it('toggles sound mute state cleanly', () => {
    const xyloSpy = vi
      .spyOn(musicAudio, 'playXylophoneNote')
      .mockImplementation(() => {});

    render(<App />);

    const soundBtn = screen.getByRole('button', { name: '关闭声音' });
    fireEvent.click(soundBtn);
    expect(screen.getByText('已静音')).toBeInTheDocument();

    fireEvent.pointerDown(screen.getByTestId('xylo-key-1'));
    expect(xyloSpy).toHaveBeenLastCalledWith(1, { enabled: false, volume: 0.8 });

    fireEvent.click(screen.getByRole('button', { name: '开启声音' }));
    expect(screen.getByText('声音开')).toBeInTheDocument();
  });
});
