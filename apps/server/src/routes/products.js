import { Router } from 'express';
import { prisma } from '../db.js';

const router = Router();

router.get('/', async (_req, res) => {
  const products = await prisma.product.findMany({ orderBy: { createdAt: 'desc' }, take: 200 });
  res.json(products);
});

router.post('/', async (req, res) => {
  const { code, name, price, quantity, expiresAt } = req.body ?? {};
  const created = await prisma.product.create({
    data: { code, name, price: Number(price ?? 0), quantity: Number(quantity ?? 0), expiresAt: expiresAt ? new Date(expiresAt) : null }
  });
  res.status(201).json(created);
});

export default router;


