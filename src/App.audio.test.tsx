import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { App } from './App';

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

it('starts the first touch note and resumes after an audio interruption without replaying the tap', () => {
  vi.useFakeTimers();
  let gestureAllowsAudio = false;
  const startNote = vi.fn();
  const audioParam = {
    setValueAtTime: vi.fn(),
    linearRampToValueAtTime: vi.fn(),
    exponentialRampToValueAtTime: vi.fn(),
  };
  const context = {
    state: 'suspended',
    currentTime: 0,
    destination: {},
    resume: vi.fn(async () => {
      if (gestureAllowsAudio) context.state = 'running';
    }),
    createBuffer: vi.fn(),
    createBufferSource: () => ({ connect: vi.fn(), start: vi.fn() }),
    createOscillator: () => ({
      frequency: audioParam,
      connect: vi.fn(),
      start: startNote,
      stop: vi.fn(),
    }),
    createGain: () => ({ gain: audioParam, connect: vi.fn() }),
  };
  vi.stubGlobal('AudioContext', vi.fn(function () {
    return context;
  }));

  render(<App />);
  const key = screen.getByTestId('xylo-key-0');
  const touch = (type: string) => {
    const event = new MouseEvent(type, { bubbles: true });
    fireEvent(key, Object.assign(event, { pointerType: 'touch' }));
  };

  touch('pointerdown');
  expect(context.state).toBe('suspended');
  expect(startNote).toHaveBeenCalledTimes(3);

  gestureAllowsAudio = true;
  touch('pointerup');
  expect(context.state).toBe('running');
  fireEvent.click(key, { detail: 1 });
  expect(startNote).toHaveBeenCalledTimes(3);

  context.state = 'interrupted';
  gestureAllowsAudio = false;
  touch('pointerdown');
  touch('pointerup');
  expect(context.state).toBe('interrupted');

  gestureAllowsAudio = true;
  fireEvent.click(key, { detail: 1 });
  expect(context.state).toBe('running');
  expect(startNote).toHaveBeenCalledTimes(6);
});
