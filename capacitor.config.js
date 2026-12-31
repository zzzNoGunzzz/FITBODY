/** @type {import('@capacitor/cli').CapacitorConfig} */
const config = {
  appId: 'com.fitbody.app',
  appName: 'FITBODY',
  webDir: 'public',
  android: {
    allowMixedContent: false,
    loggingBehavior: 'none',
  },
  plugins: {
    CapacitorHttp: {
      enabled: true,
    },
    FirebaseAuthentication: {
      providers: ['google.com'],
    },
  },
};

export default config;
