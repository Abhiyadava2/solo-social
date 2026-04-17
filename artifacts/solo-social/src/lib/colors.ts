export const PASTEL_COLORS = [
  { bg: 'bg-[#FFB3BA]', text: 'text-[#8A3A41]', border: 'border-[#FFB3BA]/50' }, // Rose Pink
  { bg: 'bg-[#FFDFBA]', text: 'text-[#8A5A2B]', border: 'border-[#FFDFBA]/50' }, // Peach Orange
  { bg: 'bg-[#FFFFBA]', text: 'text-[#8A8A2B]', border: 'border-[#FFFFBA]/50' }, // Lemon Yellow
  { bg: 'bg-[#BAFFC9]', text: 'text-[#3A8A48]', border: 'border-[#BAFFC9]/50' }, // Mint Green
  { bg: 'bg-[#BAE1FF]', text: 'text-[#3A6B8A]', border: 'border-[#BAE1FF]/50' }, // Sky Blue
  { bg: 'bg-[#E0BAFF]', text: 'text-[#5A3A8A]', border: 'border-[#E0BAFF]/50' }, // Lavender Purple
  { bg: 'bg-[#FFBAE1]', text: 'text-[#8A3A6B]', border: 'border-[#FFBAE1]/50' }, // Lilac Violet
  { bg: 'bg-[#FFC9BA]', text: 'text-[#8A483A]', border: 'border-[#FFC9BA]/50' }, // Coral Red
  { bg: 'bg-[#C9BAFF]', text: 'text-[#483A8A]', border: 'border-[#C9BAFF]/50' }, // Periwinkle
  { bg: 'bg-[#BAFFDF]', text: 'text-[#3A8A6B]', border: 'border-[#BAFFDF]/50' }, // Turquoise
];

export const getPastelColor = (index: number) => {
  return PASTEL_COLORS[index % PASTEL_COLORS.length];
};
