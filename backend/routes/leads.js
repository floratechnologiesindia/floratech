import express from 'express';
import rateLimit from 'express-rate-limit';
import { body, validationResult } from 'express-validator';
import Lead from '../models/Lead.js';
import { asyncRoute } from '../middleware/asyncRoute.js';
import { protect } from '../middleware/auth.js';
import { sendNewLeadEmail } from '../services/notifyLeadEmail.js';

const router = express.Router();

const leadSubmitLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 25,
  standardHeaders: true,
  legacyHeaders: false,
});

router.get('/', protect, asyncRoute(async (req, res) => {
  const leads = await Lead.find().sort({ createdAt: -1 });
  res.json(leads);
}));

router.post('/',
  leadSubmitLimiter,
  body('name').isString().bail().notEmpty().isLength({ max: 200 }),
  body('email').isString().bail().isEmail(),
  body('phone').isString().bail().notEmpty().isLength({ max: 50 }),
  body('service').isString().bail().notEmpty().isLength({ max: 200 }),
  body('message').optional().isString().bail().isLength({ max: 10000 }),
  body('source').optional().isString().bail().isLength({ max: 200 }),
  asyncRoute(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { name, email, phone, service, message, source } = req.body;
    const lead = new Lead({ name, email, phone, service, message, source });
    await lead.save();
    void sendNewLeadEmail(lead);
    res.status(201).json({ message: 'Lead captured', lead });
  })
);

router.delete('/:id', protect, asyncRoute(async (req, res) => {
  const lead = await Lead.findByIdAndDelete(req.params.id);
  if (!lead) return res.status(404).json({ message: 'Lead not found' });
  res.json({ message: 'Lead removed' });
}));

export default router;
