import {describe, expect, test} from 'bun:test';
import {ProjectCache} from '../src/cache.js';

const tick = () => new Promise(resolve => setTimeout(resolve, 0));
function deferred() {
  let resolve, reject;
  const promise = new Promise((yes, no) => { resolve = yes; reject = no; });
  return {promise, resolve, reject};
}

describe('ProjectCache', () => {
  test('loads current, two ahead and one behind; cached navigation does not reload', async () => {
    const calls = [];
    const cache = new ProjectCache({load: async entry => { calls.push(entry); return {entry}; }});
    await cache.setEntries(['a','b','c','d','e']);
    expect(await cache.select(2)).toEqual({entry:'c'});
    await cache.whenIdle();
    expect(calls.sort()).toEqual(['b','c','d','e']);
    expect(cache.peek(2)).toEqual({entry:'c'});
    await cache.select(3); await cache.whenIdle();
    expect(calls).toHaveLength(4);
    expect(cache.currentIndex).toBe(3);
  });

  test('evicts resources outside the navigation window and disposes each once', async () => {
    const unloaded = [];
    const cache = new ProjectCache({load: async entry => entry, unload: async resource => unloaded.push(resource)});
    await cache.setEntries(['0','1','2','3','4','5']);
    await cache.select(1); await cache.whenIdle();
    await cache.select(4); await cache.whenIdle();
    expect(cache.peek(1)).toBeNull();
    expect(cache.peek(4)).toBe('4');
    expect(unloaded.sort()).toEqual(['0','1','2']);
    await cache.clear();
    expect(unloaded.sort()).toEqual(['0','1','2','3','4','5']);
  });

  test('ignores stale loads after a rapid selection and after clear', async () => {
    const waits = new Map(), unloaded = [];
    const cache = new ProjectCache({load: entry => { const d = deferred(); waits.set(entry,d); return d.promise; }, unload: r => unloaded.push(r), concurrency: 2});
    await cache.setEntries(['a','b','c','d']);
    const selected = cache.select(0); selected.catch(() => {});
    await tick();
    const next = cache.select(3); next.catch(() => {});
    await tick();
    await cache.clear();
    for (const d of waits.values()) d.resolve('late');
    await cache.whenIdle();
    expect(cache.entries).toEqual([]);
    expect([...cache.slots]).toHaveLength(0);
    expect(unloaded.length).toBeGreaterThan(0);
    await expect(selected).rejects.toMatchObject({name:'AbortError'});
  });

  test('background failures are handled and active loads never exceed concurrency', async () => {
    let active = 0, maximum = 0;
    const cache = new ProjectCache({concurrency:2, load: async entry => {
      active++; maximum = Math.max(maximum, active);
      await new Promise(resolve => setTimeout(resolve, 3)); active--;
      if (entry === 'bad') throw Error('load failed');
      return entry;
    }});
    await cache.setEntries(['bad','a','b','c','d']);
    await expect(cache.select(0)).rejects.toThrow('load failed');
    await cache.whenIdle();
    expect(cache.getStatus(0)).toBe('error');
    expect(maximum).toBeLessThanOrEqual(2);
    expect(cache.peek(1)).toBe('a');
  });
});
