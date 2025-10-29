import { Router } from 'express';
import { prisma } from '../db.js';

const router = Router();

router.get('/', async (_req, res) => {
  const invoices = await prisma.invoice.findMany({
    orderBy: { createdAt: 'desc' },
    include: { patient: true, items: { include: { product: true } } },
    take: 100
  });
  res.json(invoices);
});

router.post('/', async (req, res) => {
  const { patientId, items } = req.body ?? {};
  const code = `INV-${Date.now().toString().slice(-9)}`;
  const total = (items ?? []).reduce((s, it) => s + Number(it.quantity ?? 1) * Number(it.unitPrice ?? 0), 0);
  const created = await prisma.invoice.create({
    data: {
      code,
      patientId,
      total,
      items: {
        create: (items ?? []).map((it) => ({
          productId: it.productId,
          quantity: Number(it.quantity ?? 1),
          unitPrice: Number(it.unitPrice ?? 0)
        }))
      }
    },
    include: { patient: true, items: { include: { product: true } } }
  });
  res.status(201).json(created);
});

export default router;


