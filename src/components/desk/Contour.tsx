/**
 * Formerly drew soft wave shapes behind a panel. Panels are now flat colour, so this renders nothing;
 * it stays exported so existing pages keep compiling.
 */
type Props = { hue: "foil" | "wash" | "crimson" | "wine"; shape?: 0 | 1 | 2 };

export function Contour(props: Props) {
  void props;
  return null;
}
