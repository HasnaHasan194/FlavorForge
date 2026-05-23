import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const PLACEHOLDER_API_KEYS = [
  'your_spoonacular_api_key',
  'your_spoonacular_key',
  'paste_your_real_key_here',
];

const envSchema = z.object({
  DATABASE_URL: z.string().min(1),
  SPOONACULAR_API_KEY: z
    .string()
    .min(10, 'SPOONACULAR_API_KEY is required')
    .refine(
      (key) => !PLACEHOLDER_API_KEYS.includes(key.trim().toLowerCase()),
      {
        message:
          'SPOONACULAR_API_KEY is still a placeholder. Get a free key at https://spoonacular.com/food-api/console and set it in backend/.env',
      }
    ),
  PORT: z.coerce.number().default(3333),
  TOKEN_EXPIRY_DAYS: z.coerce.number().default(30),
  CORS_ORIGIN: z.string().default('http://localhost:5173'),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error('Invalid environment variables:', parsed.error.flatten().fieldErrors);
  process.exit(1);
}

export const env = parsed.data;
