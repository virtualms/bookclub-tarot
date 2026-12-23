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
      it: 'Cinque anni prigioniero ad Algeri, poi esattore delle tasse, poi in galera: quando esce il Don Chisciotte, Cervantes ha quasi sessant’anni e di illusioni dovrebbero essergliene rimaste poche. Invece inventa un signore di campagna che ha letto troppi romanzi e parte a raddrizzare il mondo. All’inizio ridi, poi ti fa tenerezza, e a un certo punto ti chiedi se non abbia un po’ ragione lui. Però le botte le prende anche chi gli va dietro.',
      en: 'Five years a captive in Algiers, then a tax collector, then in jail: by the time Don Quixote comes out, Cervantes is nearly sixty and shouldn’t have many illusions left. Instead he invents a country gentleman who has read too many novels and sets off to put the world right. At first you laugh, then you grow fond of him, and at some point you wonder if he isn’t a little bit right. But whoever tags along gets beaten up too.',
    },
    discussionHints: {
      it: [
        'Chi, nel libro, vede giganti dove gli altri vedono mulini? A un certo punto hai cominciato a vederli anche tu?',
        'Chi fa la parte di Sancho Panza, cioè vede benissimo come stanno le cose e resta lo stesso? Perché resta?',
        'Quale storia, letta o sentita, ha messo strane idee in testa a un personaggio? A te è mai successo?',
        'Di chi hai riso all’inizio, per poi sentirti un po’ in colpa?',
      ],
      en: [
        'Who in this book sees giants where everyone else sees windmills? Did you start seeing them too, at some point?',
        'Who plays Sancho Panza, the one who sees perfectly well how things are and stays anyway? Why do they stay?',
        'What story, read or overheard, put strange ideas into a character’s head? Has that ever happened to you?',
        'Who did you laugh at to begin with, and then feel a bit guilty about?',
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
      it: 'Nel 1955 Borges diventa direttore della Biblioteca Nazionale argentina, proprio mentre perde la vista: ha intorno tutti i libri che vuole e non può più leggerli. Sembra un suo racconto. Lì ogni storia ne ha dentro un’altra, le strade si biforcano, e resta sempre il sospetto di essere il personaggio di qualcun altro. Perdersi è gran parte del divertimento. A volte, però, esci dal labirinto e ti accorgi che lì dentro non c’era nessuno ad aspettarti.',
      en: 'In 1955 Borges becomes director of Argentina’s National Library, just as he’s losing his sight: he has all the books he could want around him and can’t read them anymore. It sounds like one of his own stories. In those, every tale has another one inside it, the paths keep forking, and you can never quite rule out being a character in someone else’s. Getting lost is most of the fun. Sometimes, though, you come out of the labyrinth and realize there was nobody in there waiting for you.',
    },
    discussionHints: {
      it: [
        'Se dovessi disegnare la forma di questo libro, cosa verrebbe fuori: una linea, un cerchio, un labirinto?',
        'Quale personaggio sembra il doppio di un altro? In che cosa, alla fine, sono diversi?',
        'In quale punto la storia poteva prendere un’altra strada? Che cosa c’era da quella parte?',
        'Dove hai perso il filo? È stato divertente o ti ha fatto arrabbiare?',
      ],
      en: [
        'If you had to draw the shape of this book, what would you get: a line, a circle, a labyrinth?',
        'Which character seems like another one’s double? What makes them different in the end?',
        'Where could the story have taken another road? What was down that way?',
        'Where did you lose the thread? Was it fun, or did it make you angry?',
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
      it: 'Quando Emily Dickinson muore, la sorella trova in camera sua centinaia di poesie, molte cucite a mano in libretti. In vita ne erano uscite una decina. Usciva poco e vedeva poca gente, eppure in quelle righe c’è di tutto: la morte, le api, certe felicità improvvise. Questa carta è per le cose enormi che succedono in una stanza sola. Ed è per le porte chiuse, che a volte ti proteggono e a volte aspettano soltanto che qualcuno bussi.',
      en: 'When Emily Dickinson dies, her sister finds hundreds of poems in her room, many of them sewn by hand into little books. Only about ten had appeared in her lifetime. She went out little and saw few people, and yet everything is in those lines: death, bees, sudden bursts of joy. This card is for the enormous things that happen in a single room. It’s also for closed doors, which sometimes protect you and sometimes are only waiting for somebody to knock.',
    },
    discussionHints: {
      it: [
        'Qual è la scena più silenziosa del libro? Che cosa ci succede davvero?',
        'Quale frase ricopieresti su un foglietto? Dove lo attaccheresti?',
        'Che cosa tiene in un cassetto uno dei personaggi, per davvero o per modo di dire? Chi dovrebbe trovarlo?',
        'Chi sta bene per conto suo? E chi dice di stare bene?',
      ],
      en: [
        'What’s the quietest scene in the book? What’s really happening in it?',
        'Which sentence would you copy onto a slip of paper? Where would you stick it?',
        'What is one of the characters keeping in a drawer, real or otherwise? Who ought to find it?',
        'Who is fine on their own? And who only says they are?',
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
      it: 'Sul frontespizio del suo primo romanzo, al posto del nome, c’è scritto “By a Lady”: di una signora. Jane Austen guarda un salotto dove tutti sorridono e bevono il tè, e sa già chi si annoia, chi mente e chi, senza un buon matrimonio, finirà in miseria. Fa ridere, e intanto parla di soldi. Con lei le frasi più gentili sono quelle che lasciano il segno. E chi è convinto di capire tutti al primo sguardo, di solito, è quello che si sbaglia di più.',
      en: 'On the title page of her first novel, where the name should be, it says “By a Lady.” Jane Austen looks at a drawing room where everyone is smiling and drinking tea, and she already knows who’s bored, who’s lying, and who will end up poor without a good marriage. She’s very funny, and all the while she’s talking about money. With her, the politest sentences are the ones that leave a mark. And whoever is sure they can read people at first glance is usually the one who gets it most wrong.',
    },
    discussionHints: {
      it: [
        'Su quale personaggio hai cambiato idea? Di chi era la colpa, tua o sua?',
        'Qual è la frase più cattiva detta con più educazione?',
        'Chi ha i soldi, in questa storia? Quanto contano, anche quando nessuno ne parla?',
        'Che cosa ci si aspetta dalle donne nel mondo del libro? E dagli uomini? Chi non sta al gioco?',
      ],
      en: [
        'Which character did you change your mind about? Whose fault was it, yours or theirs?',
        'What’s the nastiest thing anyone says in the politest way?',
        'Who has the money in this story? How much does it matter, even when nobody mentions it?',
        'What’s expected of women in the world of this book? And of men? Who won’t play along?',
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
      it: 'Firenze lo caccia, e Dante non ci torna più. In compenso scrive un viaggio nell’aldilà, e all’Inferno ci mette papi, concittadini e un bel po’ di conoscenti. È la storia di uno che si perde e che per uscirne deve prima scendere fino in fondo, per fortuna con qualcuno accanto che conosce la strada. Viene voglia di fare come lui e assegnare a ognuno il suo posto, i buoni di qua e i cattivi di là. Finché non ti chiedi in quale cerchio metterebbero te.',
      en: 'Florence throws him out, and Dante never goes back. What he does instead is write a journey through the afterlife, and he fills Hell with popes, fellow citizens and quite a few acquaintances. It’s the story of a man who gets lost and has to go all the way down before he can get out, luckily with someone beside him who knows the road. It makes you want to do the same and give everyone their proper place, the good over here and the bad over there. Until you wonder which circle they’d put you in.',
    },
    discussionHints: {
      it: [
        'Giochiamo a fare Dante: chi mandi all’inferno, chi in purgatorio, chi in paradiso?',
        'Qual è il punto più basso della storia? Chi c’era lì, insieme al protagonista?',
        'Chi fa da Virgilio, accompagnando qualcuno per un pezzo di strada? Come si salutano?',
        'Chi è lontano da casa e non può tornarci? Che cosa gli manca di più?',
      ],
      en: [
        'Let’s play Dante: who do you send to hell, who to purgatory, who to paradise?',
        'What’s the lowest point of the story? Who was there with the main character?',
        'Who plays Virgil, walking with someone for part of the way? How do they say goodbye?',
        'Who is far from home and can’t go back? What do they miss most?',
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
      it: 'Umberto Eco raccontava di aver cominciato Il nome della rosa perché gli era venuta voglia di avvelenare un monaco. Era un professore, sapeva moltissimo di segni e di Medioevo, e si divertiva come un matto. Con lui si legge con la matita in mano, a caccia di indizi, di citazioni, di porte segrete. È un piacere, e un po’ anche un vizio: nel Pendolo di Foucault tre amici inventano un complotto per gioco, e il guaio è che qualcuno ci crede.',
      en: 'Umberto Eco used to say he started The Name of the Rose because he felt like poisoning a monk. He was a professor, he knew a huge amount about signs and the Middle Ages, and he was having the time of his life. You read him pencil in hand, hunting for clues, quotations and secret doors. It’s a pleasure and also a bit of a vice: in Foucault’s Pendulum three friends make up a conspiracy as a game, and the trouble is that somebody believes it.',
    },
    discussionHints: {
      it: [
        'Quale simbolo hai trovato che forse vedi solo tu? Raccontalo, e vediamo se convinci qualcuno.',
        'In questa storia sapere le cose aiuta o mette nei guai?',
        'Quale parola, fatto o riferimento hai dovuto andare a cercare? Ne valeva la pena?',
        'Se qualcuno volesse proibire questo libro, per quale pagina lo farebbe?',
      ],
      en: [
        'What symbol did you find that maybe only you can see? Tell us, and let’s see if you convince anyone.',
        'In this story, does knowing things help people or get them into trouble?',
        'Which word, fact or reference did you have to look up? Was it worth it?',
        'If someone wanted to ban this book, which page would they do it for?',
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
      it: 'A Shakespeare basta un fazzoletto perso per distruggere un matrimonio. Prende cose che conosciamo tutti, la gelosia, l’ambizione, una cotta da ragazzini, e le porta un passo più in là di dove ci saremmo fermati noi. I suoi personaggi fingono, si travestono, origliano dietro le tende, poi restano soli in scena e dicono la verità. Spesso finisce malissimo. E quasi sempre viene da pensare che bastava parlarsi, cinque minuti prima.',
      en: 'All Shakespeare needs to wreck a marriage is a lost handkerchief. He takes things we all know, jealousy, ambition, a teenage crush, and pushes them one step past the point where we would have stopped. His characters pretend, dress up, listen behind curtains, and then they’re left alone on stage and tell the truth. It often ends very badly. And you nearly always find yourself thinking they only had to talk to each other, five minutes earlier.',
    },
    discussionHints: {
      it: [
        'Quale guaio si sarebbe evitato se due personaggi si fossero parlati prima?',
        'Chi recita una parte per quasi tutto il libro? Davanti a chi smette?',
        'Quale personaggio secondario ruba la scena ogni volta che entra?',
        'Facciamone uno spettacolo: chi interpreta chi? Si può scegliere anche tra le persone sedute qui.',
      ],
      en: [
        'Which disaster could have been avoided if two characters had talked sooner?',
        'Who is playing a part for most of the book? Who do they drop it for?',
        'Which minor character steals the scene every time they walk in?',
        'Let’s put it on stage: who plays whom? You can cast people sitting here, too.',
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
      it: 'Di Omero non sappiamo nemmeno se sia esistito. Però a quel nome dobbiamo le due storie che non abbiamo mai smesso di raccontare: quella di chi va in guerra e quella di chi prova a tornare a casa. Ulisse ci mette dieci anni, un po’ per colpa degli dèi e un po’ per colpa sua, e quando arriva l’unico a riconoscerlo al primo sguardo è il cane. Intanto a casa c’è chi ha aspettato vent’anni. Anche quella è una storia, e di solito si racconta meno.',
      en: 'We don’t even know if Homer existed. But to that name we owe the two stories we’ve never stopped telling: the one about going to war, and the one about trying to get home. It takes Odysseus ten years, partly because of the gods and partly because of himself, and when he arrives the only one who knows him at first sight is the dog. Meanwhile, somebody at home has been waiting for twenty years. That’s a story too, and it usually gets told less.',
    },
    discussionHints: {
      it: [
        'Qual è l’Itaca del protagonista? È un luogo, una persona, un’epoca della vita?',
        'Chi resta a casa mentre gli altri vivono l’avventura? Come la racconterebbe?',
        'Chi se la cava con la furbizia? Ti ha messo allegria o un po’ a disagio?',
        'Se dovessi raccontare questo libro a voce, davanti a un fuoco, da dove cominceresti?',
      ],
      en: [
        'What’s the main character’s Ithaca? Is it a place, a person, a time in their life?',
        'Who stays home while the others have the adventure? How would they tell it?',
        'Who gets by on cunning? Did it delight you, or make you a little uneasy?',
        'If you had to tell this book out loud, around a fire, where would you start?',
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
      it: 'Toni Morrison lavorava in una casa editrice, cresceva due figli da sola e scriveva prima dell’alba. Diceva che se c’è un libro che vorresti leggere e nessuno l’ha ancora scritto, allora devi scriverlo tu. I suoi parlano di quello che una famiglia, o un paese intero, preferirebbe non ricordare: la schiavitù, prima di tutto, e quello che ha lasciato nelle persone. In Amatissima il passato si presenta a casa e ci resta. C’è molto dolore, e c’è anche chi ti prepara da mangiare e ti lava i piedi.',
      en: 'Toni Morrison worked at a publishing house, raised two sons on her own and wrote before dawn. She said that if there’s a book you want to read and it hasn’t been written yet, then you have to write it. Hers are about what a family, or a whole country, would rather not remember: slavery, first of all, and what it left inside people. In Beloved the past turns up at the house and stays. There’s a great deal of pain, and there are also people who cook for you and wash your feet.',
    },
    discussionHints: {
      it: [
        'Quale ricordo continua a tornare, in questa storia? Chi fa finta di niente?',
        'A chi, nel libro, non viene mai data la parola? Che cosa direbbe?',
        'Che cosa hanno ereditato i personaggi, oltre al cognome?',
        'Quale libro vorresti leggere e nessuno ha ancora scritto?',
      ],
      en: [
        'Which memory keeps coming back in this story? Who pretends not to notice?',
        'Who never gets to speak in this book? What would they say?',
        'What have the characters inherited, apart from their last name?',
        'What book would you like to read that nobody has written yet?',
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
      it: 'La signora Dalloway esce a comprare i fiori, e in quella giornata a Londra ci sta una vita intera, anzi più di una. Virginia Woolf ascolta quello che ci passa per la testa mentre facciamo altro: un ricordo, un’antipatia, la paura di aver sbagliato tutto. Diceva anche che una donna, per scrivere, ha bisogno di soldi e di una stanza tutta per sé. È ancora un’ottima domanda da fare a un romanzo: chi ce l’ha, quella stanza? E chi ci sta dentro si ricorda che di là c’è qualcuno?',
      en: 'Mrs. Dalloway goes out to buy the flowers, and that one day in London holds a whole life, in fact more than one. Virginia Woolf listens to what goes through our heads while we’re doing something else: a memory, a dislike, the fear of having got everything wrong. She also said that to write, a woman needs money and a room of her own. It’s still an excellent question to ask of a novel: who has that room? And does whoever’s inside remember there’s someone on the other side of the door?',
    },
    discussionHints: {
      it: [
        'In quale testa ti è piaciuto stare? E da quale non vedevi l’ora di uscire?',
        'Quale momento qualunque, una passeggiata, un pasto, una finestra, ti è rimasto più dei grandi eventi?',
        'Chi avrebbe bisogno di una stanza tutta per sé? Che cosa ci farebbe?',
        'Quanto tempo passa nel libro? E a te quanto è sembrato?',
      ],
      en: [
        'Whose head did you enjoy being in? And whose couldn’t you wait to get out of?',
        'Which ordinary moment, a walk, a meal, a window, stayed with you more than the big events?',
        'Who could do with a room of their own? What would they do in it?',
        'How much time goes by in the book? And how long did it feel to you?',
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
      it: 'In Cent’anni di solitudine una ragazza sale in cielo mentre si piegano le lenzuola, e la cognata ci resta male per le lenzuola. García Márquez racconta le cose impossibili con la faccia di chi parla del tempo, e diceva di averlo imparato dalla nonna. Le sue sono famiglie enormi, dove si ripetono i nomi e si ripetono gli errori, e tutti sanno tutto di tutti. Eppure si può vivere in una casa così, piena di gente e di farfalle, e sentirsi soli lo stesso.',
      en: 'In One Hundred Years of Solitude a girl rises into the sky while the sheets are being folded, and her sister-in-law is upset about the sheets. García Márquez tells you impossible things with the face of someone discussing the weather, and he said he learned it from his grandmother. His families are enormous, the names repeat and so do the mistakes, and everyone knows everything about everyone. And still you can live in a house like that, full of people and butterflies, and feel alone.',
    },
    discussionHints: {
      it: [
        'Qual è la cosa più incredibile che succede nel libro? Ci hai creduto?',
        'Che cosa si ripete in questa storia, anche se ogni volta qualcuno giura che è diverso?',
        'E se la storia fosse ambientata qui da noi? Che cosa cambierebbe?',
        'Chi è circondato di gente eppure è solo? Qualcuno se ne accorge?',
      ],
      en: [
        'What’s the most incredible thing that happens in the book? Did you believe it?',
        'What keeps repeating in this story, even though someone always swears this time is different?',
        'What if the story were set right here, where we live? What would change?',
        'Who is surrounded by people and lonely all the same? Does anyone notice?',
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
      it: 'A ventotto anni Dostoevskij è in fila per essere fucilato, e la grazia arriva all’ultimo momento. I suoi personaggi parlano come chi ha poco tempo: litigano di Dio e di soldi fino alle quattro del mattino, sudano, si contraddicono, si confessano al primo che passa. È faticoso, e non riesci a smettere. Attenzione soprattutto a quelli intelligenti, che con un bel ragionamento si convincono di avere il diritto di fare del male. Per qualche pagina convincono anche te.',
      en: 'At twenty-eight Dostoevsky is lined up to be shot, and the pardon arrives at the last moment. His characters talk like people who are short of time: they argue about God and money until four in the morning, they sweat, they contradict themselves, they confess to the first person who comes along. It’s exhausting, and you can’t stop. Watch out for the clever ones especially, who reason their way into believing they have the right to do harm. For a few pages they convince you, too.',
    },
    discussionHints: {
      it: [
        'Chi trova una bellissima teoria per giustificare una cosa orribile? Per un momento ha convinto anche te?',
        'Chi non dorme per il senso di colpa? E chi invece dovrebbe, e dorme benissimo?',
        'Qual è la scelta più difficile del libro? Qui al tavolo saremmo tutti d’accordo?',
        'Quale conversazione avresti ascoltato volentieri per un’altra ora?',
      ],
      en: [
        'Who comes up with a beautiful theory to justify something horrible? Did they win you over, for a moment?',
        'Who loses sleep over their guilt? And who ought to, but sleeps like a baby?',
        'What’s the hardest choice in the book? Would we all agree on it at this table?',
        'Which conversation would you gladly have listened to for another hour?',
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
      it: 'Di giorno Kafka lavorava in un istituto di assicurazioni, di notte scriveva. Quando leggeva Il processo agli amici rideva così tanto che ogni tanto doveva fermarsi. E in effetti fa ridere: nella Metamorfosi un uomo si sveglia insetto, e la prima cosa che lo preoccupa è arrivare tardi al lavoro. Poi ti accorgi che quell’ufficio lo conosci, e che conosci anche quella famiglia che da un giorno all’altro ti guarda in un altro modo. A quel punto ridi un po’ più piano.',
      en: 'By day Kafka worked for an insurance institute, by night he wrote. When he read The Trial to his friends, he laughed so hard that now and then he had to stop. And it is funny: in The Metamorphosis a man wakes up as an insect, and the first thing he worries about is being late for work. Then you realize that you know that office, and you also know that family, the one that starts looking at you differently from one day to the next. At that point you laugh a little more quietly.',
    },
    discussionHints: {
      it: [
        'Quale regola assurda, nel libro, viene trattata da tutti come normale?',
        'Quale scena ti ha ricordato una volta in cui hai avuto a che fare con un ufficio?',
        'Chi, da un giorno all’altro, viene guardato in modo diverso dai suoi? Che cosa è cambiato davvero?',
        'Kafka chiese a un amico di bruciare tutti i suoi manoscritti, e l’amico disobbedì. Tu che cosa avresti fatto?',
      ],
      en: [
        'What absurd rule does everyone in the book treat as normal?',
        'Which scene reminded you of a time you had to deal with an office?',
        'Who gets looked at differently by their own people from one day to the next? What has really changed?',
        'Kafka asked a friend to burn all his manuscripts, and the friend disobeyed. What would you have done?',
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
      it: 'Estate del 1816, lago di Ginevra, piove sempre. Per passare il tempo Byron propone a tutti di scrivere una storia di fantasmi. Mary ha diciotto anni, e da quel gioco viene fuori Frankenstein. La creatura è spaventosa, impara a parlare benissimo e all’inizio vorrebbe soltanto compagnia. Chi l’ha fatta, invece, la guarda una volta e scappa. Vale per i figli, per le idee, per le macchine: metterli al mondo è solo l’inizio. I mostri, di solito, si fanno dopo.',
      en: 'Summer of 1816, Lake Geneva, and it won’t stop raining. To pass the time, Byron suggests they each write a ghost story. Mary is eighteen, and out of that game comes Frankenstein. The creature is frightening, learns to speak beautifully, and at first only wants some company. The man who made it takes one look and runs away. It’s true of children, of ideas, of machines: bringing them into the world is only the beginning. Monsters are usually made afterward.',
    },
    discussionHints: {
      it: [
        'Chi viene trattato da mostro? Lo era già o lo è diventato?',
        'Chi comincia qualcosa e poi non riesce più a fermarla?',
        'Chi scappa dalle proprie responsabilità? Fin dove riesce ad arrivare?',
        'Se il personaggio più odiato del libro potesse scriverti una lettera, che cosa ci sarebbe scritto?',
      ],
      en: [
        'Who gets treated as a monster? Were they one already, or did they become one?',
        'Who starts something and then can’t stop it?',
        'Who runs away from their responsibilities? How far do they get?',
        'If the most hated character in the book could write you a letter, what would it say?',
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
      it: 'Un romanzo con i tarocchi Calvino l’ha scritto davvero: nel Castello dei destini incrociati i viaggiatori hanno perso la voce, e per raccontarsi mettono le carte sul tavolo. Più o meno quello che si fa qui. Aveva la frase pulita e la testa piena di città che non esistono, e sapeva dire cose tristi senza appesantirle. Il rischio è quello di tutti i bei congegni: li giri da ogni parte, ammiri gli ingranaggi, e solo dopo ti chiedi se ti hanno anche commosso.',
      en: 'Calvino really did write a novel with tarot cards: in The Castle of Crossed Destinies the travelers have lost their voices, and to tell their stories they lay cards on the table. More or less what we’re doing here. He wrote clean sentences, had a head full of cities that don’t exist, and knew how to say sad things without making them heavy. The risk is the one you run with any beautiful device: you turn it over, admire the gears, and only later wonder whether it moved you as well.',
    },
    discussionHints: {
      it: [
        'Provate a raccontare la trama usando solo le carte che avete davanti. Chi comincia?',
        'Dove il libro riesce a dire una cosa pesante con leggerezza?',
        'Se il mondo di questo libro fosse una città, come la descriveresti a chi non c’è mai stato?',
        'Ti ha preso di più la storia o il modo in cui è costruita?',
      ],
      en: [
        'Try telling the plot using only the cards in front of you. Who’s going first?',
        'Where does the book manage to say something heavy lightly?',
        'If the world of this book were a city, how would you describe it to someone who’s never been there?',
        'What drew you in more, the story or the way it’s built?',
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
      it: '“So resistere a tutto, tranne che alle tentazioni”, dice un suo personaggio, e il teatro ride. Oscar Wilde sapeva che con una battuta si può far passare quasi qualsiasi verità. Quasi: nel 1895 la stessa Londra che lo applaudiva lo mandò in prigione perché amava gli uomini. Da allora è difficile leggere Dorian Gray senza pensarci, con quel bel viso in salotto e in soffitta un quadro che nessuno deve vedere. Ci si diverte moltissimo, finché qualcuno non sale le scale.',
      en: '“I can resist everything except temptation,” says one of his characters, and the theater laughs. Oscar Wilde knew that with a good joke you can get almost any truth past people. Almost: in 1895 the same London that applauded him sent him to prison for loving men. Since then it’s been hard to read Dorian Gray without thinking of it, with that handsome face in the drawing room and a picture in the attic nobody must see. It’s all enormous fun, until somebody goes up the stairs.',
    },
    discussionHints: {
      it: [
        'Chi ha un ritratto in soffitta? Che cosa si vedrebbe, a guardarlo?',
        'Qual è la battuta migliore del libro? Che cosa nasconde?',
        'A quale tentazione avresti ceduto anche tu?',
        'A chi si perdona tutto, in questa storia, solo perché ha fascino? Hai perdonato anche tu?',
      ],
      en: [
        'Who has a portrait in the attic? What would you see if you looked at it?',
        'What’s the best line in the book? What is it hiding?',
        'Which temptation would you have given in to as well?',
        'Who gets forgiven everything in this story just for being charming? Did you forgive them too?',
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
      it: 'Il narratore del Cuore rivelatore ci tiene a farti sapere che non è pazzo. Ha solo ucciso un vecchio, e adesso sente battere qualcosa sotto il pavimento. In Poe la paura è già in casa, e di solito è un pensiero fisso: un occhio, un gatto, una crepa nel muro che hai notato soltanto tu. Mette i brividi, di quelli piacevoli, da leggere sotto una coperta. Diventano meno piacevoli quando ti accorgi che il ragionamento, fino a un certo punto, filava.',
      en: 'The narrator of The Tell-Tale Heart would like you to know that he isn’t mad. He has merely killed an old man, and now he can hear something beating under the floor. In Poe the fear is already inside the house, and it’s usually a thought that won’t go away: an eye, a cat, a crack in the wall that only you have noticed. He gives you the shivers, the pleasant kind, best enjoyed under a blanket. They get less pleasant when you realize that, up to a point, the reasoning made sense.',
    },
    discussionHints: {
      it: [
        'Quale personaggio ha una fissazione? Quando comincia a essere un problema?',
        'Quale pagina non rileggeresti di notte in una casa vuota?',
        'Chi insiste a dire che va tutto bene? Quando hai smesso di crederci?',
        'Che cosa c’è sotto il pavimento in questa storia? Chi sperava che non si sentisse?',
      ],
      en: [
        'Which character has a fixation? When does it start to be a problem?',
        'Which page wouldn’t you reread at night in an empty house?',
        'Who keeps insisting everything is fine? When did you stop believing it?',
        'What’s under the floorboards in this story? Who was hoping nobody would hear it?',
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
      it: 'A scuola ce lo presentano come il poeta triste. Era anche uno che a Napoli ordinava un gelato dopo l’altro. Davanti a una siepe che gli copre la vista, Leopardi si inventa l’infinito; e il giorno più bello della settimana, per lui, è il sabato, perché la festa deve ancora arrivare. Sapeva che le cose immaginate sono spesso meglio di quelle vere, e non faceva finta del contrario. Certi giorni è un sollievo sentirselo dire. Altri giorni avresti preferito una bugia.',
      en: 'Italians meet him at school as the sad poet. He was also a man who, in Naples, ordered one ice cream after another. Standing in front of a hedge that blocks his view, Leopardi imagines infinity; and to him the best day of the week is Saturday, because the holiday hasn’t come yet. He knew that the things we imagine are often better than the real ones, and he didn’t pretend otherwise. Some days it’s a relief to hear someone say it. Other days you’d have preferred a lie.',
    },
    discussionHints: {
      it: [
        'Qual è la siepe del protagonista, la cosa che non gli fa vedere oltre? Che cosa si immagina dall’altra parte?',
        'Quando l’attesa è più bella di quello che arriva dopo?',
        'Questo libro ti consola o ti dice le cose come stanno? Tu di che cosa avevi bisogno?',
        'Chi dà una mano a qualcuno proprio quando va male a tutti?',
      ],
      en: [
        'What’s the main character’s hedge, the thing that keeps them from seeing further? What do they imagine is on the other side?',
        'When is the waiting better than what comes after?',
        'Does this book comfort you or tell it to you straight? Which did you need?',
        'Who lends someone a hand just when things are going badly for everybody?',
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
      it: 'Nel dicembre del 1926 Agatha Christie sparisce per undici giorni. La ritrovano in un albergo, registrata con il cognome dell’amante del marito, e dice di non ricordare niente. Non l’avrebbe scritta meglio nemmeno lei. Nei suoi gialli l’indizio giusto è in bella vista, di solito in una frase che hai letto di fretta. Farsi fregare è metà del piacere. L’altra metà è meno comoda: ripensare a chi avevi sospettato per primo, e chiederti perché.',
      en: 'In December 1926 Agatha Christie disappears for eleven days. They find her in a hotel, registered under the last name of her husband’s mistress, and she says she can’t remember a thing. She couldn’t have written it better herself. In her mysteries the clue that matters is in plain sight, usually in a sentence you read too fast. Being fooled is half the pleasure. The other half is less comfortable: thinking back to who you suspected first, and asking yourself why.',
    },
    discussionHints: {
      it: [
        'Quale indizio avevi sotto gli occhi e non hai visto?',
        'Chi ti ha insospettito subito? Avevi ragione o era un pregiudizio?',
        'Quale personaggio non la racconta giusta? Che cosa vuole davvero?',
        'Adesso che sai come finisce, quale scena rileggeresti?',
      ],
      en: [
        'What clue was right in front of you and you missed it?',
        'Who made you suspicious straight away? Were you right, or was it prejudice?',
        'Whose story doesn’t quite add up? What do they really want?',
        'Now that you know how it ends, which scene would you reread?',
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
      it: 'A ottantadue anni Tolstoj scappa di casa in piena notte, e muore pochi giorni dopo in una stazioncina di provincia. Aveva passato la vita a chiedersi come si fa a vivere bene, e non aveva ancora smesso. Nei suoi romanzi c’è posto per tutti: chi va in guerra, chi va a un ballo, chi taglia il fieno e per un’ora è felice senza sapere perché. Ogni tanto ti prende da parte e ti fa la predica. Glielo perdoni, perché un attimo prima quelle persone sembravano sedute accanto a te.',
      en: 'At eighty-two Tolstoy runs away from home in the middle of the night, and a few days later he dies at a small country railway station. He had spent his life asking how a person should live, and he still hadn’t stopped. There’s room for everybody in his novels: people going to war, people going to a ball, people cutting hay who are happy for an hour without knowing why. Every so often he takes you aside and gives you a sermon. You forgive him, because a moment earlier those people seemed to be sitting next to you.',
    },
    discussionHints: {
      it: [
        'Tolstoj diceva che ogni famiglia infelice lo è a modo suo. Qual è il modo di quella del libro?',
        'Chi ha un momento di felicità semplice, senza un motivo preciso? Dove si trovava?',
        'Che cosa succede nel mondo mentre i personaggi pensano ai fatti loro? Quanto gli entra in casa?',
        'In quale punto il libro ti ha fatto la predica? Aveva ragione?',
      ],
      en: [
        'Tolstoy said every unhappy family is unhappy in its own way. What’s the way of the one in this book?',
        'Who has a moment of simple happiness, for no particular reason? Where were they?',
        'What’s going on in the world while the characters mind their own business? How much of it gets into the house?',
        'Where did the book start preaching at you? Was it right?',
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
      it: 'Nella Fattoria degli animali i maiali cambiano le regole di nascosto, una parola alla volta, e gli altri si chiedono se le ricordavano male. A Orwell interessava questo: quanto poco basta per farci dubitare di quello che abbiamo visto. Ci vuole qualcuno che dica “no, un momento, non era così”, e di solito quel qualcuno sta antipatico a tutti. C’è anche un altro rischio, molto più comune: citare Orwell contro chiunque non la pensi come noi.',
      en: 'In Animal Farm the pigs change the rules on the sly, one word at a time, and the others wonder if they’d remembered them wrong. That’s what interested Orwell: how little it takes to make us doubt what we saw. You need somebody to say “no, wait, that’s not how it was,” and that somebody is usually not very popular. There’s another risk, and a far more common one: quoting Orwell at anyone who doesn’t think the way we do.',
    },
    discussionHints: {
      it: [
        'Quale parola, nel libro, serve a nascondere qualcosa? Come la diresti in parole povere?',
        'Chi dice “un momento” quando tutti gli altri sono d’accordo? Come va a finire?',
        'Chi controlla chi, in questa storia? E chi se ne accorge e lascia fare?',
        'Che cosa, in questo libro, ti ha ricordato il telegiornale di ieri?',
      ],
      en: [
        'Which word is used in this book to hide something? How would you put it plainly?',
        'Who says “wait a minute” when everyone else agrees? How does it turn out for them?',
        'Who controls whom in this story? And who notices and lets it happen?',
        'What in this book reminded you of last night’s news?',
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
      it: 'Un editore rifiutò Proust dicendo di non capire perché a uno servissero trenta pagine per raccontare come si rigira nel letto prima di dormire. Proust le pubblicò a sue spese. Poi, nel libro, basta un dolcetto inzuppato nel tè e torna su un’infanzia intera, con le strade, il campanile e la zia a letto. Ci vuole pazienza, ma prima o poi succede anche a te: leggi di lui e ti viene in mente casa tua. A forza di guardare indietro, però, il tè si fredda.',
      en: 'One publisher turned Proust down, saying he couldn’t see why a man should need thirty pages to describe how he tosses and turns in bed before falling asleep. Proust paid to have them published himself. Then, in the book, all it takes is a little cake dipped in tea and a whole childhood comes back, with the streets, the steeple and the aunt in her bed. It takes patience, but sooner or later it happens to you as well: you’re reading about him and you think of your own home. Keep looking back, though, and the tea gets cold.',
    },
    discussionHints: {
      it: [
        'Che cosa ti è tornato in mente leggendo, che con il libro non c’entrava niente?',
        'Dove leggevi questo libro? Raccontaci la poltrona, il treno, la luce.',
        'Quale odore, sapore o canzone ti riporterà a questo libro tra dieci anni?',
        'Quale pagina poteva durare la metà? E quale il doppio?',
      ],
      en: [
        'What came back to you while you were reading that had nothing to do with the book?',
        'Where did you read this book? Tell us about the armchair, the train, the light.',
        'What smell, taste or song will take you back to this book ten years from now?',
        'Which page could have been half as long? And which one twice as long?',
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
      it: 'Tolkien stava correggendo dei compiti quando trovò una pagina lasciata in bianco, e ci scrisse che in un buco nella terra viveva uno hobbit. Non sapeva ancora che cosa fosse. Aveva già lingue e leggende da vendere, gli mancava qualcuno di piccolo che ci camminasse in mezzo. Il resto sono amici che si tengono in piedi a vicenda, e gente che parte senza sentirsi all’altezza. Quanto all’Anello, attenzione: chi lo vuole ha spesso ottime intenzioni.',
      en: 'Tolkien was grading exams when he came to a page left blank, and on it he wrote that in a hole in the ground there lived a hobbit. He didn’t yet know what one was. He already had languages and legends to spare; what he lacked was somebody small to walk through them. The rest is friends keeping each other on their feet, and people setting out without feeling up to it. As for the Ring, be careful: the ones who want it often mean very well.',
    },
    discussionHints: {
      it: [
        'Qual è l’Anello di questa storia, la cosa che cambia chi ce l’ha? Tu la prenderesti?',
        'Quali personaggi vorresti con te in un viaggio lungo e scomodo? Chi lasceresti a casa?',
        'Chi non si sentiva all’altezza e ce l’ha fatta lo stesso? Chi gli ha dato una mano?',
        'Se all’inizio del libro ci fosse una mappa, che cosa ci sarebbe segnato?',
      ],
      en: [
        'What’s the Ring in this story, the thing that changes whoever has it? Would you take it?',
        'Which characters would you want with you on a long, uncomfortable journey? Who would you leave at home?',
        'Who didn’t feel up to it and managed anyway? Who gave them a hand?',
        'If there were a map at the front of this book, what would be marked on it?',
      ],
    },
  },
] as const;
