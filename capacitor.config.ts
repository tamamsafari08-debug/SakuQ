import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'id.sakuq.app',
  appName: 'SakuQ',
  webDir: 'dist',
  android: {
    allowMixedContent: false,
    backgroundColor: '#FAF9F6',
  },
  server: {
    androidScheme: 'https',
  },
};

export default config;
