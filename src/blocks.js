// Minecraft block color palette with representative RGB values
export const MINECRAFT_BLOCKS = [
  // Stone & Rock
  { id: "stone", name: "Stone", r: 125, g: 125, b: 125, emoji: "🪨" },
  { id: "cobblestone", name: "Cobblestone", r: 102, g: 102, b: 102, emoji: "🪨" },
  { id: "granite", name: "Granite", r: 153, g: 114, b: 99, emoji: "🟫" },
  { id: "diorite", name: "Diorite", r: 188, g: 188, b: 188, emoji: "⬜" },
  { id: "andesite", name: "Andesite", r: 136, g: 136, b: 136, emoji: "🩶" },
  { id: "obsidian", name: "Obsidian", r: 20, g: 18, b: 30, emoji: "⬛" },
  { id: "blackstone", name: "Blackstone", r: 42, g: 38, b: 48, emoji: "⬛" },

  // Wood
  { id: "oak_planks", name: "Oak Planks", r: 162, g: 130, b: 78, emoji: "🟫" },
  { id: "spruce_planks", name: "Spruce Planks", r: 114, g: 84, b: 48, emoji: "🟫" },
  { id: "birch_planks", name: "Birch Planks", r: 216, g: 200, b: 148, emoji: "🟨" },
  { id: "jungle_planks", name: "Jungle Planks", r: 160, g: 115, b: 80, emoji: "🟫" },
  { id: "acacia_planks", name: "Acacia Planks", r: 168, g: 90, b: 50, emoji: "🟠" },
  { id: "dark_oak_planks", name: "Dark Oak Planks", r: 66, g: 44, b: 21, emoji: "🟫" },
  { id: "mangrove_planks", name: "Mangrove Planks", r: 116, g: 54, b: 48, emoji: "🟫" },

  // Dirt & Ground
  { id: "dirt", name: "Dirt", r: 134, g: 96, b: 67, emoji: "🟫" },
  { id: "grass_block", name: "Grass Block", r: 95, g: 159, b: 53, emoji: "🟩" },
  { id: "gravel", name: "Gravel", r: 136, g: 126, b: 126, emoji: "🩶" },
  { id: "sand", name: "Sand", r: 219, g: 207, b: 163, emoji: "🟡" },
  { id: "red_sand", name: "Red Sand", r: 190, g: 102, b: 33, emoji: "🟠" },
  { id: "clay", name: "Clay", r: 160, g: 166, b: 179, emoji: "🩵" },
  { id: "soul_sand", name: "Soul Sand", r: 84, g: 64, b: 51, emoji: "🟫" },
  { id: "mycelium", name: "Mycelium", r: 111, g: 97, b: 111, emoji: "🟣" },
  { id: "podzol", name: "Podzol", r: 134, g: 96, b: 67, emoji: "🟫" },
  { id: "coarse_dirt", name: "Coarse Dirt", r: 120, g: 85, b: 59, emoji: "🟫" },
  { id: "rooted_dirt", name: "Rooted Dirt", r: 140, g: 104, b: 74, emoji: "🟫" },

  // Ores & Minerals
  { id: "coal_block", name: "Coal Block", r: 26, g: 26, b: 26, emoji: "⬛" },
  { id: "iron_block", name: "Iron Block", r: 220, g: 220, b: 220, emoji: "⬜" },
  { id: "gold_block", name: "Gold Block", r: 249, g: 236, b: 79, emoji: "🟡" },
  { id: "diamond_block", name: "Diamond Block", r: 99, g: 219, b: 213, emoji: "🩵" },
  { id: "emerald_block", name: "Emerald Block", r: 17, g: 178, b: 75, emoji: "💚" },
  { id: "lapis_block", name: "Lapis Block", r: 29, g: 68, b: 154, emoji: "🔵" },
  { id: "redstone_block", name: "Redstone Block", r: 175, g: 25, b: 15, emoji: "🔴" },
  { id: "netherite_block", name: "Netherite Block", r: 68, g: 58, b: 62, emoji: "⬛" },
  { id: "copper_block", name: "Copper Block", r: 180, g: 105, b: 75, emoji: "🟠" },
  { id: "amethyst_block", name: "Amethyst Block", r: 130, g: 78, b: 180, emoji: "🟣" },

  // Wool colors
  { id: "white_wool", name: "White Wool", r: 233, g: 236, b: 236, emoji: "⬜" },
  { id: "light_gray_wool", name: "Light Gray Wool", r: 142, g: 142, b: 134, emoji: "🩶" },
  { id: "gray_wool", name: "Gray Wool", r: 71, g: 79, b: 82, emoji: "🩶" },
  { id: "black_wool", name: "Black Wool", r: 20, g: 21, b: 25, emoji: "⬛" },
  { id: "brown_wool", name: "Brown Wool", r: 114, g: 71, b: 40, emoji: "🟫" },
  { id: "red_wool", name: "Red Wool", r: 160, g: 39, b: 34, emoji: "🔴" },
  { id: "orange_wool", name: "Orange Wool", r: 240, g: 118, b: 19, emoji: "🟠" },
  { id: "yellow_wool", name: "Yellow Wool", r: 248, g: 197, b: 39, emoji: "🟡" },
  { id: "lime_wool", name: "Lime Wool", r: 112, g: 185, b: 25, emoji: "💚" },
  { id: "green_wool", name: "Green Wool", r: 84, g: 109, b: 27, emoji: "🟢" },
  { id: "cyan_wool", name: "Cyan Wool", r: 21, g: 137, b: 145, emoji: "🩵" },
  { id: "light_blue_wool", name: "Light Blue Wool", r: 58, g: 175, b: 217, emoji: "🩵" },
  { id: "blue_wool", name: "Blue Wool", r: 53, g: 57, b: 157, emoji: "🔵" },
  { id: "purple_wool", name: "Purple Wool", r: 121, g: 42, b: 172, emoji: "🟣" },
  { id: "magenta_wool", name: "Magenta Wool", r: 189, g: 68, b: 179, emoji: "🟣" },
  { id: "pink_wool", name: "Pink Wool", r: 237, g: 141, b: 172, emoji: "🩷" },

  // Terracotta
  { id: "terracotta", name: "Terracotta", r: 152, g: 94, b: 67, emoji: "🟫" },
  { id: "white_terracotta", name: "White Terracotta", r: 209, g: 178, b: 161, emoji: "🟫" },
  { id: "orange_terracotta", name: "Orange Terracotta", r: 161, g: 83, b: 37, emoji: "🟠" },
  { id: "yellow_terracotta", name: "Yellow Terracotta", r: 186, g: 133, b: 35, emoji: "🟡" },
  { id: "red_terracotta", name: "Red Terracotta", r: 143, g: 61, b: 46, emoji: "🔴" },
  { id: "brown_terracotta", name: "Brown Terracotta", r: 77, g: 51, b: 35, emoji: "🟫" },
  { id: "green_terracotta", name: "Green Terracotta", r: 76, g: 83, b: 42, emoji: "🟢" },
  { id: "cyan_terracotta", name: "Cyan Terracotta", r: 86, g: 91, b: 91, emoji: "🩵" },
  { id: "blue_terracotta", name: "Blue Terracotta", r: 74, g: 59, b: 91, emoji: "🔵" },
  { id: "purple_terracotta", name: "Purple Terracotta", r: 118, g: 70, b: 86, emoji: "🟣" },
  { id: "magenta_terracotta", name: "Magenta Terracotta", r: 149, g: 88, b: 108, emoji: "🟣" },
  { id: "pink_terracotta", name: "Pink Terracotta", r: 161, g: 78, b: 78, emoji: "🩷" },
  { id: "gray_terracotta", name: "Gray Terracotta", r: 57, g: 42, b: 35, emoji: "🩶" },
  { id: "light_gray_terracotta", name: "Light Gray Terracotta", r: 135, g: 107, b: 98, emoji: "🩶" },
  { id: "black_terracotta", name: "Black Terracotta", r: 37, g: 22, b: 16, emoji: "⬛" },
  { id: "lime_terracotta", name: "Lime Terracotta", r: 103, g: 117, b: 52, emoji: "💚" },
  { id: "light_blue_terracotta", name: "Light Blue Terracotta", r: 113, g: 108, b: 137, emoji: "🩵" },

  // Concrete
  { id: "white_concrete", name: "White Concrete", r: 207, g: 213, b: 214, emoji: "⬜" },
  { id: "light_gray_concrete", name: "Light Gray Concrete", r: 125, g: 125, b: 115, emoji: "🩶" },
  { id: "gray_concrete", name: "Gray Concrete", r: 54, g: 57, b: 61, emoji: "🩶" },
  { id: "black_concrete", name: "Black Concrete", r: 8, g: 10, b: 15, emoji: "⬛" },
  { id: "brown_concrete", name: "Brown Concrete", r: 96, g: 59, b: 31, emoji: "🟫" },
  { id: "red_concrete", name: "Red Concrete", r: 142, g: 32, b: 32, emoji: "🔴" },
  { id: "orange_concrete", name: "Orange Concrete", r: 224, g: 97, b: 0, emoji: "🟠" },
  { id: "yellow_concrete", name: "Yellow Concrete", r: 240, g: 175, b: 21, emoji: "🟡" },
  { id: "lime_concrete", name: "Lime Concrete", r: 94, g: 168, b: 24, emoji: "💚" },
  { id: "green_concrete", name: "Green Concrete", r: 73, g: 91, b: 36, emoji: "🟢" },
  { id: "cyan_concrete", name: "Cyan Concrete", r: 21, g: 119, b: 136, emoji: "🩵" },
  { id: "light_blue_concrete", name: "Light Blue Concrete", r: 35, g: 137, b: 198, emoji: "🩵" },
  { id: "blue_concrete", name: "Blue Concrete", r: 44, g: 46, b: 143, emoji: "🔵" },
  { id: "purple_concrete", name: "Purple Concrete", r: 100, g: 31, b: 156, emoji: "🟣" },
  { id: "magenta_concrete", name: "Magenta Concrete", r: 169, g: 48, b: 159, emoji: "🟣" },
  { id: "pink_concrete", name: "Pink Concrete", r: 213, g: 101, b: 143, emoji: "🩷" },

  // Leaves & Plants
  { id: "oak_leaves", name: "Oak Leaves", r: 59, g: 94, b: 43, emoji: "🍃" },
  { id: "spruce_leaves", name: "Spruce Leaves", r: 42, g: 75, b: 58, emoji: "🌲" },
  { id: "birch_leaves", name: "Birch Leaves", r: 80, g: 109, b: 60, emoji: "🍃" },

  // Special
  { id: "snow_block", name: "Snow Block", r: 248, g: 252, b: 252, emoji: "⬜" },
  { id: "ice", name: "Ice", r: 145, g: 184, b: 233, emoji: "🩵" },
  { id: "blue_ice", name: "Blue Ice", r: 116, g: 167, b: 240, emoji: "🔵" },
  { id: "packed_ice", name: "Packed Ice", r: 160, g: 206, b: 240, emoji: "🩵" },
  { id: "glowstone", name: "Glowstone", r: 221, g: 171, b: 89, emoji: "🟡" },
  { id: "shroomlight", name: "Shroomlight", r: 238, g: 164, b: 88, emoji: "🟠" },
  { id: "sea_lantern", name: "Sea Lantern", r: 172, g: 207, b: 200, emoji: "🩵" },
  { id: "honey_block", name: "Honey Block", r: 234, g: 149, b: 46, emoji: "🟡" },
  { id: "magma_block", name: "Magma Block", r: 141, g: 58, b: 22, emoji: "🔴" },
  { id: "nether_rack", name: "Netherrack", r: 114, g: 53, b: 53, emoji: "🔴" },
  { id: "end_stone", name: "End Stone", r: 219, g: 222, b: 158, emoji: "🟡" },
];

export function closestBlock(r, g, b) {
  let best = null;
  let bestDist = Infinity;
  for (const block of MINECRAFT_BLOCKS) {
    const dist = (r - block.r) ** 2 + (g - block.g) ** 2 + (b - block.b) ** 2;
    if (dist < bestDist) {
      bestDist = dist;
      best = block;
    }
  }
  return best;
}
