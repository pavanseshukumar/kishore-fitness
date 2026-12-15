export const letters = ["K", "I", "S", "H", "O", "R", "E"] as const;
export const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;

type Session = { name: string; detail: string; minutes: number; load: number };

/** `load` is the height of that day's letter, from 0 to 1. */
const s = {
  squat: { name: "Squat", detail: "Back squat, split squat, trunk work", minutes: 60, load: 0.94 },
  press: { name: "Press", detail: "Bench press, overhead press, dips", minutes: 60, load: 0.66 },
  pull: { name: "Pull", detail: "Pull-ups, barbell row, carries", minutes: 60, load: 0.8 },
  hinge: { name: "Deadlift", detail: "Deadlift, hip thrust, hamstrings", minutes: 60, load: 1 },
  run: { name: "Engine", detail: "Sled, ropes and short hard intervals", minutes: 40, load: 0.74 },
  fullA: { name: "Full body", detail: "Squat, bench press, row", minutes: 60, load: 0.9 },
  fullB: { name: "Full body", detail: "Deadlift, overhead press, pull-up", minutes: 60, load: 1 },
  fullC: { name: "Full body", detail: "Split squat, dips, carries", minutes: 60, load: 0.76 },
  walk: { name: "Walk", detail: "An easy hour outside, no targets", minutes: 0, load: 0.42 },
  rest: { name: "Rest", detail: "No training. Sleep and eat well", minutes: 0, load: 0.26 },
} satisfies Record<string, Session>;

export const plans: Record<number, Session[]> = {
  2: [s.fullA, s.rest, s.walk, s.fullB, s.rest, s.walk, s.rest],
  3: [s.fullA, s.rest, s.fullB, s.rest, s.fullC, s.walk, s.rest],
  4: [s.squat, s.press, s.rest, s.hinge, s.pull, s.walk, s.rest],
  5: [s.squat, s.press, s.pull, s.rest, s.hinge, s.run, s.walk],
  6: [s.squat, s.press, s.run, s.pull, s.hinge, s.run, s.rest],
};

export const dayOptions = [2, 3, 4, 5, 6];

export function weekMinutes(count: number) {
  return plans[count].reduce((sum, d) => sum + d.minutes, 0);
}

export function formatMinutes(total: number) {
  const h = Math.floor(total / 60);
  const m = total % 60;
  return m ? `${h} h ${m} min` : `${h} hours`;
}
