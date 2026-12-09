// A compact bench formula: citrus first, roses at the centre, warmth last.
import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

type NoteDrop = readonly [name: string, drops: number];

interface BlendPlan {
  readonly destination: string;
  readonly characterLimit: number;
  readonly carrier: string;
  readonly tiers: readonly (readonly NoteDrop[])[];
  readonly resting: string;
  readonly caution: string;
}

const plan: BlendPlan = {
  destination: "/output/entry.txt",
  characterLimit: 280,
  carrier: "10ml perfumer's alcohol",
  tiers: [
    [
      ["bergamot", 12],
      ["orange", 10],
      ["mandarin", 8],
      ["orange-blossom", 6],
    ],
    [
      ["Turkish-rose", 14],
      ["jasmine", 10],
      ["ylang-ylang", 5],
      ["mimosa", 4],
    ],
    [
      ["patchouli", 8],
      ["white-musk", 8],
      ["vanilla", 5],
      ["vetiver", 3],
      ["tonka", 4],
      ["opoponax", 3],
    ],
  ],
  resting: "Macerate dark 4wks, shake wk1.",
  caution: "Patch-test; oils ≤15%, avoid sun.",
};

function renderTier(tier: readonly NoteDrop[]): string {
  return tier.map(([name, drops]) => `${name}${drops}`).join(" ");
}

function composeRecipe(blend: BlendPlan): string {
  const layers = blend.tiers.map(renderTier).join("; ");
  return `Inspired-by, not original: ${blend.carrier} + drops ${layers}. ${blend.resting} ${blend.caution}`;
}

function validate(text: string, blend: BlendPlan): void {
  if (!text.trim()) throw new Error("entry is blank");
  if (text.length > blend.characterLimit) {
    throw new Error(`entry is ${text.length} chars; limit is ${blend.characterLimit}`);
  }
  for (const tier of blend.tiers) {
    for (const [name] of tier) {
      if (!text.includes(name)) throw new Error(`missing note: ${name}`);
    }
  }
  if (!text.includes("Patch-test")) throw new Error("missing safety note");
}

const recipe = composeRecipe(plan);
validate(recipe, plan);
await mkdir(dirname(plan.destination), { recursive: true });
await writeFile(plan.destination, recipe, "utf8");
console.log(`${recipe.length} characters written to ${plan.destination}`);
