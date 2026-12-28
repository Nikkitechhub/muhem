
export class GameLoop {
  constructor({
    update,
    render,
    fixedStep = 1 / 60,
    maxDelta = 0.1,
    maxSubSteps = 5
  }) {
    if (typeof update !== "function") {
      throw new TypeError("GameLoop requires an update function.");
    }

    if (typeof render !== "function") {
      throw new TypeError("GameLoop requires a render function.");
    }

    this.updateCallback = update;
    this.renderCallback = render;

    this.fixedStep = fixedStep;
    this.maxDelta = maxDelta;
    this.maxSubSteps = maxSubSteps;

    this.accumulator = 0;
    this.lastTime = 0;
    this.running = false;
    this.frameId = null;

    this.fps = 0;
    this.frameCounter = 0;
    this.fpsTimer = 0;

    this.boundFrame = this.frame.bind(this);
  }

  start() {
    if (this.running) return;

    this.running = true;
    this.lastTime = 0;
    this.accumulator = 0;

    this.frameId = requestAnimationFrame(this.boundFrame);
  }

  stop() {
    if (!this.running) return;

    this.running = false;

    if (this.frameId !== null) {
      cancelAnimationFrame(this.frameId);
    }

    this.frameId = null;
    this.lastTime = 0;
  }

  frame(timestamp) {
    if (!this.running) return;

    if (this.lastTime === 0) {
      this.lastTime = timestamp;
    }

    const rawDelta = (timestamp - this.lastTime) / 1000;
    const delta = Math.min(
      Math.max(rawDelta, 0),
      this.maxDelta
    );

    this.lastTime = timestamp;
    this.accumulator += delta;

    let steps = 0;

    while (
      this.accumulator >= this.fixedStep &&
      steps < this.maxSubSteps
    ) {
      this.updateCallback(this.fixedStep);

      this.accumulator -= this.fixedStep;
      steps += 1;
    }

    if (steps >= this.maxSubSteps) {
      this.accumulator = 0;
    }

    const alpha = this.accumulator / this.fixedStep;

    this.renderCallback(alpha, delta);

    this.frameCounter += 1;
    this.fpsTimer += delta;

    if (this.fpsTimer >= 1) {
      this.fps = this.frameCounter / this.fpsTimer;
      this.frameCounter = 0;
      this.fpsTimer = 0;
    }

    this.frameId = requestAnimationFrame(this.boundFrame);
  }

  getFPS() {
    return Math.round(this.fps);
  }

  get isRunning() {
    return this.running;
  }
}
