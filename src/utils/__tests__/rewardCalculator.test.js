import { calculateRewardPoints } from "../rewardCalculator";

test("Whole number over $100", () => {
  expect(calculateRewardPoints(120)).toBe(90); // 2×20 + 1×50
});

test("Fractional amount over $100", () => {
  expect(calculateRewardPoints(120.75)).toBe(91); // 2×20.75 + 1×50 = 91.5 → floor = 91
});

test("Amount between $50 and $100", () => {
  expect(calculateRewardPoints(75)).toBe(25); // 1×25
});
test("Amount below $50 earns no points", () => {
  expect(calculateRewardPoints(45)).toBe(0);
});

test("Zero amount earns no points", () => {
  expect(calculateRewardPoints(0)).toBe(0);
});

test("Negative amount earns no points", () => {
  expect(calculateRewardPoints(-10)).toBe(0);
});
