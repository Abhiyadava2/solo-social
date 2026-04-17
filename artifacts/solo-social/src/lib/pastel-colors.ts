export const PASTEL_COLORS = [
  { bg: "#FFD6D6", text: "#7A2020" },
  { bg: "#FFE5CC", text: "#7A3A00" },
  { bg: "#FFF5CC", text: "#6B5800" },
  { bg: "#D6F5D6", text: "#1A5C1A" },
  { bg: "#D6EEF5", text: "#14546A" },
  { bg: "#D6D6FF", text: "#2A2A8C" },
  { bg: "#F5D6F5", text: "#6A2A6A" },
  { bg: "#FFE8F0", text: "#8C1A47" },
  { bg: "#D6F5EE", text: "#1A5C4A" },
  { bg: "#FFF0D6", text: "#6A4800" },
];

export function getPastelColor(colorIndex: number) {
  return PASTEL_COLORS[colorIndex % PASTEL_COLORS.length];
}

export function randomColorIndex(): number {
  return Math.floor(Math.random() * PASTEL_COLORS.length);
}
