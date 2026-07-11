import { z } from "zod";

export const envSchema = z.object({
  MONGO_URL: z.string().url(),
  TOKEN_SECRET: z.string().min(1),
  DOMAIN: z.string().url(),
  PORT: z.string().regex(/^\d+$/).transform(Number),
  SMTP_USERNAME: z.string().min(1),
  SMTP_PASSWORD: z.string().min(1),
  SMTP_HOST: z.string().min(1),
  SMTP_PORT: z.string().regex(/^\d+$/).transform(Number),
});

export const environmentVariables = envSchema.parse(process.env);

export default environmentVariables;
