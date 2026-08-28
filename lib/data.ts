export const GIRL_NAME = "Tasnim";

export interface SelectableItem {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export const PLACES: SelectableItem[] = [
  { id: "sunset", icon: "🌅", title: "Sunset Spot", description: "Watch the sunset together" },
  { id: "cafe", icon: "☕", title: "Cozy Café", description: "Coffee, desserts & talking for hours" },
  { id: "view", icon: "🌊", title: "Beautiful View", description: "A peaceful place with a beautiful view" },
  { id: "walk", icon: "🌳", title: "Romantic Walk", description: "A quiet walk together" },
];

export const FOODS: SelectableItem[] = [
  { id: "pizza", icon: "🍕", title: "Pizza", description: "" },
  { id: "pasta", icon: "🍝", title: "Pasta", description: "" },
  { id: "burgers", icon: "🍔", title: "Burgers", description: "" },
  { id: "sushi", icon: "🍣", title: "Sushi", description: "" },
  { id: "dessert", icon: "🍰", title: "Dessert & Cake", description: "" },
  { id: "coffee", icon: "☕", title: "Coffee & Dessert", description: "" },
];

export const VIBES: SelectableItem[] = [
  { id: "romantic", icon: "🌹", title: "Romantic", description: "" },
  { id: "fun", icon: "😂", title: "Fun & chaotic", description: "" },
  { id: "cozy", icon: "🌙", title: "Calm & cozy", description: "" },
  { id: "fancy", icon: "✨", title: "Fancy", description: "" },
  { id: "movie", icon: "🎬", title: "Movie night", description: "" },
  { id: "sunset", icon: "🌅", title: "Sunset date", description: "" },
];

export const NO_BUTTON_MESSAGES = [
  "Nope 😌",
  "Try again 😂",
  "You can't say no!",
  "Nice try 😭",
  "Absolutely not 😭",
  "That button is broken 👀",
  "Choose YES 😌❤️",
];
