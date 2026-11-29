export function appOrigin() {
  if (process.env.VERCEL_ENV === 'preview' && process.env.VERCEL_URL) {
    return new URL(`https://${process.env.VERCEL_URL}`).origin;
  }
  if (process.env.APP_ORIGIN) return new URL(process.env.APP_ORIGIN).origin;
  if (process.env.VERCEL_URL) return new URL(`https://${process.env.VERCEL_URL}`).origin;
  return 'http://localhost:5173';
}

export function isProductionDeployment() {
  return process.env.NODE_ENV === 'production' && process.env.VERCEL_ENV !== 'preview';
}
