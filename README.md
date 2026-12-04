# Serra Sport

Web informativa del taller mecànic Serra Sport, a Santa Maria del Camí
(Mallorca). El negoci també apareix com a **Serra Sport TLR** a Google Maps.
La web presenta el taller, els seus serveis i projectes, i facilita el
contacte i la sol·licitud de cita.

## Informació del negoci

- **Nom comercial:** Serra Sport.
- **Activitat:** mecànica i motors, electrònica i programari per a vehicles,
  preparació per a competició, ajust del rendiment i fabricació de peces.
- **Vehicles:** motos, cotxes, vehicles de competició, superesportius i
  vehicles poc habituals.
- **Trajectòria:** la web indica que el projecte va començar l'any 2000.
- **Ubicació:** Carrer Marquès de la Fontsanta, 32, 07320 Santa Maria del Camí,
  Mallorca, Illes Balears.
- **Telèfon:** [+34 971 620 810](tel:+34971620810).
- **Correu electrònic:** [serrasport@gmail.com](mailto:serrasport@gmail.com).
- **Horari:** dilluns–dijous, 09:00–17:30; divendres, 08:00–16:00; dissabte i
  diumenge, tancat.

La web descriu serveis de manteniment, reparació i reconstrucció de motors;
preparació i reparació de vehicles de competició; electrònica i programari a
mida; banc de proves i mesura de potència; mecanitzat i fabricació de peces; i
equipament per fer proves habituals d'ITV. També indica que el taller dona
suport a altres tallers en feines especialitzades.

Una fitxa informativa anterior esmenta, a més, aire condicionat, pneumàtics,
suspensions a mida, un dinamòmetre Cartec 4WD, equipament MAHA i distribució de
TLR Sport. Aquests detalls s'han de confirmar amb el negoci abans de presentar-
los com a serveis vigents: no es descriuen a la web actual.

## Web i enllaços oficials

- **Web del projecte (GitHub Pages):**
  [amartorells-esliceu.github.io/SerraSport](https://amartorells-esliceu.github.io/SerraSport/).
  El desplegament es configura automàticament en publicar canvis a `main`.
- **Google Maps:** [Serra Sport TLR](https://www.google.com/maps/place/Serra+Sport+TLR/@39.651262,2.7747681,17z/data=!3m1!4b1!4m6!3m5!1s0x1297ea8316c92ba5:0xb5468796ecd08bb4!8m2!3d39.651262!4d2.7747681!16s%2Fg%2F11bw82vcsh?entry=ttu).
- **Facebook:** [Serra Sport Racing](https://www.facebook.com/serrasportracing/).
- **Instagram:** [@serrasport_tlrsport](https://www.instagram.com/serrasport_tlrsport/?hl=es).
- **TikTok:** [@serrasport](https://www.tiktok.com/@serrasport).
- **YouTube:** [@serrasporttlr7466](https://www.youtube.com/@serrasporttlr7466).

## Requisits funcionals de la web

La web ha de:

1. Presentar Serra Sport, la seva ubicació, trajectòria, serveis i especialitats
   amb informació coherent amb les dades del negoci.
2. Permetre navegar entre les seccions d'inici, serveis, taller, projectes i
   contacte; el menú s'ha de poder obrir i tancar en dispositius mòbils.
3. Mostrar fotografies del taller i dels projectes amb descripcions accessibles.
4. Oferir vies de contacte directes: enllaç telefònic, correu electrònic,
   adreça, horari, Google Maps i xarxes socials.
5. Permetre redactar una consulta amb nom, correu i missatge. En enviar el
   formulari, s'ha d'obrir l'aplicació de correu configurada amb les dades
   preparades; el lloc no desa ni envia aquestes dades a un servidor.
6. Permetre copiar el telèfon i l'adreça electrònica al porta-retalls.
7. Enllaçar a l'avís legal i a la política de privacitat i cookies.

## Desenvolupament

Cal Node.js `20.19+` o `22.12+` i npm.

```bash
npm install
npm run dev
```

## Comprovacions i compilació

```bash
npm run check
```

La compilació de producció es desa a `dist/`. El desplegament a GitHub Pages
s'executa automàticament en publicar canvis a la branca `main`.
