import type { Drill } from "./types.ts";

// Our own wording, aligned to Grade 1 sub-strand 3.1 Water. Draft: confirm against the official KICD design.
export const waterDrill: Drill = {
  slug: "water",
  title: "Water",
  subStrandCode: "3.1",
  scene: "none",
  status: "draft",
  clipText: {
    intro: "Let us learn about water.",
    retry: "Not that one. Listen and try again.",
    "done-exceeds": "Wonderful work. You know about water.",
    "done-meets": "Good work. You know about water.",
    "done-approaches": "Nice try. Let us practise water again.",
    "done-below": "Let us watch together and try again.",
  },
  steps: [
    {
      id: "step1",
      kind: "choice",
      prompt: "Which one is a source of water?",
      options: [
        { id: "river", label: "River" },
        { id: "table", label: "Table" },
        { id: "stone", label: "Stone" },
      ],
      correctId: "river",
      praise: "Yes. A river is a source of water.",
      showScene: false,
    },
    {
      id: "step2",
      kind: "sort",
      prompt: "Put each picture in the right group.",
      bins: [
        { id: "source", label: "Where water comes from" },
        { id: "use", label: "How we use water" },
      ],
      items: [
        { id: "rain", label: "Rain" },
        { id: "drinking", label: "Drinking" },
        { id: "borehole", label: "Borehole" },
        { id: "washing", label: "Washing" },
        { id: "river", label: "River" },
        { id: "cooking", label: "Cooking" },
      ],
      key: { rain: "source", drinking: "use", borehole: "source", washing: "use", river: "source", cooking: "use" },
      praise: "Well done. You sorted them all.",
      showScene: false,
    },
    {
      id: "step3",
      kind: "choice",
      prompt: "The tap is dripping. What should we do?",
      options: [
        { id: "leave", label: "Leave it" },
        { id: "off", label: "Turn it off" },
        { id: "more", label: "Open it more" },
      ],
      correctId: "off",
      praise: "Good. We save water when we turn off the tap.",
      showScene: false,
    },
  ],
};
