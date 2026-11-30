import type { Drill, Mode } from "../drill/types.ts";
import { isPick } from "../drill/guards.ts";
import type { PickStep } from "../schema/drill.ts";

export type RunnerState = {
  phase: "intro" | "playing" | "done";
  mode: Mode;
  stepIndex: number;
  /** Option ids already tried wrongly on this step. */
  wrong: string[];
  /** One entry per finished step: was it right on the first tap. */
  firstTry: boolean[];
  feedback: "none" | "wrong" | "right";
};

export type Action =
  | { type: "setMode"; mode: Mode }
  | { type: "start"; mode: Mode }
  | { type: "tap"; optionId: string }
  | { type: "next" }
  | { type: "reset" };

export function initialState(mode: Mode = "guided"): RunnerState {
  return { phase: "intro", mode, stepIndex: 0, wrong: [], firstTry: [], feedback: "none" };
}

// LOCAL ONLY (Zip 2): the answer key is in the browser because nothing is scored here.
// Zip 7 moves checking to the server and removes correctId from anything the browser receives.
export function reduce(drill: Drill, state: RunnerState, action: Action): RunnerState {
  switch (action.type) {
    case "setMode":
      return initialState(action.mode);
    case "start":
      return { ...initialState(action.mode), phase: "playing" };
    case "reset":
      return initialState(state.mode);
    case "tap": {
      if (state.phase !== "playing" || state.feedback === "right") return state;
      const step = drill.steps[state.stepIndex];
      if (!step || !isPick(step) || !step.options.some((o) => o.id === action.optionId)) return state;
      if (state.wrong.includes(action.optionId)) return state;
      if (action.optionId === step.correctId) {
        return { ...state, feedback: "right" };
      }
      return { ...state, wrong: [...state.wrong, action.optionId], feedback: "wrong" };
    }
    case "next": {
      if (state.phase !== "playing" || state.feedback !== "right") return state;
      const firstTry = [...state.firstTry, state.wrong.length === 0];
      const last = state.stepIndex >= drill.steps.length - 1;
      if (last) return { ...state, firstTry, phase: "done", feedback: "none", wrong: [] };
      return { ...state, firstTry, stepIndex: state.stepIndex + 1, wrong: [], feedback: "none" };
    }
  }
}

/** Hint mode keeps the right answer and one wrong one. Other modes show everything. */
export function visibleOptionIds(step: PickStep, mode: Mode): string[] {
  if (mode !== "hint") return step.options.map((o) => o.id);
  const firstWrong = step.options.find((o) => o.id !== step.correctId);
  return step.options.filter((o) => o.id === step.correctId || o.id === firstWrong?.id).map((o) => o.id);
}

/** After two wrong taps in a helped mode, point at the right answer. On my own never reveals. */
export function shouldReveal(mode: Mode, wrongCount: number): boolean {
  return mode !== "own" && wrongCount >= 2;
}
