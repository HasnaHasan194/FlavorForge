import { z } from 'zod';
import { MESSAGES } from '../../shared/constants/messages';

export const registerSchema = z.object({
  email: z.string().email(MESSAGES.VALIDATION.INVALID_EMAIL),
  password: z.string().min(8, MESSAGES.VALIDATION.PASSWORD_MIN_LENGTH),
  name: z.string().optional(),
});

export const loginSchema = z.object({
  email: z.string().email(MESSAGES.VALIDATION.INVALID_EMAIL),
  password: z.string().min(1, MESSAGES.VALIDATION.PASSWORD_REQUIRED),
});
