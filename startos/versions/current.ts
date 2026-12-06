import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.36.0:0',
  releaseNotes: {
    en_US: `Updated Karakeep to 0.36.0.

**Security**

- Crawled pages can no longer use shared workers to reach addresses on your local network
- Feed fetches and crawls can no longer exhaust the service's memory with oversized responses
- Text bookmarks are capped at 100,000 characters and notes at 50,000

**Features**

- 2026 Wrapped, a year recap under Settings → Stats
- Move a bookmark from one list to another
- Tag searches ignore case

**Fixes**

- Pages in non-UTF-8 charsets keep their characters and archive correctly
- Bot checks and login walls no longer replace a bookmark's content
- Faster stats page and lower memory use

[Full release notes](https://github.com/karakeep-app/karakeep/releases/tag/v0.36.0)`,
    es_ES: `Karakeep actualizado a 0.36.0.

**Seguridad**

- Las páginas rastreadas ya no pueden usar shared workers para acceder a direcciones de su red local
- La descarga de feeds y el rastreo ya no pueden agotar la memoria del servicio con respuestas enormes
- Los marcadores de texto se limitan a 100.000 caracteres y las notas a 50.000

**Novedades**

- 2026 Wrapped, un resumen del año en Ajustes → Estadísticas
- Mover un marcador de una lista a otra
- Las búsquedas por etiqueta no distinguen mayúsculas

**Correcciones**

- Las páginas con codificaciones distintas de UTF-8 conservan sus caracteres y se archivan correctamente
- Las comprobaciones antibots y los muros de inicio de sesión ya no reemplazan el contenido de un marcador
- Página de estadísticas más rápida y menor uso de memoria

[Notas completas](https://github.com/karakeep-app/karakeep/releases/tag/v0.36.0)`,
    de_DE: `Karakeep auf 0.36.0 aktualisiert.

**Sicherheit**

- Gecrawlte Seiten können über Shared Workers keine Adressen in Ihrem lokalen Netzwerk mehr erreichen
- Feed-Abrufe und Crawls können den Speicher des Dienstes nicht mehr mit übergroßen Antworten erschöpfen
- Text-Lesezeichen sind auf 100.000 Zeichen und Notizen auf 50.000 begrenzt

**Neu**

- 2026 Wrapped, ein Jahresrückblick unter Einstellungen → Statistiken
- Lesezeichen von einer Liste in eine andere verschieben
- Tag-Suchen ignorieren Groß- und Kleinschreibung

**Fehlerbehebungen**

- Seiten mit anderen Zeichensätzen als UTF-8 behalten ihre Zeichen und werden korrekt archiviert
- Bot-Prüfungen und Login-Sperren ersetzen nicht mehr den Inhalt eines Lesezeichens
- Schnellere Statistikseite und geringerer Speicherverbrauch

[Vollständige Versionshinweise](https://github.com/karakeep-app/karakeep/releases/tag/v0.36.0)`,
    pl_PL: `Zaktualizowano Karakeep do wersji 0.36.0.

**Bezpieczeństwo**

- Indeksowane strony nie mogą już używać shared workers do łączenia się z adresami w sieci lokalnej
- Pobieranie kanałów i indeksowanie stron nie mogą już wyczerpać pamięci usługi zbyt dużymi odpowiedziami
- Zakładki tekstowe są ograniczone do 100 000 znaków, a notatki do 50 000

**Nowości**

- 2026 Wrapped, podsumowanie roku w Ustawienia → Statystyki
- Przenoszenie zakładki z jednej listy do innej
- Wyszukiwanie po tagach ignoruje wielkość liter

**Poprawki**

- Strony w kodowaniach innych niż UTF-8 zachowują znaki i są poprawnie archiwizowane
- Weryfikacje antybotowe i ekrany logowania nie zastępują już treści zakładki
- Szybsza strona statystyk i mniejsze zużycie pamięci

[Pełne informacje o wydaniu](https://github.com/karakeep-app/karakeep/releases/tag/v0.36.0)`,
    fr_FR: `Karakeep mis à jour vers 0.36.0.

**Sécurité**

- Les pages explorées ne peuvent plus utiliser de shared workers pour atteindre des adresses de votre réseau local
- La récupération des flux et l'exploration des pages ne peuvent plus épuiser la mémoire du service avec des réponses démesurées
- Les favoris texte sont limités à 100 000 caractères et les notes à 50 000

**Nouveautés**

- 2026 Wrapped, un bilan de l'année dans Paramètres → Statistiques
- Déplacer un favori d'une liste à une autre
- Les recherches par étiquette ignorent la casse

**Corrections**

- Les pages dans des encodages autres qu'UTF-8 conservent leurs caractères et sont archivées correctement
- Les vérifications anti-robots et les pages de connexion ne remplacent plus le contenu d'un favori
- Page de statistiques plus rapide et consommation de mémoire réduite

[Notes de version complètes](https://github.com/karakeep-app/karakeep/releases/tag/v0.36.0)`,
  },
  migrations: {
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
