import { mkdirSync, writeFileSync } from "node:fs";

// Kitchen perfumery, inspired-by only: a bright fruity opening over a
// white-floral heart, softened by a warm musky base. All amounts are
// drops of cosmetic fragrance oil for one 10 ml spray bottle.
const recipe = [
  "Golden Hour — an inspired-by J'adore blend (10 ml bottle)",
  "Base: musk 3, vanilla 2, blackberry 2, cedar 1 drops.",
  "Heart: jasmine 4, lily-of-the-valley 3, tuberose 2, freesia 2, rose 2, plum 2, orchid 1, violet 1 drops.",
  "Top: pear 3, mandarin 3, bergamot 3, melon 2, magnolia 2, peach 2 drops.",
  "Plus 160 drops perfumer's alcohol; use a pipette and cosmetic fragrance oils (not food flavourings).",
  "Pour the alcohol into a clean 10 ml spray bottle, add the base drops and swirl. Add the heart drops and swirl again, then the top drops, so pear, melon and citrus stay bright over the jasmine-tuberose glow. Cap, label, and macerate 14 days in a dark cupboard, shaking daily for the first week; rest a week more if sharp.",
  "Patch-test one spray on the inner elbow and wait 24 hours before wearing; stop if it itches or reddens, and keep away from eyes and broken skin.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(recipe.length);
