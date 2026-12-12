// Fully prepared resources in RAM only. No file contents or session state are persisted.
const canceled = () => new DOMException('Selection superseded', 'AbortError');
const deferred = () => {
  let resolve, reject;
  const promise = new Promise((yes, no) => { resolve = yes; reject = no; });
  // Background warm-ups have no caller; attach a rejection handler immediately.
  promise.catch(() => {});
  return {promise, resolve, reject};
};
export class ProjectCache {
  constructor({load, unload = () => {}, onState = () => {}, ahead = 2, behind = 1, concurrency = 2}) {
    Object.assign(this, {load, unload, onState, ahead, behind, concurrency});
    this.entries = []; this.currentIndex = -1; this.slots = new Map();
    this.pending = new Set(); this.disposals = new Set(); this.active = 0; this.epoch = 0;
  }
  async setEntries(entries) { await this.clear(); this.entries = [...entries]; }
  peek(index) { const slot = this.slots.get(index); return slot?.status === 'ready' ? slot.resource : null; }
  getStatus(index) { return this.slots.get(index)?.status || 'empty'; }
  notify(slot) { this.onState({index: slot.index, status: slot.status, error: slot.error}); }
  dispose(resource, entry) {
    const work = Promise.resolve().then(() => this.unload(resource, entry)).catch(() => {});
    this.disposals.add(work); work.finally(() => this.disposals.delete(work)); return work;
  }
  remove(slot) {
    if (this.slots.get(slot.index) === slot) this.slots.delete(slot.index);
    slot.controller.abort(); slot.reject(canceled());
    if (slot.status === 'ready') this.dispose(slot.resource, slot.entry);
    slot.status = 'empty'; this.notify(slot);
  }
  select(index) {
    if (!Number.isInteger(index) || index < 0 || index >= this.entries.length) return Promise.reject(new RangeError('Project index out of range'));
    this.currentIndex = index;
    const order = [index];
    for (let n = 1; n <= this.ahead; n++) if (index + n < this.entries.length) order.push(index + n);
    for (let n = 1; n <= this.behind; n++) if (index - n >= 0) order.push(index - n);
    const wanted = new Set(order);
    for (const [i, slot] of this.slots) if (!wanted.has(i)) this.remove(slot);
    const old = this.slots.get(index);
    if (old?.status === 'error') this.remove(old);
    for (const [priority, i] of order.entries()) {
      let slot = this.slots.get(i);
      if (!slot) {
        slot = {...deferred(), index: i, entry: this.entries[i], status: 'queued', controller: new AbortController(), epoch: this.epoch};
        this.slots.set(i, slot); this.notify(slot);
      }
      slot.priority = priority;
    }
    this.pump();
    return this.slots.get(index).promise;
  }
  pump() {
    while (this.active < this.concurrency) {
      const slot = [...this.slots.values()].filter(s => s.status === 'queued').sort((a, b) => a.priority - b.priority)[0];
      if (!slot) break;
      this.active++; slot.status = 'loading'; this.notify(slot);
      const task = Promise.resolve().then(() => {
        if (slot.controller.signal.aborted) throw canceled();
        return this.load(slot.entry, {signal: slot.controller.signal, index: slot.index, priority: slot.priority});
      }).then(resource => {
        if (slot.epoch !== this.epoch || this.slots.get(slot.index) !== slot || slot.controller.signal.aborted) {
          return this.dispose(resource, slot.entry);
        }
        slot.resource = resource; slot.status = 'ready'; slot.resolve(resource); this.notify(slot);
      }, error => {
        if (this.slots.get(slot.index) !== slot || slot.controller.signal.aborted) return;
        slot.error = error; slot.status = 'error'; slot.reject(error); this.notify(slot);
      }).finally(() => { this.active--; this.pending.delete(task); this.pump(); });
      this.pending.add(task);
    }
  }
  async whenIdle() {
    while (this.pending.size || this.disposals.size) await Promise.allSettled([...this.pending, ...this.disposals]);
  }
  async clear() {
    this.epoch++; this.currentIndex = -1;
    for (const slot of [...this.slots.values()]) this.remove(slot);
    this.entries = [];
    // Do not wait on abandoned providers; generations reject their late results.
    await Promise.allSettled([...this.disposals]);
  }
}
