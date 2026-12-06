import type { Item } from "#generated/zod/index.js";

export interface ItemCrud {
  findAll(): Promise<Item[]>;
  findByTitle(title: string): Promise<Item[]>;
  findByCategory(category: string): Promise<Item[]>;
}
