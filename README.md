# Crunchtime-Web

Website für **crunchtime-handball.de** mit Startseite, Impressum und Datenschutz (für die Website). Die Seite ist reines HTML und CSS mit einem kleinen Skript, braucht keinen Build-Schritt und setzt keine Cookies, Tracker oder Fremd-Dienste ein. Schrift und Bilder liegen in `assets/`.

Den Boden der Startseite (Holz oder Schwarzgrau) stellt der Hauptadmin in der Admin-App unter „Technik → Website“ um. Die Seite fragt ihn beim Laden einmal bei Supabase (Live) ab und zeigt ohne Antwort nach 700 ms Holz. Ohne JavaScript gibt es auch Holz.

```
index.html               Startseite (Stil inline, Torraum und Handys)
impressum/index.html     Impressum
datenschutz/index.html   Datenschutz für die Website
cookies/index.html       Cookies (keine)
assets/site.css          gemeinsames Aussehen
assets/fonts/            Barlow Condensed 800 (SIL Open Font License, Lizenz liegt bei)
assets/b/                Bilder der Startseite (WebP, erfundene Vereine), g/ in groß für Tablet und Computer
assets/wappen/           erfundene Wappen für den Ticker
assets/seite.js          Menü auf dem Handy
assets/og.jpg            Vorschaubild beim Teilen (1200 × 630)
assets/shots/            alte App-Fotos der ersten Startseite, nicht mehr verlinkt
CNAME                    crunchtime-handball.de (für GitHub Pages)
.nojekyll                GitHub Pages veröffentlicht die Dateien unverändert
```

Zum Ansehen ohne Server einfach `index.html` im Browser öffnen. Alle Links sind relativ.

## Online stellen (GitHub Pages)

Repo: `Crunchtimehandball/crunchtime-web` (öffentlich). Der Inhalt dieses Ordners gehört ins Wurzelverzeichnis des Repos.

### 1. Pages einschalten
Im Repo unter **Settings → Pages** bei „Source“ **Deploy from a branch** wählen, dann `main` und `/ (root)`.

### 2. Domain verifizieren (Organisation)
1. In GitHub die Organisation **Crunchtimehandball** öffnen, dann **Settings → Pages → Add a domain** und `crunchtime-handball.de` eingeben.
2. GitHub zeigt dann einen TXT-Eintrag an. Diesen bei INWX anlegen:

   | Typ | Name (Host) | Wert |
   |---|---|---|
   | TXT | `_github-pages-challenge-Crunchtimehandball` | den Code, den GitHub anzeigt |

3. Zurück in GitHub auf **Verify** klicken. Der TXT-Eintrag bleibt danach stehen.

### 3. DNS bei INWX
Unter crunchtime-handball.de → DNS:

**Löschen** (Parkseite von INWX):

| Typ | Name | Wert |
|---|---|---|
| A | `@` (leer) | `185.181.104.242` |
| A | `www` | `185.181.104.242` |

Gibt es für `@` oder `www` weitere Einträge der Parkseite (AAAA oder CNAME), diese ebenfalls löschen.

**Neu anlegen:**

| Typ | Name | Wert |
|---|---|---|
| A | `@` (leer) | `185.199.108.153` |
| A | `@` (leer) | `185.199.109.153` |
| A | `@` (leer) | `185.199.110.153` |
| A | `@` (leer) | `185.199.111.153` |
| AAAA | `@` (leer) | `2606:50c0:8000::153` |
| AAAA | `@` (leer) | `2606:50c0:8001::153` |
| AAAA | `@` (leer) | `2606:50c0:8002::153` |
| AAAA | `@` (leer) | `2606:50c0:8003::153` |
| CNAME | `www` | `crunchtimehandball.github.io` |

### 4. Eigene Domain im Repo
1. Im Repo unter **Settings → Pages → Custom domain** `crunchtime-handball.de` eintragen. Die Datei `CNAME` liegt schon bereit.
2. Warten, bis der DNS-Check grün ist und das Zertifikat ausgestellt wurde. Das kann etwas dauern.
3. Dann **Enforce HTTPS** einschalten.
4. Zum Schluss `https://crunchtime-handball.de` und `https://www.crunchtime-handball.de` aufrufen. GitHub leitet `www` auf die Hauptdomain weiter.

## Später austauschen
- **Kontakt-E-Mail auf der Startseite:** Vorerst steht dort die Adresse aus dem Impressum. Sobald das Postfach `kontakt@crunchtime-handball.de` existiert, an der markierten Stelle in `index.html` austauschen (Kommentar `KONTAKT-E-MAIL`, zwei Stellen).
- **App Store und Google Play** stehen als „bald“ da. Sobald es die Einträge gibt, die Links eintragen.
- **Zum Pilotstart:** die Datenschutzerklärung der Apps und die Nutzungsbedingungen ergänzen, mit Links in der Fußzeile und auf der Datenschutzseite.
