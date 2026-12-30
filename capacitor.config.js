/** @type {import('@capacitor/cli').CapacitorConfig} */
const config = {
  appId: 'com.fitbody.app',
  appName: 'FITBODY',
  webDir: 'public',
  android: {
    allowMixedContent: false,
  },
  plugins: {
    FirebaseAuthentication: {
      providers: ['google.com'],
    },
  },
};

export default config;
