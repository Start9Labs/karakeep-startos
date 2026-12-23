import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.36.0:2',
  releaseNotes: {
    en_US:
      'Updated the bundled browser that opens the pages you bookmark to save screenshots and archives, closing security vulnerabilities a malicious web page could exploit. On x86_64, Chrome is now 159.0.8154.112, with more than 500 security fixes. On arm64, Chromium is now 156.0.8078.159, with the security fixes Debian provides for that version. Chrome release notes: https://chromereleases.googleblog.com/2026/12/stable-channel-update-for-desktop_01147941507.html',
    es_ES:
      'Se actualizó el navegador incluido que abre las páginas que guardas para hacer capturas y archivos, y se corrigen vulnerabilidades de seguridad que una página web maliciosa podría aprovechar. En x86_64, Chrome pasa a 159.0.8154.112, con más de 500 correcciones de seguridad. En arm64, Chromium pasa a 156.0.8078.159, con las correcciones de seguridad que Debian ofrece para esa versión. Notas de la versión de Chrome: https://chromereleases.googleblog.com/2026/12/stable-channel-update-for-desktop_01147941507.html',
    de_DE:
      'Der mitgelieferte Browser, der gespeicherte Seiten für Screenshots und Archive öffnet, wurde aktualisiert. Damit werden Sicherheitslücken geschlossen, die eine bösartige Webseite ausnutzen könnte. Auf x86_64 läuft Chrome jetzt in Version 159.0.8154.112 mit mehr als 500 Sicherheitskorrekturen. Auf arm64 läuft Chromium jetzt in Version 156.0.8078.159 mit den Sicherheitskorrekturen, die Debian für diese Version bereitstellt. Versionshinweise zu Chrome: https://chromereleases.googleblog.com/2026/12/stable-channel-update-for-desktop_01147941507.html',
    pl_PL:
      'Zaktualizowano dołączoną przeglądarkę, która otwiera zapisywane strony, aby wykonać zrzuty ekranu i archiwa. Usuwa to luki bezpieczeństwa, które mogłaby wykorzystać złośliwa strona internetowa. Na x86_64 Chrome ma teraz wersję 159.0.8154.112 z ponad 500 poprawkami bezpieczeństwa. Na arm64 Chromium ma teraz wersję 156.0.8078.159 z poprawkami bezpieczeństwa, które Debian udostępnia dla tej wersji. Informacje o wydaniu Chrome: https://chromereleases.googleblog.com/2026/12/stable-channel-update-for-desktop_01147941507.html',
    fr_FR:
      'Le navigateur intégré, qui ouvre les pages que vous enregistrez pour en faire des captures et des archives, a été mis à jour et corrige des vulnérabilités de sécurité qu’une page web malveillante pourrait exploiter. Sur x86_64, Chrome passe à la version 159.0.8154.112, avec plus de 500 correctifs de sécurité. Sur arm64, Chromium passe à la version 156.0.8078.159, avec les correctifs de sécurité que Debian fournit pour cette version. Notes de version de Chrome : https://chromereleases.googleblog.com/2026/12/stable-channel-update-for-desktop_01147941507.html',
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
