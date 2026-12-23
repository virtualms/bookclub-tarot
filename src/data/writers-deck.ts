import type { TarotCard } from '../domain/types';

export const WRITERS_CARD_BACK_IMAGE_PATH = './cards/writers/card-back.webp';

export const WRITERS_DECK: readonly TarotCard[] = [
  {
    id: 'writers-00-cervantes',
    deckId: 'writers',
    arcanaNumber: 0,
    numeral: '0',
    imagePath: './cards/writers/00-cervantes.webp',
    accentTheme: 'celestial',
    title: {
      it: 'Miguel de Cervantes',
      en: 'Miguel de Cervantes',
    },
    visualDescription: {
      it: 'Ritratto in stile Midnight Celestial & Art Nouveau di Miguel de Cervantes con gorgiera rinascimentale e piuma d’oca dorata davanti a mulini a vento stagliati contro un cielo stellato blu notte.',
      en: 'Midnight Celestial & Art Nouveau portrait of Miguel de Cervantes in a Renaissance ruff holding a gilded quill before silhouetted windmills beneath a starry indigo sky.',
    },
    keywords: {
      it: ['Illusione', 'Avventura', 'Ironia', 'Sogno'],
      en: ['Illusion', 'Adventure', 'Irony', 'Dreaming'],
    },
    literaryDescription: {
      it: 'Cervantes inventa il romanzo moderno prendendo un lettore che ha letto troppo e mandandolo a sbattere contro la realtà. È la carta di chi scambia un mulino per un gigante e, proprio sbagliando, rende il mondo più vivo. Nei libri è l’istante in cui il comico e il malinconico convivono nella stessa frase, e non sai se ridere del personaggio o fare il tifo per lui.',
      en: 'Cervantes invents the modern novel by sending someone who has read too many books straight into collision with reality. This is the card of mistaking a windmill for a giant and making the world feel larger by being gloriously wrong. In a book, it is the moment comedy and tenderness share a single sentence, leaving you unsure whether to laugh at a character or cheer them on.',
    },
    discussionHints: {
      it: [
        'Chi in questo libro insegue un’idea più grande della realtà, e fino a che punto riesce a trascinare gli altri?',
        'Quale scena ti ha fatto sorridere e subito dopo stringere il cuore?',
        'Chi fa la parte di Sancho Panza, tenendo i piedi per terra mentre gli altri sognano?',
        'In che modo i libri o le storie citate nel romanzo influenzano le scelte dei protagonisti?',
      ],
      en: [
        'Who in this book chases an ideal larger than reality, and how far do others follow them?',
        'Which scene made you smile first and ache right afterward?',
        'Who plays the Sancho Panza role, staying grounded while someone else dreams aloud?',
        'How do stories, myths, or illusions inside the book shape the characters’ decisions?',
      ],
    },
  },
  {
    id: 'writers-01-borges',
    deckId: 'writers',
    arcanaNumber: 1,
    numeral: 'I',
    imagePath: './cards/writers/01-borges.webp',
    accentTheme: 'sapphire',
    title: {
      it: 'Jorge Luis Borges',
      en: 'Jorge Luis Borges',
    },
    visualDescription: {
      it: 'Ritratto celeste Art Nouveau di Jorge Luis Borges circondato da specchi dorati, scale esagonali di una biblioteca infinita e geometrie di labirinti blu zaffiro.',
      en: 'Celestial Art Nouveau portrait of Jorge Luis Borges framed by gilded mirrors, hexagonal shelves of an infinite library, and sapphire labyrinth geometry.',
    },
    keywords: {
      it: ['Labirinto', 'Specchi', 'Biblioteca', 'Finzione'],
      en: ['Labyrinth', 'Mirrors', 'Library', 'Artifice'],
    },
    literaryDescription: {
      it: 'Con Borges ogni storia ne nasconde un’altra, e ogni libro sembra la nota a piè di pagina di un volume perduto. È la carta dell’architettura narrativa: giochi di specchi, narratori ingegnosi, doppi e bivii temporali. Quando esce sul tavolo, ci invita a guardare come è costruito il testo, non solo cosa succede.',
      en: 'With Borges every story hides another inside it, and every book feels like a footnote to a lost volume. This is the card of narrative architecture: hall-of-mirrors symmetry, clever framing, doubles, and forking paths. When it lands on the table, it asks us to look at how the book is engineered—not just what happens.',
    },
    discussionHints: {
      it: [
        'Quale dettaglio della struttura del libro funziona come un labirinto o un gioco di specchi?',
        'Ci sono due personaggi, scene o linee temporali che si riflettono a vicenda?',
        'Quanto ci si può fidare della voce che racconta questa storia?',
        'Quale libro o racconto sembra dialogare a distanza con quello che abbiamo letto?',
      ],
      en: [
        'Which structural choice in this book works like a labyrinth or a hall of mirrors?',
        'Are there two characters, scenes, or timelines that mirror one another?',
        'How much can we trust the voice telling this story?',
        'What other book feels like it is secretly in conversation with the one we read?',
      ],
    },
  },
  {
    id: 'writers-02-dickinson',
    deckId: 'writers',
    arcanaNumber: 2,
    numeral: 'II',
    imagePath: './cards/writers/02-dickinson.webp',
    accentTheme: 'amethyst',
    title: {
      it: 'Emily Dickinson',
      en: 'Emily Dickinson',
    },
    visualDescription: {
      it: 'Ritratto poetico Art Nouveau di Emily Dickinson in abito bianco luminoso accanto a una finestra aperta sulla notte ametista, circondata da falene dorate, fiori pressati e fogli manoscritti.',
      en: 'Poetic Art Nouveau portrait of Emily Dickinson in luminous white beside a window opening onto an amethyst night, surrounded by golden moths, pressed flowers, and handwritten sheets.',
    },
    keywords: {
      it: ['Intimità', 'Silenzio', 'Stanza', 'Rivelazione'],
      en: ['Intimacy', 'Silence', 'Stillness', 'Revelation'],
    },
    literaryDescription: {
      it: 'Emily Dickinson ha attraversato l’universo intero senza quasi uscire dalla propria stanza. La sua carta parla di tutto ciò che accade in spazi piccoli: pensieri trattenuti, pause, frasi brevi che aprono voragini. Nei romanzi ci indica i momenti silenziosi in cui un personaggio cambia per sempre senza fare rumore.',
      en: 'Emily Dickinson traveled the entire universe while scarcely leaving her room. Her card speaks to everything that happens inside quiet spaces: withheld thoughts, pauses, brief lines that open sudden depths. In a novel, it points to the hushed moments when a character changes forever without making a sound.',
    },
    discussionHints: {
      it: [
        'Qual è la scena più silenziosa del libro, e perché pesa più di quelle rumorose?',
        'Che cosa resta non detto tra due personaggi anche quando parlano a lungo?',
        'C’è una frase breve o un’immagine minuta che ti è rimasta impressa più dell’intera trama?',
        'Chi nel libro trova libertà proprio nell’isolamento o nella discrezione?',
      ],
      en: [
        'What is the quietest scene in the book, and why does it carry more weight than louder ones?',
        'What stays unspoken between two characters even during their longest conversations?',
        'Is there a single small sentence or image that lingered longer than the whole plot?',
        'Who in this book discovers freedom inside solitude or privacy?',
      ],
    },
  },
  {
    id: 'writers-03-austen',
    deckId: 'writers',
    arcanaNumber: 3,
    numeral: 'III',
    imagePath: './cards/writers/03-austen.webp',
    accentTheme: 'emerald',
    title: {
      it: 'Jane Austen',
      en: 'Jane Austen',
    },
    visualDescription: {
      it: 'Ritratto Art Nouveau di Jane Austen in abito impero verde smeraldo con lettere sigillate in ceralacca dorata e rami di rose rampicanti sotto una luna sottile.',
      en: 'Art Nouveau portrait of Jane Austen in an emerald Regency gown with wax-sealed letters and climbing botanical roses beneath a slender golden moon.',
    },
    keywords: {
      it: ['Satira', 'Salotto', 'Sguardo', 'Autonomia'],
      en: ['Wit', 'Society', 'Observation', 'Autonomy'],
    },
    literaryDescription: {
      it: 'Jane Austen osserva una stanza piena di gente educata e vede subito chi mente, chi recita e chi ha paura di restare senza scelta. Questa carta illumina le regole sociali, l’ironia sottile e il prezzo dell’indipendenza. Funziona in qualsiasi libro: basta chiedersi chi comanda davvero nella conversazione.',
      en: 'Jane Austen looks across a polite drawing room and immediately spots who is pretending, who is bargaining, and who fears losing their choices. This card illuminates social codes, razor-sharp irony, and the cost of independence. It unlocks any book the moment you ask who truly holds power in a conversation.',
    },
    discussionHints: {
      it: [
        'Quali regole sociali non scritte governano i personaggi di questo libro?',
        'Qual è il dialogo più affilato o ironico, dove sotto la cortesia si nasconde tutt’altro?',
        'Chi lotta per difendere la propria autonomia contro le aspettative della famiglia o dell’ambiente?',
        'Quale prima impressione su un personaggio si è rivelata completamente sbagliata?',
      ],
      en: [
        'Which unwritten social rules govern the characters in this book?',
        'What is the sharpest or most ironic exchange where politeness hides something else?',
        'Who fights to protect their autonomy against family or social expectations?',
        'Which first impression of a character turned out to be completely wrong?',
      ],
    },
  },
  {
    id: 'writers-04-dante',
    deckId: 'writers',
    arcanaNumber: 4,
    numeral: 'IV',
    imagePath: './cards/writers/04-dante.webp',
    accentTheme: 'crimson',
    title: {
      it: 'Dante Alighieri',
      en: 'Dante Alighieri',
    },
    visualDescription: {
      it: 'Ritratto maestoso Art Nouveau di Dante Alighieri con corona d’alloro dorata e mantello cremisi, sullo sfondo di cerchi astrali concentrici e una selva oscura stellata.',
      en: 'Majestic Art Nouveau portrait of Dante Alighieri in a crimson cloak and golden laurel wreath set against concentric celestial spheres and a starry dark wood.',
    },
    keywords: {
      it: ['Esilio', 'Discesa', 'Guida', 'Stelle'],
      en: ['Exile', 'Descent', 'Guide', 'Stars'],
    },
    literaryDescription: {
      it: 'Dante si smarrisce a metà del cammino e, per uscirne, deve scendere fino in fondo prima di rivedere le stelle. È la carta del pellegrinaggio morale, dell’esilio e delle guide che ci accompagnano solo fino a una certa soglia. In un book club apre subito il discorso su colpa, salvezza e trasformazione.',
      en: 'Dante loses his way mid-journey and can only reach the stars by descending all the way through the dark first. This is the card of moral pilgrimage, exile, and guides who can accompany us only up to a threshold. In a book club, it immediately opens conversation about reckoning, loyalty, and transformation.',
    },
    discussionHints: {
      it: [
        'Qual è la “selva oscura” da cui parte il protagonista, e qual è il momento più basso della discesa?',
        'Chi svolge il ruolo di Virgilio, cioè di guida temporanea, e quando deve farsi da parte?',
        'C’è un personaggio che vive una forma di esilio, fisico o interiore?',
        'Alla fine del libro, i protagonisti riescono davvero a “rivedere le stelle”?',
      ],
      en: [
        'What is the protagonist’s “dark wood,” and what marks the lowest point of their descent?',
        'Who serves as a temporary guide like Virgil, and when do they have to step back?',
        'Which character experiences exile—physical, social, or emotional?',
        'By the end of the book, do the characters truly emerge to see the stars again?',
      ],
    },
  },
  {
    id: 'writers-05-eco',
    deckId: 'writers',
    arcanaNumber: 5,
    numeral: 'V',
    imagePath: './cards/writers/05-eco.webp',
    accentTheme: 'amber',
    title: {
      it: 'Umberto Eco',
      en: 'Umberto Eco',
    },
    visualDescription: {
      it: 'Ritratto Art Nouveau di Umberto Eco circondato da codici miniati, archi d’abbazia color ambra, chiavi antiche e simboli semiotici dorati sospesi nella penombra.',
      en: 'Art Nouveau portrait of Umberto Eco surrounded by illuminated manuscripts, amber abbey arches, antique keys, and gilded semiotic emblems floating in warm candlelight.',
    },
    keywords: {
      it: ['Indizi', 'Sapere', 'Archivio', 'Enigma'],
      en: ['Clues', 'Erudition', 'Archive', 'Cipher'],
    },
    literaryDescription: {
      it: 'Per Umberto Eco il mondo è pieno di segni che chiedono di essere interpretati, e una biblioteca può essere insieme tesoro e trappola. Questa carta celebra il piacere dell’indagine, della citazione e del dubbio intelligente: ci ricorda che il libro perfetto si legge su più livelli, come un giallo e come un saggio.',
      en: 'For Umberto Eco the world is woven from signs waiting to be decoded, and a library can be both sanctuary and trap. This card celebrates investigation, playful erudition, and sharp skepticism—reminding us that great books reward reading on multiple layers at once.',
    },
    discussionHints: {
      it: [
        'Quali indizi o simboli ricorrenti hai notato solo rileggendo o ripensando al finale?',
        'In questa storia la conoscenza salva i personaggi o li mette nei guai?',
        'C’è un segreto custodito da un’istituzione, una famiglia o un archivio?',
        'Il libro lascia al lettore il piacere di interpretare, o spiega tutto troppo chiaramente?',
      ],
      en: [
        'Which recurring clues or symbols only clicked for you in hindsight?',
        'In this story, does knowledge protect the characters or put them in danger?',
        'Is there a secret guarded by an institution, a family, or a hidden record?',
        'Does the book trust the reader to interpret, or does it explain too much?',
      ],
    },
  },
  {
    id: 'writers-06-shakespeare',
    deckId: 'writers',
    arcanaNumber: 6,
    numeral: 'VI',
    imagePath: './cards/writers/06-shakespeare.webp',
    accentTheme: 'crimson',
    title: {
      it: 'William Shakespeare',
      en: 'William Shakespeare',
    },
    visualDescription: {
      it: 'Ritratto teatrale Art Nouveau di William Shakespeare incorniciato da sipari cremisi, due maschere d’oro celesti, un teschio fiorito e una costellazione a forma di corona.',
      en: 'Theatrical Art Nouveau portrait of William Shakespeare framed by crimson curtains, twin golden celestial masks, blossoms, and a crown-shaped constellation.',
    },
    keywords: {
      it: ['Passione', 'Maschera', 'Tradimento', 'Palcoscenico'],
      en: ['Passion', 'Mask', 'Betrayal', 'Stagecraft'],
    },
    literaryDescription: {
      it: 'Shakespeare mette gli esseri umani sotto una luce spietata e magnifica: ambizione, gelosia, amore cieco, travestimenti. La sua carta porta sul tavolo la tensione teatrale del libro—i monologhi interiori, le alleanze fragili e le scelte irreversibili che trasformano un errore in destino.',
      en: 'Shakespeare places human beings under a blazing, unforgiving spotlight: ambition, jealousy, fierce devotion, disguise. His card brings a book’s theatrical pulse to the table—the soliloquies, fragile alliances, and irreversible choices that turn a single misstep into destiny.',
    },
    discussionHints: {
      it: [
        'Se questo libro fosse messo in scena a teatro, quale scena sarebbe il suo atto centrale?',
        'Chi indossa una maschera per tutta la storia, e davanti a chi finisce per toglierla?',
        'Quale passione (amore, orgoglio, vendetta, paura) trascina la trama verso il conflitto?',
        'C’è un personaggio secondario che ruba la scena ai protagonisti?',
      ],
      en: [
        'If this book were staged as a play, which scene would be its centerpiece act?',
        'Who wears a mask throughout the story, and in front of whom does it finally slip?',
        'Which driving passion—love, pride, jealousy, or fear—pushes the plot toward crisis?',
        'Is there a supporting character who quietly steals the show from the leads?',
      ],
    },
  },
  {
    id: 'writers-07-homer',
    deckId: 'writers',
    arcanaNumber: 7,
    numeral: 'VII',
    imagePath: './cards/writers/07-homer.webp',
    accentTheme: 'amber',
    title: {
      it: 'Omero',
      en: 'Homer',
    },
    visualDescription: {
      it: 'Ritratto epico Art Nouveau di Omero con barba fluente e lira dorata sopra un mare notturno color zaffiro solcato da una nave antica sotto la stella polare.',
      en: 'Epic Art Nouveau portrait of Homer with flowing silver beard and golden lyre above a midnight sapphire sea crossed by an ancient vessel beneath the North Star.',
    },
    keywords: {
      it: ['Odissea', 'Ritorno', 'Astuzia', 'Mito'],
      en: ['Odyssey', 'Homecoming', 'Cunning', 'Myth'],
    },
    literaryDescription: {
      it: 'Da Omero nascono i due grandi motori di quasi ogni racconto: partire per affrontare una tempesta o cercare di tornare a casa. È la carta del viaggio, dell’astuzia di Ulisse e della memoria condivisa ad alta voce. Chiede al gruppo che cosa resta davvero intatto di chi torna dopo una lunga prova.',
      en: 'From Homer come the twin engines of almost every story: setting out into the storm, or struggling to find the way home. This is the card of the long voyage, Odysseus’s cunning, and stories passed aloud from voice to voice. It asks what remains intact of anyone who finally makes it back.',
    },
    discussionHints: {
      it: [
        'Qual è la vera “Itaca” di questo libro: un luogo, una persona o una versione passata di sé?',
        'Quale ostacolo viene superato con l’astuzia anziché con la forza?',
        'Quanto cambia chi parte rispetto a chi aspetta a casa?',
        'Quali elementi del libro hanno il respiro del mito o della leggenda orale?',
      ],
      en: [
        'What is the true “Ithaca” of this book—a place, a person, or an earlier self?',
        'Which obstacle is overcome through cunning rather than force?',
        'How differently does the journey change the traveler versus the one waiting at home?',
        'Which moments in the novel feel mythic or larger than life?',
      ],
    },
  },
  {
    id: 'writers-08-morrison',
    deckId: 'writers',
    arcanaNumber: 8,
    numeral: 'VIII',
    imagePath: './cards/writers/08-morrison.webp',
    accentTheme: 'crimson',
    title: {
      it: 'Toni Morrison',
      en: 'Toni Morrison',
    },
    visualDescription: {
      it: 'Ritratto luminoso Art Nouveau di Toni Morrison con chioma argentata intrecciata di stelle dorate, circondata da foglie di quercia cremisi, radici intrecciate e uccelli in volo nella notte.',
      en: 'Luminous Art Nouveau portrait of Toni Morrison with silver locks threaded with gold stars, framed by crimson oak leaves, intertwined roots, and songbirds rising into the night.',
    },
    keywords: {
      it: ['Memoria', 'Coraggio', 'Radici', 'Voce'],
      en: ['Memory', 'Courage', 'Ancestry', 'Voice'],
    },
    literaryDescription: {
      it: 'Toni Morrison scrive con la forza di chi dà voce ai fantasmi che la storia vorrebbe dimenticare. La sua carta riguarda la dignità, le ferite ereditate tra generazioni e il coraggio di nominare ciò che fa male. Quando compare, spinge la conversazione verso il cuore morale ed emotivo del romanzo.',
      en: 'Toni Morrison writes with the fierce grace of giving voice to the ghosts history tries to bury. Her card speaks to dignity, inherited wounds carried across generations, and the courage to name painful truths. When it appears, it guides the discussion straight to the novel’s moral and emotional core.',
    },
    discussionHints: {
      it: [
        'Quale passato o memoria familiare continua a farsi sentire nel presente della storia?',
        'Chi dimostra la forma più autentica di coraggio morale nel libro?',
        'Quali voci vengono messe a tacere nella vicenda, e come l’autore riesce a farle ascoltare?',
        'C’è un atto di cura o di sopravvivenza che ti ha particolarmente colpito?',
      ],
      en: [
        'What past or family memory continues to haunt the story’s present?',
        'Who shows the deepest moral courage in this book?',
        'Whose voices are sidelined within the story’s world, and how does the author let us hear them?',
        'Which act of care, resilience, or survival moved you most?',
      ],
    },
  },
  {
    id: 'writers-09-woolf',
    deckId: 'writers',
    arcanaNumber: 9,
    numeral: 'IX',
    imagePath: './cards/writers/09-woolf.webp',
    accentTheme: 'sapphire',
    title: {
      it: 'Virginia Woolf',
      en: 'Virginia Woolf',
    },
    visualDescription: {
      it: 'Ritratto evocativo Art Nouveau di Virginia Woolf di profilo davanti a un faro dorato che fende onde blu zaffiro, tra nuvole d’argento e rintocchi di luce nel cielo notturno.',
      en: 'Evocative Art Nouveau profile portrait of Virginia Woolf before a golden lighthouse beam sweeping across sapphire waves, silver clouds, and shimmering night ripples.',
    },
    keywords: {
      it: ['Flusso', 'Tempo', 'Coscienza', 'Faro'],
      en: ['Stream', 'Time', 'Consciousness', 'Lighthouse'],
    },
    literaryDescription: {
      it: 'Virginia Woolf sa che un solo pomeriggio può contenere un’intera vita, e che la vera avventura spesso scorre dentro la mente. La sua carta celebra la percezione soggettiva, il ritmo del tempo interiore e lo spazio necessario per pensare con la propria testa.',
      en: 'Virginia Woolf knows a single afternoon can hold an entire lifetime, and that the deepest drama often unfolds inside consciousness. Her card celebrates subjective perception, the ebb and flow of inner time, and the space required to think and create on one’s own terms.',
    },
    discussionHints: {
      it: [
        'Come gestisce il tempo questo libro: accelera gli anni e dilata i minuti, o procede lineare?',
        'Nella mente di quale personaggio è stato più affascinante—o più scomodo—entrare?',
        'Quale momento apparentemente ordinario racchiude il vero senso del romanzo?',
        'Chi nel libro ha bisogno di “una stanza tutta per sé”, e riesce a conquistarla?',
      ],
      en: [
        'How does this book handle time—stretching a single hour or leaping across years?',
        'Whose inner mind was the most fascinating—or uncomfortable—to inhabit?',
        'Which seemingly ordinary moment holds the emotional essence of the novel?',
        'Who in this book longs for “a room of one’s own,” and do they ever claim it?',
      ],
    },
  },
  {
    id: 'writers-10-marquez',
    deckId: 'writers',
    arcanaNumber: 10,
    numeral: 'X',
    imagePath: './cards/writers/10-marquez.webp',
    accentTheme: 'amber',
    title: {
      it: 'Gabriel García Márquez',
      en: 'Gabriel García Márquez',
    },
    visualDescription: {
      it: 'Ritratto caldo Art Nouveau di Gabriel García Márquez avvolto da una scia di farfalle gialle dorate, foglie tropicali e una ruota astrale ambrata su sfondo blu notte.',
      en: 'Warm Art Nouveau portrait of Gabriel García Márquez encircled by swirling golden yellow butterflies, tropical botanical leaves, and an amber celestial wheel against midnight blue.',
    },
    keywords: {
      it: ['Meraviglia', 'Cicli', 'Stirpe', 'Solitudine'],
      en: ['Wonder', 'Cycles', 'Lineage', 'Solitude'],
    },
    literaryDescription: {
      it: 'In Gabriel García Márquez il prodigio entra in cucina come se fosse la cosa più naturale del mondo, e le storie di famiglia girano in cerchio fino a ripetersi. È la carta del realismo magico, del destino ciclico e della memoria collettiva di un luogo indimenticabile.',
      en: 'In Gabriel García Márquez, marvels walk into the kitchen as naturally as rain, and family histories turn in great circles until patterns repeat. This is the card of magical realism, cyclical destiny, and places so vivid they feel like characters themselves.',
    },
    discussionHints: {
      it: [
        'Quale schema, errore o promessa sembra ripetersi ciclicamente nella storia?',
        'Quanto conta il luogo in cui è ambientato il libro: potrebbe accadere altrove?',
        'C’è un elemento surreale, esagerato o fiabesco che rende la realtà ancora più vera?',
        'In che modo la solitudine unisce o divide i membri della stessa famiglia o comunità?',
      ],
      en: [
        'What pattern, mistake, or promise seems to repeat in cycles across the story?',
        'How essential is the setting—could this story happen anywhere else?',
        'Is there a surreal, heightened, or mythic touch that makes reality feel even truer?',
        'How does solitude connect or separate members of the same family or community?',
      ],
    },
  },
  {
    id: 'writers-11-dostoevsky',
    deckId: 'writers',
    arcanaNumber: 11,
    numeral: 'XI',
    imagePath: './cards/writers/11-dostoevsky.webp',
    accentTheme: 'crimson',
    title: {
      it: 'Fëdor Dostoevskij',
      en: 'Fyodor Dostoevsky',
    },
    visualDescription: {
      it: 'Ritratto intenso Art Nouveau di Fëdor Dostoevskij con sguardo penetrante davanti a una bilancia dorata sospesa su guglie innevate di San Pietroburgo sotto un cielo cremisi e indaco.',
      en: 'Intense Art Nouveau portrait of Fyodor Dostoevsky with a piercing gaze before golden scales hovering above snow-dusted Saint Petersburg spires under a crimson-indigo sky.',
    },
    keywords: {
      it: ['Coscienza', 'Colpa', 'Dilemma', 'Redenzione'],
      en: ['Conscience', 'Guilt', 'Dilemma', 'Redemption'],
    },
    literaryDescription: {
      it: 'Dostoevskij chiude due personaggi in una stanza stretta finché non tirano fuori tutto ciò che credono sul bene, sul male e sulla libertà. È la carta del tribunale interiore: nessuna scappatoia facile, solo la febbre della coscienza messa alla prova.',
      en: 'Dostoevsky locks two characters in a cramped room until every conviction about good, evil, and freedom spills out into the open. This is the card of the inner courtroom—no easy excuses, only conscience under intense pressure.',
    },
    discussionHints: {
      it: [
        'Qual è il dilemma morale più duro del libro? Tu cosa avresti scelto al posto del protagonista?',
        'C’è un personaggio che giustifica una scelta sbagliata con una teoria brillante?',
        'Chi nel romanzo porta il peso della colpa, e chi invece non sente alcun rimorso?',
        'Quale confronto diretto tra due personaggi cambia per sempre gli equilibri della storia?',
      ],
      en: [
        'What is the hardest moral dilemma in the book? What would you have done in their place?',
        'Does any character justify a harmful choice with a clever theory?',
        'Who carries the weight of guilt in the story, and who feels none at all?',
        'Which face-to-face confrontation permanently shifts the balance of the novel?',
      ],
    },
  },
  {
    id: 'writers-12-kafka',
    deckId: 'writers',
    arcanaNumber: 12,
    numeral: 'XII',
    imagePath: './cards/writers/12-kafka.webp',
    accentTheme: 'amethyst',
    title: {
      it: 'Franz Kafka',
      en: 'Franz Kafka',
    },
    visualDescription: {
      it: 'Ritratto enigmatico Art Nouveau di Franz Kafka incorniciato da corridoi capovolti, porte socchiuse e un elegante scarabeo celeste dorato sospeso in un’aura ametista.',
      en: 'Enigmatic Art Nouveau portrait of Franz Kafka framed by inverted corridors, half-open doors, and a gilded celestial beetle suspended in an amethyst glow.',
    },
    keywords: {
      it: ['Assurdo', 'Metamorfosi', 'Ingranaggio', 'Sguardo'],
      en: ['Absurdity', 'Metamorphosis', 'Apparatus', 'Alienation'],
    },
    literaryDescription: {
      it: 'Con Kafka ti svegli una mattina e le regole del mondo sono cambiate senza che nessuno ti abbia avvisato. Questa carta rovescia la prospettiva: mette a nudo gli ingranaggi assurdi della burocrazia, della famiglia o della paura, trasformando l’estraneità in una lente lucidissima.',
      en: 'With Kafka you wake up one morning and the rules of the world have changed without anyone telling you. This card flips the perspective upside down—exposing absurd systems of bureaucracy, family pressure, or fear until alienation becomes a razor-sharp lens.',
    },
    discussionHints: {
      it: [
        'Quale situazione del libro ti è sembrata kafkiana, assurda o senza via d’uscita logica?',
        'Chi subisce una metamorfosi radicale—visibile o interiore—e come reagiscono gli altri?',
        'Contro quale sistema opaco o autorità invisibile si scontrano i personaggi?',
        'C’è un momento in cui capovolgere il punto di vista cambia completamente il giudizio sulla storia?',
      ],
      en: [
        'Which situation in the book felt Kafkaesque, absurd, or trapped in circular logic?',
        'Who undergoes a sudden transformation, and how do the people around them react?',
        'What opaque system or unseen authority are the characters struggling against?',
        'Does inverting the point of view completely change how we judge what happens?',
      ],
    },
  },
  {
    id: 'writers-13-shelley',
    deckId: 'writers',
    arcanaNumber: 13,
    numeral: 'XIII',
    imagePath: './cards/writers/13-shelley.webp',
    accentTheme: 'emerald',
    title: {
      it: 'Mary Shelley',
      en: 'Mary Shelley',
    },
    visualDescription: {
      it: 'Ritratto gotico Art Nouveau di Mary Shelley avvolta in seta verde smeraldo tra saette dorate, ghiacci alpini illuminati dalla luna e scintille celesti di creazione.',
      en: 'Gothic Art Nouveau portrait of Mary Shelley draped in emerald silk amid golden lightning arcs, moonlit alpine ice peaks, and celestial sparks of creation.',
    },
    keywords: {
      it: ['Creazione', 'Mostro', 'Responsabilità', 'Rinascita'],
      en: ['Creation', 'Monstrosity', 'Responsibility', 'Rebirth'],
    },
    literaryDescription: {
      it: 'A diciannove anni Mary Shelley pone una domanda che non ha mai smesso di inseguirci: chi è davvero il mostro—chi viene creato o chi lo abbandona? La sua carta parla di ambizione oltre il limite, metamorfosi e responsabilità verso ciò che mettiamo al mondo.',
      en: 'At nineteen, Mary Shelley asks a question that has never stopped chasing us: who is the real monster—the creation, or the creator who abandons it? Her card speaks to boundary-breaking ambition, transformation, and responsibility for what we bring into the world.',
    },
    discussionHints: {
      it: [
        'In questo libro, chi viene trattato da “mostro” o da estraneo—e quanto dipende dallo sguardo altrui?',
        'Quale ambizione o esperimento sfugge di mano a chi l’ha avviato?',
        'Chi si assume davvero la responsabilità delle proprie azioni, e chi fugge?',
        'Che cosa deve finire o morire simbolicamente perché qualcosa di nuovo possa nascere?',
      ],
      en: [
        'Who in this book is treated as a “monster” or outsider—and how much is shaped by others’ fear?',
        'Which ambition, plan, or creation spirals beyond its maker’s control?',
        'Who actually takes responsibility for the consequences of their choices, and who runs away?',
        'What has to end or break apart so something new can emerge?',
      ],
    },
  },
  {
    id: 'writers-14-calvino',
    deckId: 'writers',
    arcanaNumber: 14,
    numeral: 'XIV',
    imagePath: './cards/writers/14-calvino.webp',
    accentTheme: 'celestial',
    title: {
      it: 'Italo Calvino',
      en: 'Italo Calvino',
    },
    visualDescription: {
      it: 'Ritratto lieve Art Nouveau di Italo Calvino sospeso tra città invisibili filigranate d’oro, rami d’albero stellati e una costellazione geometrica nel blu celeste.',
      en: 'Airy Art Nouveau portrait of Italo Calvino surrounded by golden filigree invisible cities, starry treetop branches, and geometric constellations in celestial blue.',
    },
    keywords: {
      it: ['Leggerezza', 'Città', 'Gioco', 'Misura'],
      en: ['Lightness', 'Cities', 'Play', 'Precision'],
    },
    literaryDescription: {
      it: 'Italo Calvino ci insegna che la leggerezza non è superficialità, ma planare sulle cose dall’alto senza macigni sul cuore. È la carta della precisione combinatoria, della meraviglia limpida e dell’equilibrio tra rigore e fantasia.',
      en: 'Italo Calvino reminds us that lightness is never shallowness, but gliding above heaviness with clarity and grace. This is the card of playful precision, imaginative architecture, and the delicate balance between discipline and wonder.',
    },
    discussionHints: {
      it: [
        'Dove il libro riesce ad affrontare un tema pesante con leggerezza o intelligenza sorprendente?',
        'Quale immagine, luogo o “città invisibile” del romanzo vorresti visitare?',
        'Quanto conta il gioco formale e lo stile della scrittura nel piacere di questa lettura?',
        'Quale equilibrio tra opposti (ragione e fantasia, ironia e sentimento) regge l’opera?',
      ],
      en: [
        'Where does the book tackle a heavy theme with surprising lightness or grace?',
        'Which vivid setting or “invisible city” in the story would you most want to visit?',
        'How much did the book’s craft, playfulness, or prose style shape your enjoyment?',
        'What balance between opposites—reason and whimsy, distance and warmth—holds the story together?',
      ],
    },
  },
  {
    id: 'writers-15-wilde',
    deckId: 'writers',
    arcanaNumber: 15,
    numeral: 'XV',
    imagePath: './cards/writers/15-wilde.webp',
    accentTheme: 'amethyst',
    title: {
      it: 'Oscar Wilde',
      en: 'Oscar Wilde',
    },
    visualDescription: {
      it: 'Ritratto decadente Art Nouveau di Oscar Wilde con garofano verde smeraldo all’occhiello, cornice d’oro barocca spezzata e piume di pavone scintillanti su velluto ametista.',
      en: 'Decadent Art Nouveau portrait of Oscar Wilde wearing an emerald carnation, framed by a gilded ornate portrait frame and shimmering peacock feathers on amethyst velvet.',
    },
    keywords: {
      it: ['Paradosso', 'Vanità', 'Seduzione', 'Doppio'],
      en: ['Paradox', 'Vanity', 'Temptation', 'Double'],
    },
    literaryDescription: {
      it: 'Oscar Wilde trasforma il paradosso in un bisturi: fa ridere i salotti mentre mostra il ritratto nascosto in soffitta. È la carta della tentazione estetica, delle doppie vite e delle verità scomode travestite da aforismi brillanti.',
      en: 'Oscar Wilde turns paradox into a scalpel, dazzling the salon while keeping the hidden portrait locked in the attic. This is the card of aesthetic temptation, double lives, and uncomfortable truths dressed up in sparkling epigrams.',
    },
    discussionHints: {
      it: [
        'Quale personaggio nasconde un “ritratto in soffitta”, cioè un lato segreto in contrasto con la sua immagine pubblica?',
        'Quale tentazione o promessa scintillante si rivela la trappola più pericolosa della trama?',
        'Il libro usa il fascino o l’umorismo per dire una verità scomoda?',
        'Dove l’apparenza conta più della sostanza nel mondo raccontato dal romanzo?',
      ],
      en: [
        'Which character keeps a “portrait in the attic”—a hidden self contradicting their public image?',
        'Which glittering temptation proves to be the story’s most dangerous trap?',
        'Does the author use charm or wit to smuggle in an uncomfortable truth?',
        'Where do appearances matter more than substance in the world of this book?',
      ],
    },
  },
  {
    id: 'writers-16-poe',
    deckId: 'writers',
    arcanaNumber: 16,
    numeral: 'XVI',
    imagePath: './cards/writers/16-poe.webp',
    accentTheme: 'crimson',
    title: {
      it: 'Edgar Allan Poe',
      en: 'Edgar Allan Poe',
    },
    visualDescription: {
      it: 'Ritratto notturno Art Nouveau di Edgar Allan Poe accompagnato da un corvo d’ossidiana appollaiato su una torre crepata d’oro sotto una luna cremisi e nuvole tempestose.',
      en: 'Nocturnal Art Nouveau portrait of Edgar Allan Poe accompanied by an obsidian raven perched on a cracked golden tower beneath a crimson moon and storm clouds.',
    },
    keywords: {
      it: ['Ossessione', 'Crollo', 'Brivido', 'Inquietudine'],
      en: ['Obsession', 'Collapse', 'Dread', 'Uncanny'],
    },
    literaryDescription: {
      it: 'Edgar Allan Poe conosce il suono del cuore che batte sotto il pavimento e la crepa sottile che finisce per abbattere l’intera casa. La sua carta porta alla luce le ossessioni, le paure inconfessate e i crolli improvvisi che spazzano via ogni falsa sicurezza.',
      en: 'Edgar Allan Poe knows the beat of the heart beneath the floorboards and the hairline crack that brings the whole house down. His card uncovers obsession, unspoken dread, and sudden collapses that shatter every false sense of safety.',
    },
    discussionHints: {
      it: [
        'Quale crepa iniziale, quasi invisibile, prepara il grande crollo della storia?',
        'C’è un’ossessione che consuma un personaggio dall’interno?',
        'Quale scena ti ha trasmesso più inquietudine, suspense o senso del perturbante?',
        'Che cosa crolla definitivamente nel libro, e lascia macerie o spazio per ricominciare?',
      ],
      en: [
        'What tiny early hairline crack foreshadows the story’s biggest collapse?',
        'Is there an obsession quietly consuming one of the characters from within?',
        'Which scene gave you the strongest sense of dread, suspense, or the uncanny?',
        'When everything falls apart in the book, does it leave only ruins or room to rebuild?',
      ],
    },
  },
  {
    id: 'writers-17-leopardi',
    deckId: 'writers',
    arcanaNumber: 17,
    numeral: 'XVII',
    imagePath: './cards/writers/17-leopardi.webp',
    accentTheme: 'celestial',
    title: {
      it: 'Giacomo Leopardi',
      en: 'Giacomo Leopardi',
    },
    visualDescription: {
      it: 'Ritratto contemplativo Art Nouveau di Giacomo Leopardi affacciato oltre una siepe fiorita verso un cielo infinito di costellazioni dorate e una luna argentea limpidissima.',
      en: 'Contemplative Art Nouveau portrait of Giacomo Leopardi gazing past a flowering hedge into an infinite canopy of gilded constellations and a luminous silver moon.',
    },
    keywords: {
      it: ['Infinito', 'Desiderio', 'Lucidità', 'Orizzonte'],
      en: ['Infinity', 'Longing', 'Lucidity', 'Horizon'],
    },
    literaryDescription: {
      it: 'Davanti a una siepe che impedisce lo sguardo, Giacomo Leopardi immagina spazi sconfinati e guarda il cielo senza illusioni facili ma con immensa tenerezza. Questa carta parla di nostalgia, attesa, lucidità e della bellezza fragile che resiste malgrado tutto.',
      en: 'Facing a hedge that blocks the horizon, Giacomo Leopardi imagines boundless spaces and looks up at the night sky without easy illusions—yet with immense tenderness. This card speaks of longing, clear-eyed lucidity, and fragile beauty that endures anyway.',
    },
    discussionHints: {
      it: [
        'Quale “siepe” o limite costringe un personaggio a immaginare una vita diversa oltre l’orizzonte?',
        'Dove il libro guarda la realtà con maggiore lucidità, rifiutando consolazioni facili?',
        'Quale desiderio o nostalgia attraversa l’intera storia come una nota di fondo?',
        'C’è un gesto di solidarietà umana che scalda anche i passaggi più malinconici?',
      ],
      en: [
        'What “hedge” or boundary pushes a character to imagine another life beyond the horizon?',
        'Where does the book face reality most lucidly, refusing easy comfort?',
        'What quiet longing or nostalgia runs beneath the entire story?',
        'Which moment of human solidarity warms even the book’s most melancholic pages?',
      ],
    },
  },
  {
    id: 'writers-18-christie',
    deckId: 'writers',
    arcanaNumber: 18,
    numeral: 'XVIII',
    imagePath: './cards/writers/18-christie.webp',
    accentTheme: 'sapphire',
    title: {
      it: 'Agatha Christie',
      en: 'Agatha Christie',
    },
    visualDescription: {
      it: 'Ritratto Art Nouveau di Agatha Christie in elegante abito anni Venti blu notte con lente d’ingrandimento dorata, vapore di un treno notturno e falce di luna misteriosa.',
      en: 'Art Nouveau portrait of Agatha Christie in an elegant 1920s midnight-blue gown with a gilded magnifying glass, night-train steam, and a mysterious crescent moon.',
    },
    keywords: {
      it: ['Mistero', 'Depistaggio', 'Movente', 'Svelamento'],
      en: ['Mystery', 'Red Herring', 'Motive', 'Reveal'],
    },
    literaryDescription: {
      it: 'Agatha Christie mette tutti i sospettati nello stesso vagone e ti lascia gli indizi sotto il naso mentre guardi altrove. È la carta dei moventi nascosti, dei depistaggi e delle rivelazioni finali che obbligano a rileggere da capo ogni parola.',
      en: 'Agatha Christie puts every suspect on the same night train and leaves the crucial clue in plain sight while you look the other way. This is the card of hidden motives, clever misdirection, and late revelations that make you re-read earlier chapters in a new light.',
    },
    discussionHints: {
      it: [
        'Quale falsa pista o pregiudizio ti ha portato fuori strada durante la lettura?',
        'Se dovessi indicare il vero movente segreto del personaggio più ambiguo, quale sarebbe?',
        'C’è stata una svolta o rivelazione che non avevi previsto—o l’hai intuita prima?',
        'Quale scena all’inizio cambia completamente significato una volta conosciuto il finale?',
      ],
      en: [
        'Which red herring or assumption threw you off the trail while reading?',
        'What do you think is the true hidden motive of the book’s most ambiguous character?',
        'Did any twist or reveal genuinely catch you off guard—or did you spot it early?',
        'Which early scene completely changes meaning once you know the ending?',
      ],
    },
  },
  {
    id: 'writers-19-tolstoy',
    deckId: 'writers',
    arcanaNumber: 19,
    numeral: 'XIX',
    imagePath: './cards/writers/19-tolstoy.webp',
    accentTheme: 'amber',
    title: {
      it: 'Lev Tolstoj',
      en: 'Leo Tolstoy',
    },
    visualDescription: {
      it: 'Ritratto solare Art Nouveau di Lev Tolstoj circondato da spighe dorate, un sole raggiante Art Nouveau e vasti cieli aperti color ambra e blu profondo.',
      en: 'Radiant Art Nouveau portrait of Leo Tolstoy framed by golden wheat sheaves, a sunburst Art Nouveau halo, and sweeping amber and deep-indigo skies.',
    },
    keywords: {
      it: ['Affresco', 'Famiglia', 'Epifania', 'Verità'],
      en: ['Panorama', 'Family', 'Epiphany', 'Truth'],
    },
    literaryDescription: {
      it: 'Tolstoj abbraccia interi mondi—famiglie infelici a modo proprio, battaglie, stagioni—per cercare la verità semplice di come vivere bene. La sua carta porta respiro corale, epifanie improvvise e il contrasto fra la grande Storia e la vita quotidiana.',
      en: 'Tolstoy sweeps across entire worlds—families unhappy in their own ways, battles, changing seasons—in search of the simple truth of how to live honestly. His card brings panoramic scope, sudden epiphanies, and the tension between grand history and ordinary life.',
    },
    discussionHints: {
      it: [
        'Come si intrecciano le vicende private dei personaggi con il contesto storico o collettivo?',
        'Quale personaggio vive una vera epifania, un attimo di chiarezza che gli cambia lo sguardo?',
        'Come viene raccontata la famiglia in questo libro: rifugio, gabbia o entrambe le cose?',
        'Il romanzo riesce a far vivere bene tutte le sue linee narrative o una prevale sulle altre?',
      ],
      en: [
        'How do the characters’ private lives intersect with larger historical or social forces?',
        'Which character experiences a true epiphany that shifts how they see life?',
        'How is family portrayed here—as shelter, cage, or a mix of both?',
        'Does the book balance its larger cast and subplots, or does one thread outshine the rest?',
      ],
    },
  },
  {
    id: 'writers-20-orwell',
    deckId: 'writers',
    arcanaNumber: 20,
    numeral: 'XX',
    imagePath: './cards/writers/20-orwell.webp',
    accentTheme: 'crimson',
    title: {
      it: 'George Orwell',
      en: 'George Orwell',
    },
    visualDescription: {
      it: 'Ritratto grafico Art Nouveau di George Orwell davanti a un occhio geometrico dorato, una macchina da scrivere antica e fasci di luce cremisi che squarciano la nebbia notturna.',
      en: 'Graphic Art Nouveau portrait of George Orwell before a gilded geometric eye, a vintage typewriter, and crimson beams piercing a nocturnal mist.',
    },
    keywords: {
      it: ['Potere', 'Linguaggio', 'Risveglio', 'Dissenso'],
      en: ['Power', 'Language', 'Awakening', 'Dissent'],
    },
    literaryDescription: {
      it: 'George Orwell sa che il potere comincia sempre manipolando le parole, e che chiamare le cose col loro nome è già un atto di ribellione. La sua carta ci chiama a svegliarci: interroga propaganda, conformismo e il coraggio di dire “due più due fa quattro”.',
      en: 'George Orwell knows power always begins by bending language, and that calling things by their true name is already an act of rebellion. His card sounds a wake-up call—questioning propaganda, conformity, and the courage to insist that two plus two equals four.',
    },
    discussionHints: {
      it: [
        'In questo libro, come viene usato il linguaggio per controllare, persuadere o nascondere la verità?',
        'Chi trova il coraggio di dissentire dal coro, e quale prezzo paga?',
        'Quale meccanismo di potere descritto nella storia ti sembra ancora attuale oggi?',
        'C’è un momento di risveglio collettivo o individuale che funge da campanello d’allarme?',
      ],
      en: [
        'How is language used in this book to persuade, control, or disguise the truth?',
        'Who finds the courage to dissent from the crowd, and what price do they pay?',
        'Which power dynamic in the story feels strikingly relevant today?',
        'Is there a wake-up call—personal or collective—that refuses to let the reader look away?',
      ],
    },
  },
  {
    id: 'writers-21-proust',
    deckId: 'writers',
    arcanaNumber: 21,
    numeral: 'XXI',
    imagePath: './cards/writers/21-proust.webp',
    accentTheme: 'celestial',
    title: {
      it: 'Marcel Proust',
      en: 'Marcel Proust',
    },
    visualDescription: {
      it: 'Ritratto raffinato Art Nouveau di Marcel Proust con orchidea dorata, una tazza fumante di tè celeste da cui sbocciano costellazioni di ricordi e un cerchio di stelle compiuto.',
      en: 'Refined Art Nouveau portrait of Marcel Proust with a gilded orchid, a steaming celestial teacup blossoming into constellations of memories, and a completed wreath of stars.',
    },
    keywords: {
      it: ['Ricordo', 'Sensi', 'Compiutezza', 'Ritrovamento'],
      en: ['Remembrance', 'Senses', 'Wholeness', 'Time Regained'],
    },
    literaryDescription: {
      it: 'A Marcel Proust basta il sapore di una madeleine per riaprire un mondo intero che sembrava perduto. È la carta della chiusura che ricompone i frammenti, della memoria involontaria e dell’eco che un libro continua a lasciarci addosso molto dopo aver voltato l’ultima pagina.',
      en: 'All Marcel Proust needs is a single taste of a madeleine to unlock an entire world thought lost forever. This is the card of fragments coming full circle, involuntary memory, and the lingering echo a book leaves inside us long after the final page is closed.',
    },
    discussionHints: {
      it: [
        'Quale dettaglio sensoriale—un odore, un suono, un oggetto—ti farà ricordare questo libro tra un anno?',
        'Questo libro ha risvegliato in te un ricordo personale o una lettura del passato?',
        'Il finale riesce a ricomporre i fili sparsi dell’opera come un cerchio compiuto?',
        'Se dovessi riassumere in un solo ricordo ciò che ti porti via da questa lettura, quale sceglieresti?',
      ],
      en: [
        'Which sensory detail—a scent, sound, taste, or object—will make you remember this book a year from now?',
        'Did anything in this book unexpectedly unlock a personal memory or an earlier reading?',
        'Does the ending weave the scattered threads back together into a satisfying whole?',
        'If you could keep just one memory from reading this book, what would it be?',
      ],
    },
  },
  {
    id: 'writers-22-tolkien',
    deckId: 'writers',
    arcanaNumber: 22,
    numeral: 'XXII',
    imagePath: './cards/writers/22-tolkien.webp',
    accentTheme: 'emerald',
    title: {
      it: 'J.R.R. Tolkien',
      en: 'J.R.R. Tolkien',
    },
    visualDescription: {
      it: 'Ritratto Art Nouveau di J.R.R. Tolkien in giacca di tweed con pipa scolpita da cui si leva un filo di fumo dorato che disegna montagne lontane, un antico albero bianco stellato e un anello di luce dorata su sfondo verde smeraldo e blu notte.',
      en: 'Art Nouveau portrait of J.R.R. Tolkien in a tweed jacket holding a carved wooden pipe whose golden smoke curls into distant mountain peaks, a starlit white tree, and a thin ring of golden light against emerald and midnight indigo.',
    },
    keywords: {
      it: ['Mondo', 'Compagnia', 'Mito', 'Tentazione'],
      en: ['Worldbuilding', 'Fellowship', 'Myth', 'Temptation'],
    },
    literaryDescription: {
      it: 'J.R.R. Tolkien non si limita a raccontare una storia: inventa lingue, mappe e montagne perché il lettore possa camminarci dentro davvero. La sua carta celebra la compagnia nelle prove difficili, il peso silenzioso delle tentazioni di potere e la forza insospettata di chi sembra troppo piccolo per cambiare la storia.',
      en: 'J.R.R. Tolkien never settles for merely telling a tale: he builds languages, maps, and mountain ranges solid enough to walk through. His card celebrates fellowship through dark journeys, the quiet pull of tempting power, and the unexpected strength of the smallest figure in the room.',
    },
    discussionHints: {
      it: [
        'Quanto è vivido il mondo costruito dal libro: ti è sembrato un luogo reale in cui potresti perderti?',
        'Quale “Compagnia” o alleanza improbabile regge i personaggi nei momenti più bui?',
        'Quale oggetto, potere o segreto funge da “Anello”, capace di corrompere chi lo possiede?',
        'Chi è il personaggio apparentemente più piccolo o sottovalutato che finisce per fare la differenza decisiva?',
      ],
      en: [
        'How vivid is the world the author built—did it feel like a place you could genuinely step into?',
        'What unlikely fellowship or alliance sustains the characters through their darkest stretch?',
        'What object, secret, or power acts like the Ring—tempting or corrupting whoever holds it?',
        'Which seemingly small or overlooked character ends up making the decisive difference?',
      ],
    },
  },
] as const;
