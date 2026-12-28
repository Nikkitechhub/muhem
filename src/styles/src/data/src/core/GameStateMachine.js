
const VALID_STATES = new Set([
  "boot",
  "menu",
  "playing",
  "paused",
  "wave-complete",
  "game-over"
]);

const TRANSITIONS = {
  boot: ["menu"],
  menu: ["playing"],
  playing: ["paused", "wave-complete", "game-over", "menu"],
  paused: ["playing", "menu"],
  "wave-complete": ["playing", "game-over", "menu"],
  "game-over": ["menu", "playing"]
};

export class GameStateMachine {
  #state = "boot";
  #listeners = new Set();

  get state() {
    return this.#state;
  }

  is(state) {
    return this.#state === state;
  }

  canTransition(nextState) {
    return TRANSITIONS[this.#state]?.includes(nextState) ?? false;
  }

  transition(nextState) {
    if (!VALID_STATES.has(nextState)) {
      throw new Error(`Unknown game state: ${nextState}`);
    }

    if (!this.canTransition(nextState)) {
      throw new Error(
        `Invalid state transition: ${this.#state} -> ${nextState}`
      );
    }

    const previousState = this.#state;
    this.#state = nextState;

    const event = {
      previousState,
      currentState: nextState
    };

    for (const listener of this.#listeners) {
      listener(event);
    }

    return event;
  }

  subscribe(callback) {
    if (typeof callback !== "function") {
      throw new TypeError("State listener must be a function.");
    }

    this.#listeners.add(callback);

    return () => this.#listeners.delete(callback);
  }
}
