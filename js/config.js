export const BASE_WIDTH = 900;
export const BASE_HEIGHT = 320;
export const NORMAL_WIDTH = 900;
export const MAX_RESPONSIVE_WIDTH = 1600;

export const DIFFICULTIES = {
  easy: {
    name: "Leicht",
    startSpeed: 6,
    speedStep: 0.6,
    speedStepScore: 5,
    startObstacleMin: 145,
    startObstacleMax: 230,
    gapDecayMin: 4,
    gapDecayMax: 5,
    minClamp: 85,
    maxClamp: 140
  },
  normal: {
    name: "Normal",
    startSpeed: 12,
    speedStep: 0.8,
    speedStepScore: 5,
    startObstacleMin: 120,
    startObstacleMax: 190,
    gapDecayMin: 4,
    gapDecayMax: 5,
    minClamp: 70,
    maxClamp: 120
  },
  hard: {
    name: "Schwer",
    startSpeed: 20,
    speedStep: 1.0,
    speedStepScore: 5,
    startObstacleMin: 95,
    startObstacleMax: 155,
    gapDecayMin: 5,
    gapDecayMax: 6,
    minClamp: 55,
    maxClamp: 95
  }
};