export const config = {
  baseUrl: process.env.BASE_URL || 'http://localhost:5173',
  headless: process.env.HEADLESS !== 'false',
  slowMo: Number(process.env.SLOWMO) || 0,
  timeout: Number(process.env.TIMEOUT) || 30000,
};
