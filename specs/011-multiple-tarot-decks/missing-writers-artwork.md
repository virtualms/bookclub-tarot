# Illustrazioni Mancanti — Mazzo "Scrittori famosi" (Nano Banana 3)

Le prime **11 / 24** immagini del mazzo **Scrittori famosi** (`card-back.webp` + `00-cervantes.webp` … `09-woolf.webp`) sono già presenti in `public/cards/writers/`.  
Le **13** carte seguenti (`X`–`XXII`, incluso **J.R.R. Tolkien**) possono essere generate con **Nano Banana 3** usando i prompt qui sotto e salvate nei percorsi esatti indicati (nessuna modifica al codice necessaria).

## Specifiche tecniche comuni

- **Cartella di destinazione**: `public/cards/writers/`
- **Formato finale**: `WebP`, dimensioni `600×960` px (rapporto `5:8`, full-bleed senza bordi bianchi, senza testo e senza numeri romani)
- **Stile di riferimento**: *Midnight Celestial & Art Nouveau* (puoi allegare come riferimento stilistico la corrispondente carta del mazzo Classico in `public/cards/classic/` o una delle carte già generate in `public/cards/writers/00-cervantes.webp`)
- **Comando rapido di conversione (da JPG/PNG a `600×960` WebP)**:
  ```bash
  python3 -c "from PIL import Image, ImageOps; im = Image.open('INPUT.jpg').convert('RGB'); ImageOps.fit(im, (600, 960), method=Image.Resampling.LANCZOS).save('public/cards/writers/FILENAME.webp', 'WEBP', quality=88, method=6)"
  ```

---

## Riepilogo rapido

| # | Arcano | Scrittore | ID Carta | File di destinazione | Riferimento Classico |
| --- | --- | --- | --- | --- | --- |
| 10 | `X` | Gabriel García Márquez | `writers-10-marquez` | `public/cards/writers/10-marquez.webp` | `public/cards/classic/10-wheel-of-fortune.webp` |
| 11 | `XI` | Fëdor Dostoevskij | `writers-11-dostoevsky` | `public/cards/writers/11-dostoevsky.webp` | `public/cards/classic/11-justice.webp` |
| 12 | `XII` | Franz Kafka | `writers-12-kafka` | `public/cards/writers/12-kafka.webp` | `public/cards/classic/12-hanged-man.webp` |
| 13 | `XIII` | Mary Shelley | `writers-13-shelley` | `public/cards/writers/13-shelley.webp` | `public/cards/classic/13-death.webp` |
| 14 | `XIV` | Italo Calvino | `writers-14-calvino` | `public/cards/writers/14-calvino.webp` | `public/cards/classic/14-temperance.webp` |
| 15 | `XV` | Oscar Wilde | `writers-15-wilde` | `public/cards/writers/15-wilde.webp` | `public/cards/classic/15-devil.webp` |
| 16 | `XVI` | Edgar Allan Poe | `writers-16-poe` | `public/cards/writers/16-poe.webp` | `public/cards/classic/16-tower.webp` |
| 17 | `XVII` | Giacomo Leopardi | `writers-17-leopardi` | `public/cards/writers/17-leopardi.webp` | `public/cards/classic/17-star.webp` |
| 18 | `XVIII` | Agatha Christie | `writers-18-christie` | `public/cards/writers/18-christie.webp` | `public/cards/classic/18-moon.webp` |
| 19 | `XIX` | Lev Tolstoj | `writers-19-tolstoy` | `public/cards/writers/19-tolstoy.webp` | `public/cards/classic/19-sun.webp` |
| 20 | `XX` | George Orwell | `writers-20-orwell` | `public/cards/writers/20-orwell.webp` | `public/cards/classic/20-judgement.webp` |
| 21 | `XXI` | Marcel Proust | `writers-21-proust` | `public/cards/writers/21-proust.webp` | `public/cards/classic/21-world.webp` |
| 22 | `XXII` | J.R.R. Tolkien | `writers-22-tolkien` | `public/cards/writers/22-tolkien.webp` | `public/cards/writers/00-cervantes.webp` |

---

## Schede e Prompt pronti per Nano Banana 3

### 10 · X — Gabriel García Márquez
- **ID**: `writers-10-marquez`
- **Nome file**: `10-marquez.webp` (`public/cards/writers/10-marquez.webp`)
- **Tema colore**: `amber`
- **Descrizione visiva**: Ritratto caldo Art Nouveau di Gabriel García Márquez avvolto da una scia di farfalle gialle dorate, foglie tropicali e una ruota astrale ambrata su sfondo blu notte.
- **Prompt Nano Banana 3**:
  ```text
  Vertical 5:8 portrait tarot illustration in Midnight Celestial & Art Nouveau style, painterly gold-line filigree, nocturnal celestial atmosphere. Warm Art Nouveau portrait of Gabriel García Márquez (Colombian writer with silver mustache and warm expression) encircled by a glowing spiral of golden-yellow butterflies, lush tropical botanical fronds, and an ornate amber celestial wheel against a starry midnight-blue sky. Warm amber, gold, and deep midnight indigo palette. No text, no letters, no Roman numerals, no outer white borders, edge-to-edge full-bleed artwork.
  ```

---

### 11 · XI — Fëdor Dostoevskij
- **ID**: `writers-11-dostoevsky`
- **Nome file**: `11-dostoevsky.webp` (`public/cards/writers/11-dostoevsky.webp`)
- **Tema colore**: `crimson`
- **Descrizione visiva**: Ritratto intenso Art Nouveau di Fëdor Dostoevskij con sguardo penetrante davanti a una bilancia dorata sospesa su guglie innevate di San Pietroburgo sotto un cielo cremisi e indaco.
- **Prompt Nano Banana 3**:
  ```text
  Vertical 5:8 portrait tarot illustration in Midnight Celestial & Art Nouveau style, painterly gold-line filigree, nocturnal celestial atmosphere. Intense Art Nouveau portrait of Fyodor Dostoevsky (19th-century Russian novelist with furrowed brow and dark beard in a heavy winter coat) framed by luminous golden scales of conscience hovering over snow-dusted Saint Petersburg spires beneath a crimson and midnight-indigo starry sky. Deep crimson, midnight indigo, and burnished antique gold palette. No text, no letters, no Roman numerals, no outer white borders, edge-to-edge full-bleed artwork.
  ```

---

### 12 · XII — Franz Kafka
- **ID**: `writers-12-kafka`
- **Nome file**: `12-kafka.webp` (`public/cards/writers/12-kafka.webp`)
- **Tema colore**: `amethyst`
- **Descrizione visiva**: Ritratto enigmatico Art Nouveau di Franz Kafka incorniciato da corridoi capovolti, porte socchiuse e un elegante scarabeo celeste dorato sospeso in un'aura ametista.
- **Prompt Nano Banana 3**:
  ```text
  Vertical 5:8 portrait tarot illustration in Midnight Celestial & Art Nouveau style, painterly gold-line filigree, nocturnal celestial atmosphere. Enigmatic Art Nouveau portrait of Franz Kafka (lean early-20th-century Czech writer with dark swept hair and intense dark eyes in a dark wool suit) surrounded by surreal inverted golden-lit corridors, half-open doors, and an ornate celestial golden beetle floating in an amethyst halo. Deep amethyst, midnight indigo, and burnished gold palette. No text, no letters, no Roman numerals, no outer white borders, edge-to-edge full-bleed artwork.
  ```

---

### 13 · XIII — Mary Shelley
- **ID**: `writers-13-shelley`
- **Nome file**: `13-shelley.webp` (`public/cards/writers/13-shelley.webp`)
- **Tema colore**: `emerald`
- **Descrizione visiva**: Ritratto gotico Art Nouveau di Mary Shelley avvolta in seta verde smeraldo tra saette dorate, ghiacci alpini illuminati dalla luna e scintille celesti di creazione.
- **Prompt Nano Banana 3**:
  ```text
  Vertical 5:8 portrait tarot illustration in Midnight Celestial & Art Nouveau style, painterly gold-line filigree, nocturnal celestial atmosphere. Gothic Art Nouveau portrait of Mary Shelley draped in emerald velvet silk amid glowing golden lightning arcs, moonlit alpine ice peaks, and celestial sparks of creation swirling around an antique notebook in a starry midnight sky. Rich emerald green, midnight blue, and burnished gold palette. No text, no letters, no Roman numerals, no outer white borders, edge-to-edge full-bleed artwork.
  ```

---

### 14 · XIV — Italo Calvino
- **ID**: `writers-14-calvino`
- **Nome file**: `14-calvino.webp` (`public/cards/writers/14-calvino.webp`)
- **Tema colore**: `celestial`
- **Descrizione visiva**: Ritratto lieve Art Nouveau di Italo Calvino sospeso tra città invisibili filigranate d'oro, rami d'albero stellati e una costellazione geometrica nel blu celeste.
- **Prompt Nano Banana 3**:
  ```text
  Vertical 5:8 portrait tarot illustration in Midnight Celestial & Art Nouveau style, painterly gold-line filigree, nocturnal celestial atmosphere. Airy Art Nouveau portrait of Italo Calvino (Italian writer in a dark jacket with expressive dark eyebrows and thoughtful gaze) surrounded by delicate golden filigree floating invisible cities, starry treetop branches, and luminous geometric constellations in a deep celestial blue sky. Celestial indigo, silver-blue, and burnished antique gold palette. No text, no letters, no Roman numerals, no outer white borders, edge-to-edge full-bleed artwork.
  ```

---

### 15 · XV — Oscar Wilde
- **ID**: `writers-15-wilde`
- **Nome file**: `15-wilde.webp` (`public/cards/writers/15-wilde.webp`)
- **Tema colore**: `amethyst`
- **Descrizione visiva**: Ritratto decadente Art Nouveau di Oscar Wilde con garofano verde smeraldo all'occhiello, cornice d'oro barocca spezzata e piume di pavone scintillanti su velluto ametista.
- **Prompt Nano Banana 3**:
  ```text
  Vertical 5:8 portrait tarot illustration in Midnight Celestial & Art Nouveau style, painterly gold-line filigree, nocturnal celestial atmosphere. Decadent Art Nouveau portrait of Oscar Wilde in a velvet Victorian coat wearing a glowing emerald carnation on his lapel, framed by an ornate gilded baroque portrait mirror with a delicate golden crack and iridescent peacock feathers against amethyst velvet and starry skies. Deep amethyst, emerald accents, and burnished gold palette. No text, no letters, no Roman numerals, no outer white borders, edge-to-edge full-bleed artwork.
  ```

---

### 16 · XVI — Edgar Allan Poe
- **ID**: `writers-16-poe`
- **Nome file**: `16-poe.webp` (`public/cards/writers/16-poe.webp`)
- **Tema colore**: `crimson`
- **Descrizione visiva**: Ritratto notturno Art Nouveau di Edgar Allan Poe accompagnato da un corvo d'ossidiana appollaiato su una torre crepata d'oro sotto una luna cremisi e nuvole tempestose.
- **Prompt Nano Banana 3**:
  ```text
  Vertical 5:8 portrait tarot illustration in Midnight Celestial & Art Nouveau style, painterly gold-line filigree, nocturnal celestial atmosphere. Nocturnal Gothic Art Nouveau portrait of Edgar Allan Poe in a dark Victorian cravat accompanied by a sleek obsidian raven perched beside a cracked gilded stone tower beneath a glowing crimson moon, lightning threads, and swirling storm clouds. Deep crimson, obsidian midnight blue, and burnished antique gold palette. No text, no letters, no Roman numerals, no outer white borders, edge-to-edge full-bleed artwork.
  ```

---

### 17 · XVII — Giacomo Leopardi
- **ID**: `writers-17-leopardi`
- **Nome file**: `17-leopardi.webp` (`public/cards/writers/17-leopardi.webp`)
- **Tema colore**: `celestial`
- **Descrizione visiva**: Ritratto contemplativo Art Nouveau di Giacomo Leopardi affacciato oltre una siepe fiorita verso un cielo infinito di costellazioni dorate e una luna argentea limpidissima.
- **Prompt Nano Banana 3**:
  ```text
  Vertical 5:8 portrait tarot illustration in Midnight Celestial & Art Nouveau style, painterly gold-line filigree, nocturnal celestial atmosphere. Contemplative Art Nouveau portrait of Giacomo Leopardi (young 19th-century Italian romantic poet in a dark coat and white cravat) gazing peacefully past a delicate flowering hillside hedge into an infinite canopy of shimmering golden constellations and a luminous silver full moon over rolling night hills. Celestial midnight blue, silver, and burnished gold palette. No text, no letters, no Roman numerals, no outer white borders, edge-to-edge full-bleed artwork.
  ```

---

### 18 · XVIII — Agatha Christie
- **ID**: `writers-18-christie`
- **Nome file**: `18-christie.webp` (`public/cards/writers/18-christie.webp`)
- **Tema colore**: `sapphire`
- **Descrizione visiva**: Ritratto Art Nouveau di Agatha Christie in elegante abito anni Venti blu notte con lente d'ingrandimento dorata, vapore di un treno notturno e falce di luna misteriosa.
- **Prompt Nano Banana 3**:
  ```text
  Vertical 5:8 portrait tarot illustration in Midnight Celestial & Art Nouveau style, painterly gold-line filigree, nocturnal celestial atmosphere. Elegant Art Nouveau portrait of Agatha Christie in a 1920s midnight-sapphire evening coat holding a gilded brass magnifying glass, framed by swirling silver steam of a vintage night train crossing an arched stone viaduct beneath a glowing golden crescent moon and starry sky. Deep sapphire blue, silver mist, and burnished antique gold palette. No text, no letters, no Roman numerals, no outer white borders, edge-to-edge full-bleed artwork.
  ```

---

### 19 · XIX — Lev Tolstoj
- **ID**: `writers-19-tolstoy`
- **Nome file**: `19-tolstoy.webp` (`public/cards/writers/19-tolstoy.webp`)
- **Tema colore**: `amber`
- **Descrizione visiva**: Ritratto solare Art Nouveau di Lev Tolstoj circondato da spighe dorate, un sole raggiante Art Nouveau e vasti cieli aperti color ambra e blu profondo.
- **Prompt Nano Banana 3**:
  ```text
  Vertical 5:8 portrait tarot illustration in Midnight Celestial & Art Nouveau style, painterly gold-line filigree, nocturnal celestial atmosphere. Radiant Art Nouveau portrait of Leo Tolstoy (venerable Russian novelist with long flowing silver beard and simple belted linen tunic) framed by golden wheat sheaves, an ornate gilded Art Nouveau sunburst halo, and sweeping warm amber twilight clouds blending into a deep starry indigo sky. Warm amber, burnished gold, and midnight indigo palette. No text, no letters, no Roman numerals, no outer white borders, edge-to-edge full-bleed artwork.
  ```

---

### 20 · XX — George Orwell
- **ID**: `writers-20-orwell`
- **Nome file**: `20-orwell.webp` (`public/cards/writers/20-orwell.webp`)
- **Tema colore**: `crimson`
- **Descrizione visiva**: Ritratto grafico Art Nouveau di George Orwell davanti a un occhio geometrico dorato, una macchina da scrivere antica e fasci di luce cremisi che squarciano la nebbia notturna.
- **Prompt Nano Banana 3**:
  ```text
  Vertical 5:8 portrait tarot illustration in Midnight Celestial & Art Nouveau style, painterly gold-line filigree, nocturnal celestial atmosphere. Striking Art Nouveau portrait of George Orwell (tall 1940s British writer with slim mustache in a tweed coat) framed by an ornate gilded geometric celestial eye, a vintage brass-accented typewriter, and dramatic crimson-gold searchlight beams cutting through a misty starry night sky over London silhouettes. Deep crimson, midnight indigo, and burnished gold palette. No text, no letters, no Roman numerals, no outer white borders, edge-to-edge full-bleed artwork.
  ```

---

### 21 · XXI — Marcel Proust
- **ID**: `writers-21-proust`
- **Nome file**: `21-proust.webp` (`public/cards/writers/21-proust.webp`)
- **Tema colore**: `celestial`
- **Descrizione visiva**: Ritratto raffinato Art Nouveau di Marcel Proust con orchidea dorata, una tazza fumante di tè celeste da cui sbocciano costellazioni di ricordi e un cerchio di stelle compiuto.
- **Prompt Nano Banana 3**:
  ```text
  Vertical 5:8 portrait tarot illustration in Midnight Celestial & Art Nouveau style, painterly gold-line filigree, nocturnal celestial atmosphere. Refined Belle Époque Art Nouveau portrait of Marcel Proust (dark-eyed French novelist with mustache in a dark tailcoat and white orchid lapel pin) beside a delicate porcelain teacup whose golden rising steam blossoms into swirling constellations, hawthorn blossoms, and a complete circular wreath of stars against midnight blue. Celestial blue, soft ivory, and burnished antique gold palette. No text, no letters, no Roman numerals, no outer white borders, edge-to-edge full-bleed artwork.
  ```

---

### 22 · XXII — J.R.R. Tolkien
- **ID**: `writers-22-tolkien`
- **Nome file**: `22-tolkien.webp` (`public/cards/writers/22-tolkien.webp`)
- **Tema colore**: `emerald`
- **Descrizione visiva**: Ritratto Art Nouveau di J.R.R. Tolkien in giacca di tweed con pipa scolpita da cui si leva un filo di fumo dorato che disegna montagne lontane, un antico albero bianco stellato e un anello di luce dorata su sfondo verde smeraldo e blu notte.
- **Prompt Nano Banana 3**:
  ```text
  Vertical 5:8 portrait tarot illustration in Midnight Celestial & Art Nouveau style, painterly gold-line filigree, nocturnal celestial atmosphere. Evocative Art Nouveau portrait of J.R.R. Tolkien (distinguished 20th-century British Oxford professor with gentle wise eyes in a dark tweed jacket) holding a carved wooden pipe whose luminous golden smoke curls upward into distant misty mountain peaks, a glowing white starlit tree, a radiant thin ring of golden light, and delicate antique fantasy map compass roses beneath swirling constellations. Rich emerald green, warm amber gold, and deep midnight indigo palette. No text, no letters, no runes with readable words, no Roman numerals, no outer white borders, edge-to-edge full-bleed artwork.
  ```
