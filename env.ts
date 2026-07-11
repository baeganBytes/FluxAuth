import { z } from "zod";

export const envSchema = z.object({
  MONGO_URL: z
    .string()
    .url(
      "mongodb+srv://baegan189_db_user:Baeganisgreat12@cluster0.8dj0c3n.mongodb.net/fullstackapplication",
    ),
  TOKEN_SECRET: z.string().min(1),
  DOMAIN: z.string().url("http://localhost:3000"),
  PORT: z.string().regex(/^\d+$/).transform(Number),
  SMTP_USERNAME: z.string().min(1),
  SMTP_PASSWORD: z.string().min(1),
  SMTP_HOST: z.string().min(1),
  SMTP_PORT: z.string().regex(/^\d+$/).transform(Number),
});

export const environmentVariables = envSchema.parse(process.env);

export default environmentVariables;
