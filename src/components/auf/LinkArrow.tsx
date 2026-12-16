/**
 * The arrow on "go somewhere" links and buttons ("Create an account",
 * "Back to home"), drawn as an icon rather than typed as a → / ← glyph, so it
 * sits on the text's centre line and matches the icon set. Pair it with the
 * `lk-arrow` class on a text link (bold, no underline); buttons already lay
 * out their children, so they take the arrow alone. It nudges on hover.
 */

import { ArrowLeft, ArrowRight } from "@/components/icons";

export function LinkArrow({ back = false }: { back?: boolean }) {
  const Icon = back ? ArrowLeft : ArrowRight;
  return (
    <Icon className="lk-arrow-i" data-dir={back ? "back" : "fwd"} strokeWidth={2.25} />
  );
}
