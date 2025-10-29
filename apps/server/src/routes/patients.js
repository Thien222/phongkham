import { Router } from 'express';
import { prisma } from '../db.js';

const router = Router();

router.get('/', async (req, res, next) => {
  try {
    const q = String(req.query.q ?? '').trim();
    const patients = await prisma.patient.findMany({
      where: q ? {
        OR: [
          { fullName: { contains: q, mode: 'insensitive' } },
          { phone: { contains: q } },
          { code: { contains: q } }
        ]
      } : undefined,
      orderBy: { createdAt: 'desc' },
      take: 100
    });
    res.json(patients);
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  try {
    const { fullName, phone, gender, birthDate, address } = req.body ?? {};
    const code = `BN-${Date.now().toString().slice(-6)}`;
    const created = await prisma.patient.create({
      data: { code, fullName, phone, gender, birthDate: birthDate ? new Date(birthDate) : null, address }
    });
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

export default router;


