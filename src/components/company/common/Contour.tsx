import type { Tone } from "@/components/system/tones";

/**
 * Formerly drew a soft wave shape behind a panel. Panels are now flat colour, so this renders nothing;
 * it stays exported so existing pages keep compiling.
 */
type Props = { tone: Tone; shape?: "low" | "high" | "corner" | "rise" };

export function Contour(props: Props) {
  void props;
  return null;
}
