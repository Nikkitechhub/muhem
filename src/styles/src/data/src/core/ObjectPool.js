
export class ObjectPool {
  constructor(factory, reset, initialSize = 0, maximumSize = 1000) {
    if (typeof factory !== "function") {
      throw new TypeError("ObjectPool requires a factory function.");
    }

    this.factory = factory;
    this.resetObject = reset ?? (() => {});
    this.maximumSize = Math.max(1, maximumSize);
    this.items = [];

    for (let i = 0; i < initialSize; i += 1) {
      this.items.push(this.factory());
    }
  }

  acquire(...args) {
    const item = this.items.pop() ?? this.factory();

    this.resetObject(item, ...args);

    return item;
  }

  release(item) {
    if (item == null || this.items.length >= this.maximumSize) {
      return false;
    }

    this.items.push(item);
    return true;
  }

  releaseAll(items) {
    for (const item of items) {
      this.release(item);
    }
  }

  get availableCount() {
    return this.items.length;
  }

  clear() {
    this.items.length = 0;
  }
}
