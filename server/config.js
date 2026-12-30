export function appOrigin() {
  if (process.env.APP_ORIGIN) return new URL(process.env.APP_ORIGIN).origin;
  return 'http://localhost:5173';
}

export function isProductionDeployment() {
  return process.env.NODE_ENV === 'production';
}
