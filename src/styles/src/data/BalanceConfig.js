
export const GAME_CONFIG = Object.freeze({
  canvas: {
    width: 960,
    height: 540
  },

  timing: {
    fixedStep: 1 / 60,
    maxDelta: 0.1,
    maxSubSteps: 5
  },

  player: {
    maxHealth: 100,
    speed: 230,
    radius: 17,
    attackCooldown: 0.45,
    attackRange: 65,
    attackDamage: 20
  },

  enemy: {
    maxHealth: 40,
    speed: 90,
    radius: 15,
    attackRange: 30,
    attackDamage: 8,
    spawnInterval: 2.2
  },

  waves: {
    initialEnemies: 3,
    additionalEnemiesPerWave: 2,
    maximumEnemies: 24
  },

  ai: {
    defaultDifficulty: "pro",
    decisionInterval: 0.12,
    difficulties: {
      easy: {
        reactionDelay: 0.45,
        accuracy: 0.55,
        aggression: 0.35,
        defense: 0.3
      },
      pro: {
        reactionDelay: 0.2,
        accuracy: 0.8,
        aggression: 0.65,
        defense: 0.65
      },
      godlike: {
        reactionDelay: 0.08,
        accuracy: 1,
        aggression: 0.85,
        defense: 0.9
      }
    }
  },

  scoring: {
    elimination: 100,
    waveCompletion: 250
  }
});

export function getDifficultyConfig(difficulty) {
  return GAME_CONFIG.ai.difficulties[difficulty]
    ?? GAME_CONFIG.ai.difficulties.pro;
}
