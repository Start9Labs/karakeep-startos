import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.36.0:1',
  releaseNotes: {
    en_US:
      'Karakeep stops without waiting for a running health check to finish.',
    es_ES:
      'Karakeep se detiene sin esperar a que termine una comprobación de estado en curso.',
    de_DE:
      'Karakeep wird beendet, ohne auf den Abschluss einer laufenden Statusprüfung zu warten.',
    pl_PL:
      'Karakeep zatrzymuje się bez czekania na zakończenie trwającego sprawdzania stanu.',
    fr_FR:
      'Karakeep s’arrête sans attendre la fin d’une vérification d’état en cours.',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
