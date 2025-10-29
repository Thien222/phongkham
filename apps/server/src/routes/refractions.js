import { Router } from 'express';
import { prisma } from '../db.js';

const router = Router();

router.get('/', async (req, res) => {
  const patientId = String(req.query.patientId ?? '');
  const data = await prisma.refraction.findMany({
    where: patientId ? { patientId } : undefined,
    orderBy: { createdAt: 'desc' },
    take: 100
  });
  res.json(data);
});

router.post('/', async (req, res) => {
  const { patientId, od, os, notes } = req.body ?? {};
  const created = await prisma.refraction.create({
    data: {
      patientId,
      odSph: od?.sph ?? null,
      odCyl: od?.cyl ?? null,
      odAx: od?.ax ?? null,
      odAdd: od?.add ?? null,
      odNeed: od?.need ?? null,
      osSph: os?.sph ?? null,
      osCyl: os?.cyl ?? null,
      osAx: os?.ax ?? null,
      osAdd: os?.add ?? null,
      osNeed: os?.need ?? null,
      notes: notes ?? null
    }
  });
  res.status(201).json(created);
});

export default router;


