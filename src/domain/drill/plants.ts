import type { Drill } from "./types.ts";

// Our own wording, aligned to Grade 1 Environmental Activities sub-strand 3.2 Plants.
// Confirm against the official KICD design before publishing.
export const plantsDrill: Drill = {
  slug: "plants",
  title: "Plants",
  subStrandCode: "3.2",
  scene: "plant",
  status: "draft",
  clipText: {
    intro: "Let us learn about plants.",
    retry: "Not that one. Listen and try again.",
    "done-exceeds": "Wonderful work. You knew every answer.",
    "done-meets": "Good work. You know about plants.",
    "done-approaches": "Nice try. Let us practise plants again.",
    "done-below": "Let us watch together and try again.",
  },
  steps: [
    {
      id: "step1",
      kind: "hotspot",
      prompt: "Tap the roots of the plant.",
      options: [
        { id: "flower", label: "Flower" },
        { id: "leaves", label: "Leaves" },
        { id: "stem", label: "Stem" },
        { id: "roots", label: "Roots" },
      ],
      correctId: "roots",
      praise: "Well done. Roots grow under the soil.",
      showScene: true,
    },
    {
      id: "step2",
      kind: "choice",
      prompt: "Which part is green and grows on the stem?",
      options: [
        { id: "leaves", label: "Leaves", icon: "leaves" },
        { id: "roots", label: "Roots", icon: "roots" },
        { id: "flower", label: "Flower", icon: "flower" },
      ],
      correctId: "leaves",
      praise: "Yes. Green leaves grow on the stem.",
      showScene: true,
    },
    {
      id: "step3",
      kind: "choice",
      prompt: "How do we care for a young plant?",
      options: [
        { id: "pull", label: "Pull it out", icon: "pull" },
        { id: "water", label: "Water it", icon: "water" },
        { id: "foot", label: "Step on it", icon: "foot" },
      ],
      correctId: "water",
      praise: "Good thinking. Water helps a plant grow.",
      showScene: false,
    },
  ],
};
