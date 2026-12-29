import express from 'express';
import jwt from 'jsonwebtoken';
import { body, validationResult } from 'express-validator';
import { asyncRoute } from '../middleware/asyncRoute.js';
import Admin from '../models/Admin.js';

const router = express.Router();

router.post('/login',
  body('email').isString().bail().isEmail(),
  body('password').isString().bail().isLength({ min: 6 }),
  asyncRoute(async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;
    const admin = await Admin.findOne({ email });

    if (!admin || !(await admin.matchPassword(password))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: admin._id, email: admin.email }, process.env.JWT_SECRET, { expiresIn: '8h' });
    return res.json({ token, admin: { email: admin.email } });
  })
);

export default router;
