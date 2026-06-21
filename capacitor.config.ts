import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.nehed.catalogue', // Votre identifiant unique
  appName: 'MonCatalogue',      // Le nom qui apparaîtra sous l'icône sur votre téléphone
  webDir: 'dist/mon-catalogue-client/browser' // 👈 Corrigé : le chemin vers vos fichiers compilés
};

export default config;