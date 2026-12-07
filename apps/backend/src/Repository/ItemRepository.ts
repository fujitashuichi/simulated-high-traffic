import type { ItemCrud } from "#Interface/ItemCrud.js"
import prisma from "#lib/prisma.js"

export const ItemRepository: ItemCrud = {
  async findAll() {
    return await prisma.item.findMany();
  },

  async findByTitle(title) {
    return await prisma.item.findMany({
      where: {
        title: { contains: title }
      }
    });
  },

  async findByCategory(category) {
    return await prisma.item.findMany({
      where: {
        category: { contains: category }
      }
    });
  },
}
