import type { Drill } from "./types.ts";

// Our own wording, aligned to Grade 1 sub-strand 1.5 Our market. Draft: confirm against the official KICD design.
export const marketDrill: Drill = {
  slug: "market",
  title: "Our market",
  subStrandCode: "1.5",
  scene: "none",
  status: "draft",
  clipText: {
    intro: "Let us visit our market.",
    retry: "Not that one. Listen and try again.",
    "done-exceeds": "Wonderful work. You know our market.",
    "done-meets": "Good work. You know our market.",
    "done-approaches": "Nice try. Let us visit the market again.",
    "done-below": "Let us watch together and try again.",
  },
  steps: [
    {
      id: "step1",
      kind: "choice",
      prompt: "Who sells fruits at a market stall?",
      options: [
        { id: "seller", label: "The seller" },
        { id: "buyer", label: "The buyer" },
        { id: "doctor", label: "The doctor" },
      ],
      correctId: "seller",
      praise: "Yes. The seller sells things at the market.",
      showScene: false,
    },
    {
      id: "step2",
      kind: "sort",
      prompt: "Put each food in the right basket.",
      bins: [
        { id: "fruits", label: "Fruits" },
        { id: "vegetables", label: "Vegetables" },
      ],
      items: [
        { id: "mango", label: "Mango" },
        { id: "cabbage", label: "Cabbage" },
        { id: "banana", label: "Banana" },
        { id: "sukuma", label: "Sukuma wiki" },
        { id: "orange", label: "Orange" },
        { id: "carrot", label: "Carrot" },
      ],
      key: { mango: "fruits", cabbage: "vegetables", banana: "fruits", sukuma: "vegetables", orange: "fruits", carrot: "vegetables" },
      praise: "Well done. Fruits and vegetables are in the right baskets.",
      showScene: false,
    },
    {
      id: "step3",
      kind: "choice",
      prompt: "How do we keep food clean at the market?",
      options: [
        { id: "ground", label: "Put it on the ground" },
        { id: "cover", label: "Cover it" },
        { id: "dirty", label: "Touch it with dirty hands" },
      ],
      correctId: "cover",
      praise: "Yes. Covered food stays clean.",
      showScene: false,
    },
  ],
};
