import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useTypewriter } from '../../src/hooks/useTypewriter';

describe('useTypewriter', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('types the text out over time and finishes', () => {
    const { result } = renderHook(() => useTypewriter('abc', 10, 0));

    expect(result.current.displayed).toBe('');
    expect(result.current.done).toBe(false);

    act(() => {
      vi.advanceTimersByTime(10);
    });
    expect(result.current.displayed).toBe('a');

    act(() => {
      vi.advanceTimersByTime(20);
    });
    expect(result.current.displayed).toBe('abc');
    expect(result.current.done).toBe(true);
  });

  it('restarts the animation when the text changes', () => {
    const { result, rerender } = renderHook(
      ({ text }) => useTypewriter(text, 10, 0),
      { initialProps: { text: 'hello' } }
    );

    act(() => {
      vi.advanceTimersByTime(100);
    });
    expect(result.current.done).toBe(true);

    rerender({ text: 'hi' });
    expect(result.current.displayed).toBe('');
    expect(result.current.done).toBe(false);
  });
});
