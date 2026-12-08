# Til App Store

Appen er pakket med Capacitor (`capacitor.config.json`). Påmindelser bliver planlagt som lokale notifikationer på telefonen (op til 60 ad gangen), så de kommer, selvom appen er lukket. Det sker i `scheduleNative()` i `index.html`.

## Det skal du selv have
1. **Apple Developer-konto** (99 USD/år): developer.apple.com/programs
2. **En Mac med Xcode**, eller en cloud-bygger som Codemagic (så slipper du for Mac).
3. Et **appId** du ejer. Der står `dk.tickbox.app` i `capacitor.config.json`; ret det, hvis du vil have et andet.

## Byg (på Mac)
```
npm install
npx cap add ios        # kun første gang
npm run ios            # kopierer appen, synkroniserer og åbner Xcode
```
I Xcode: vælg dit Team under Signing, tryk Run for at teste på telefon, derefter Product → Archive → Distribute App → App Store Connect.

## App Store Connect (skal udfyldes)
- Appikon 1024×1024 PNG uden gennemsigtighed (lav ud fra `icon.svg`)
- Skærmbilleder (iPhone 6,7" og 6,5")
- Privatlivspolitik-URL: `https://kraksspoke.github.io/TickBox-Launch/privacy.html` (kræver GitHub Pages)
- App Privacy: "Data Not Collected" passer; opgaver ligger krypteret og kan ikke læses af udvikleren
- Beskrivelse, kategori (Produktivitet), aldersgrænse

## Ikke testet endnu
Appen er ikke kørt i en rigtig iOS-app. Test på en rigtig iPhone: notifikationer med lukket app, Firebase-synkronisering, notch/sikkert område, tastatur.
