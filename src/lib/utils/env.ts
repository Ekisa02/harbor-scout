export const env = {
  DRY_RUN: process.env.DRY_RUN !== '0',
  SAFE_MODE: process.env.SAFE_MODE !== '0',
  AUTHORIZATION_REQUIRED: process.env.AUTHORIZATION_REQUIRED !== '0',
  AUTHORIZED_SIGNER: process.env.AUTHORIZED_SIGNER || '',
  AUTHORIZATION_STATEMENT: process.env.AUTHORIZATION_STATEMENT || '',
  CONCURRENCY: Number(process.env.CONCURRENCY || 20),
  RATE_LIMIT: Number(process.env.RATE_LIMIT || 20),
  CONNECT_TIMEOUT_MS: Number(process.env.CONNECT_TIMEOUT_MS || 800),
  BANNER_TIMEOUT_MS: Number(process.env.BANNER_TIMEOUT_MS || 600),
  NVD_API_KEY: process.env.NVD_API_KEY || ''
};
