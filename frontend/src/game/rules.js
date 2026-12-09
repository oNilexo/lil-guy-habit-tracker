// Game rules. These are a JavaScript copy of the Java backend's
// HungerModel.java and RewardPolicy.java, so the app behaves the same
// way now and after the backend gets connected.

export const MAX_FULLNESS = 100;
export const FULLNESS_LOST_PER_HOUR = 4;
export const FULLNESS_PER_FOOD = 25;
export const WORKTIME_BONUS = 1.5;
export const HOUR_MS = 3600000;

// Fullness right now, based on when it was last updated.
export function currFullness(pet, nowMs) {
  const hoursPassed = (nowMs - pet.updatedAt) / HOUR_MS;
  return Math.max(0, pet.fullness - FULLNESS_LOST_PER_HOUR * hoursPassed);
}

export function isFull(pet, nowMs) {
  return Math.round(currFullness(pet, nowMs)) >= MAX_FULLNESS;
}

// Returns a new pet object after feeding it once.
export function feedPet(pet, nowMs) {
  const fullness = Math.min(MAX_FULLNESS, currFullness(pet, nowMs) + FULLNESS_PER_FOOD);
  return { ...pet, fullness, updatedAt: nowMs };
}

// HAPPY above 50, HUNGRY above 0, SICK at 0.
export function petStatus(fullness) {
  const shown = Math.round(fullness);
  if (shown > 50) return "HAPPY";
  if (shown > 0) return "HUNGRY";
  return "SICK";
}

const BASE_REWARDS = {
  SMALL: { coins: 1, food: 0 },
  MEDIUM: { coins: 2, food: 5 },
  LARGE: { coins: 3, food: 10 },
};

// Reward for finishing a task. Work sessions give a 1.5x bonus (rounded up).
export function rewardFor(size, duringWorkSession) {
  const base = BASE_REWARDS[size];
  if (!duringWorkSession) return { ...base };
  return {
    coins: Math.ceil(base.coins * WORKTIME_BONUS),
    food: Math.ceil(base.food * WORKTIME_BONUS),
  };
}
