# Jarek Porombka — jarek.idkserver.de (Material 3 Expressive)

Statisches Portfolio für `jarek.idkserver.de` im **Material 3 Expressive** Designsystem (Emerald-Sage + Apricot Seed) mit Live-GitHub-Synchronisation — Teil des `idkserver.de`-Trios.

## Profilfoto & Projekt-Screenshots hinzufügen
1. Bild in `assets/` ablegen (z. B. `assets/profile.jpg` oder `assets/hogdrop.png`).
2. In `config.js` eintragen:
   - `photoUrl: "assets/profile.jpg"` (ohne Bild wird automatisch das M3-Cookie-Monogramm angezeigt — ganz ohne Platzhalter-Hinweis oder 404-Fehler)
   - `repoOverrides.HogDrop.coverImage: "assets/hogdrop.png"` (optional, ersetzt die eingebaute HogDrop-Illustration)

## Hosting
Reines HTML / CSS / JS ohne Build-Schritt — einfach direkt als Static Site deployen.
