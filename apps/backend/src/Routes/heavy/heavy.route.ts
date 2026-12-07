import type { ItemCrud } from "#Interface/ItemCrud.js";
import express, { Router } from "express";

export const createHeavyRouter = (itemRepo: ItemCrud): Router => {
  const router = express.Router();

  router.post('/register', async (req, res) => {
    const existingItems = await itemRepo.findAll();
    const payload = req.body.items;

    const matched = payload.map((input: { keyword: string; }) => ({
      ...input,
      duplicates: existingItems.filter((item) => item.title.includes(input.keyword)),
    }));

    matched.sort((
      a: { duplicates: string | any[]; },
      b: { duplicates: string | any[]; }
    ) => b.duplicates.length - a.duplicates.length
    );

    res.json({ result: matched });
  });

  return router;
};
