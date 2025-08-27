import { Router } from 'express';
import Joi from 'joi';
import { validate } from '../middlewares/validateMiddleware.js';
import { register, login, refresh, logout, me } from '../controllers/authController.js';
import { requireAuth } from '../middlewares/authMiddleware.js';

const router = Router();

const registerSchema = Joi.object({
  body: Joi.object({
    username: Joi.string().alphanum().min(3).max(32).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(8).max(128).required()
  })
});

const loginSchema = Joi.object({
  body: Joi.object({
    emailOrUsername: Joi.string().required(),
    password: Joi.string().required()
  })
});

router.post('/register', validate(registerSchema), register);
router.post('/login', validate(loginSchema), login);
router.post('/refresh', refresh);
router.post('/logout', logout);
router.get('/me', requireAuth, me);

export default router;
