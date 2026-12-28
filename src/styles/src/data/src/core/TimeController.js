
export class TimeController {
  constructor() {
    this.scale = 1;
    this.targetScale = 1;
    this.hitStopRemaining = 0;
    this.hitStopScale = 0.05;
    this.smoothing = 12;
  }

  setScale(scale) {
    this.targetScale = Math.max(0.05, Math.min(2, scale));
  }

  triggerHitStop(duration = 0.06, scale = 0.05) {
    this.hitStopRemaining = Math.max(
      this.hitStopRemaining,
      duration
    );

    this.hitStopScale = Math.max(0.01, Math.min(1, scale));
  }

  update(realDelta) {
    const safeDelta = Math.max(0, Math.min(realDelta, 0.1));

    if (this.hitStopRemaining > 0) {
      this.hitStopRemaining = Math.max(
        0,
        this.hitStopRemaining - safeDelta
      );

      this.scale = this.hitStopScale;
      return 0;
    }

    const blend = 1 - Math.exp(-this.smoothing * safeDelta);

    this.scale +=
      (this.targetScale - this.scale) * blend;

    return safeDelta * this.scale;
  }

  reset() {
    this.scale = 1;
    this.targetScale = 1;
    this.hitStopRemaining = 0;
  }

  get isInHitStop() {
    return this.hitStopRemaining > 0;
  }
}
