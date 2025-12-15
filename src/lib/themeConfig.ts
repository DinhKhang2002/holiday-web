// src/lib/themeConfig.ts
export const themeConfig = {
  christmas: {
    bg: "bg-red-700",
    text: "text-white",
    accent: "text-green-400",
    icon: "🎄",
    music: "Merry Christmas!",
    elements: "snow", // Hiệu ứng tuyết rơi
    font: "font-serif",
  },
  tet: {
    bg: "bg-red-600",
    text: "text-yellow-300",
    accent: "text-yellow-500",
    icon: "🧧",
    music: "Chúc Mừng Năm Mới",
    elements: "flower", // Hiệu ứng hoa đào/mai
    font: "font-sans",
  },
  valentine: {
    bg: "bg-pink-200",
    text: "text-red-600",
    accent: "text-pink-500",
    icon: "💖",
    music: "Happy Valentine",
    elements: "heart", // Hiệu ứng tim bay
    font: "font-cursive", // Cần import font
  },
  newyear: {
    bg: "bg-slate-900",
    text: "text-gold-400", // Cần config tailwind màu gold
    accent: "text-purple-400",
    icon: "🎆",
    music: "Happy New Year",
    elements: "firework",
    font: "font-mono",
  }
};