import 'dotenv/config';

const required = (name: string, fallback?: string) => {
  const value = process.env[name] ?? fallback;
  if (value === undefined) {
    throw new Error(`Missing environment variable: ${name}`);
  }
  return value;
};

export const ENV = {
  PORT: Number(required('PORT', '3000')),
  NODE_ENV: required('NODE_ENV', 'development'),
  JOTFORM_API_KEY: required('JOTFORM_API_KEY'),
  BITRIX_WEBHOOK_URL: required('BITRIX_WEBHOOK_URL'),
};
