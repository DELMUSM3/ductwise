import type { Drill } from "./types.ts";

// Our own wording, aligned to Grade 1 sub-strand 1.1 Cleaning my body. Draft: confirm against the official KICD design.
export const cleaningDrill: Drill = {
  slug: "cleaning-my-body",
  title: "Cleaning my body",
  subStrandCode: "1.1",
  scene: "none",
  status: "draft",
  clipText: {
    intro: "Let us learn to keep our body clean.",
    retry: "Not that one. Listen and try again.",
    "done-exceeds": "Wonderful work. You know how to keep clean.",
    "done-meets": "Good work. You know how to keep clean.",
    "done-approaches": "Nice try. Let us practise keeping clean.",
    "done-below": "Let us watch together and try again.",
  },
  steps: [
    {
      id: "step1",
      kind: "choice",
      prompt: "Which one do we use to clean our teeth?",
      options: [
        { id: "toothbrush", label: "Toothbrush" },
        { id: "comb", label: "Comb" },
        { id: "cup", label: "Cup" },
      ],
      correctId: "toothbrush",
      praise: "Yes. We clean our teeth with a toothbrush.",
      showScene: false,
    },
    {
      id: "step2",
      kind: "order",
      prompt: "Put the hand washing steps in order.",
      items: [
        { id: "wet", label: "Wet your hands" },
        { id: "soap", label: "Rub with soap" },
        { id: "rinse", label: "Rinse with clean water" },
        { id: "dry", label: "Dry your hands" },
      ],
      sequence: ["wet", "soap", "rinse", "dry"],
      praise: "Well done. Those are the steps in order.",
      showScene: false,
    },
    {
      id: "step3",
      kind: "choice",
      prompt: "What do we need to wash our hands well?",
      options: [
        { id: "mud", label: "Mud" },
        { id: "soap-water", label: "Soap and clean water" },
        { id: "nothing", label: "Nothing" },
      ],
      correctId: "soap-water",
      praise: "Yes. Soap and clean water make hands clean.",
      showScene: false,
    },
  ],
};
