import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.35.0:4',
  releaseNotes: {
    en_US:
      'Updated the bundled browser image used for bookmark screenshots and archives. On arm64, Chromium is now 156.0.8078.114, fixing a critical vulnerability (CVE-2026-134401) that let a crafted web page run code outside the browser sandbox. On x86_64, Chrome stays at 158.0.8127.88, which already includes this fix. Details: https://security-tracker.debian.org/tracker/CVE-2026-134401',
    es_ES:
      'Se actualizó la imagen del navegador incluido para las capturas y los archivos de marcadores. En arm64, Chromium pasa a 156.0.8078.114 y corrige una vulnerabilidad crítica (CVE-2026-134401) que permitía a una página web manipulada ejecutar código fuera del sandbox del navegador. En x86_64, Chrome sigue en 158.0.8127.88, que ya incluye esta corrección. Detalles: https://security-tracker.debian.org/tracker/CVE-2026-134401',
    de_DE:
      'Das mitgelieferte Browser-Image für Screenshots und Archive von Lesezeichen wurde aktualisiert. Auf arm64 läuft Chromium jetzt in Version 156.0.8078.114 und behebt eine kritische Sicherheitslücke (CVE-2026-134401), über die eine präparierte Webseite Code außerhalb der Browser-Sandbox ausführen konnte. Auf x86_64 bleibt Chrome bei 158.0.8127.88, das diese Korrektur bereits enthält. Details: https://security-tracker.debian.org/tracker/CVE-2026-134401',
    pl_PL:
      'Zaktualizowano obraz przeglądarki używanej do zrzutów ekranu i archiwizacji zakładek. Na arm64 Chromium ma teraz wersję 156.0.8078.114, która usuwa krytyczną lukę (CVE-2026-134401) pozwalającą spreparowanej stronie internetowej uruchomić kod poza piaskownicą przeglądarki. Na x86_64 Chrome pozostaje w wersji 158.0.8127.88, która zawiera już tę poprawkę. Szczegóły: https://security-tracker.debian.org/tracker/CVE-2026-134401',
    fr_FR:
      "L'image du navigateur intégré pour les captures et les archives des favoris a été mise à jour. Sur arm64, Chromium passe à la version 156.0.8078.114 et corrige une vulnérabilité critique (CVE-2026-134401) qui permettait à une page web malveillante d'exécuter du code hors du bac à sable du navigateur. Sur x86_64, Chrome reste en version 158.0.8127.88, qui inclut déjà ce correctif. Détails : https://security-tracker.debian.org/tracker/CVE-2026-134401",
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
