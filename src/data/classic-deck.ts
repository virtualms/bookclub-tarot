import type { TarotCard } from '../domain/types';

export const CARD_BACK_IMAGE_PATH = './cards/classic/card-back.webp';

export const TAROT_DECK: readonly TarotCard[] = [
  {
    id: 'classic-00-fool',
    deckId: 'classic',
    arcanaNumber: 0,
    numeral: '0',
    imagePath: './cards/classic/00-fool.webp',
    accentTheme: 'celestial',
    title: {
      it: 'Il Matto',
      en: 'The Fool',
    },
    visualDescription: {
      it: 'Un giovane viandante sull’orlo di una scogliera fiorita all’alba dorata, con fagotto in spalla, una rosa bianca luminosa in mano e un cane candido che balza al suo fianco sotto le costellazioni.',
      en: 'A young traveler poised at a flowering cliff edge at golden dawn, carrying a knapsack on a staff and a glowing white rose while a white dog leaps beside them beneath constellations.',
    },
    keywords: {
      it: ['Soglia', 'Stupore', 'Incoscienza', 'Erranza'],
      en: ['Threshold', 'Wonder', 'Recklessness', 'Wandering'],
    },
    literaryDescription: {
      it: 'È a un passo dal vuoto e sta guardando una rosa. Il Matto è il momento in cui una storia parte perché qualcuno fa una cosa poco sensata: Alice si infila nella tana del coniglio senza chiedersi come farà a uscirne. Se ci avesse pensato due volte, non avremmo il libro. È una carta che mette allegria, finché non ti accorgi che a volte chi parte sta solo scappando, e che il conto lo paga chi resta a casa.',
      en: 'One step from the edge, eyes on a rose. The Fool is the moment a story starts because somebody does something not very sensible: Alice goes down the rabbit hole without once wondering how she’ll get out. If she’d thought twice, there’d be no book. It’s a cheerful card, until you notice that some people who set off are really running away, and that someone back home is left to deal with it.',
    },
    discussionHints: {
      it: [
        'Qual è la prima mossa avventata del libro, quella senza cui non succederebbe niente? Tu l’avresti fatta?',
        'Chi passa per ingenuo e invece aveva capito prima degli altri?',
        'Nella carta un cane bianco salta accanto al Matto: non si capisce se lo avverte o se vuole solo giocare. Chi fa la sua parte nel libro?',
        'Dopo le prime dieci pagine, che libro pensavi di avere in mano? Quando hai cambiato idea?',
      ],
      en: [
        'What’s the first reckless move in the book, the one without which nothing would happen? Would you have made it?',
        'Who gets taken for naive, but had actually understood before everyone else?',
        'On the card a white dog is jumping up beside the Fool, and you can’t tell if it’s a warning or if it just wants to play. Who plays that part in the book?',
        'Ten pages in, what kind of book did you think you were reading? When did you change your mind?',
      ],
    },
  },
  {
    id: 'classic-01-magician',
    deckId: 'classic',
    arcanaNumber: 1,
    numeral: 'I',
    imagePath: './cards/classic/01-magician.webp',
    accentTheme: 'sapphire',
    title: {
      it: 'Il Mago',
      en: 'The Magician',
    },
    visualDescription: {
      it: 'Una figura in veste blu zaffiro e oro davanti a un altare scolpito con calice, bacchetta ardente, spada e pentacolo stellato, con la mano alzata verso un simbolo d’infinito luminoso.',
      en: 'A poised figure in sapphire and gold robes before a carved altar bearing chalice, glowing wand, sword, and star pentacle, one hand raised toward a luminous infinity halo.',
    },
    keywords: {
      it: ['Artificio', 'Ingegno', 'Regia', 'Seduzione'],
      en: ['Artifice', 'Agency', 'Stagecraft', 'Persuasion'],
    },
    literaryDescription: {
      it: 'Tom Sawyer deve imbiancare una staccionata e finisce che gli amici lo pagano per farlo al posto suo. Ecco il Mago: ha sul tavolo le stesse cose di tutti, ma sa come raccontarle. Nei libri è chi convince, seduce, organizza, inventa. Ed è anche chi scrive, che ci fa piangere per persone mai esistite. Il dubbio arriva dopo, quando ti chiedi se ti ha regalato qualcosa o se ti ha sfilato il portafoglio.',
      en: 'Tom Sawyer is told to whitewash a fence and ends up with his friends paying him for a turn. That’s the Magician: he has the same things on the table as everyone else, but he knows how to sell them. In books he’s whoever persuades, charms, arranges, invents. He’s also the author, who makes us cry over people who never existed. The doubt comes later, when you wonder whether you were given something or had your pocket picked.',
    },
    discussionHints: {
      it: [
        'Chi muove i fili in questa storia? E gli altri se ne accorgono?',
        'Qual è la bugia raccontata meglio del libro? Per un po’ ci hai creduto anche tu?',
        'In quale pagina hai pensato “che bravura”? E dove, invece, hai visto il trucco?',
        'Chi aveva già sotto mano tutto quello che gli serviva per cavarsela e non se n’è reso conto?',
      ],
      en: [
        'Who’s pulling the strings in this story? Do the others notice?',
        'What’s the best-told lie in the book? Did you believe it too, for a while?',
        'On which page did you think “oh, that’s good”? And where did you spot the trick instead?',
        'Who already had everything they needed to get out of trouble, and never realized it?',
      ],
    },
  },
  {
    id: 'classic-02-high-priestess',
    deckId: 'classic',
    arcanaNumber: 2,
    numeral: 'II',
    imagePath: './cards/classic/02-high-priestess.webp',
    accentTheme: 'amethyst',
    title: {
      it: 'La Papessa',
      en: 'The High Priestess',
    },
    visualDescription: {
      it: 'Una figura velata seduta in quiete tra due colonne istoriate, con un libro antico chiuso sul grembo, una falce di luna dorata ai piedi e un arazzo di melograni sotto un cielo stellato.',
      en: 'A veiled figure seated serenely between twin carved pillars, holding an ancient closed tome in her lap with a golden crescent moon at her feet before a pomegranate tapestry.',
    },
    keywords: {
      it: ['Non detto', 'Sottotesto', 'Enigma', 'Presagio'],
      en: ['Unspoken', 'Subtext', 'Enigma', 'Foreshadowing'],
    },
    literaryDescription: {
      it: 'La Papessa ha un libro in grembo e lo tiene chiuso. Sa qualcosa, sa che lo vuoi sapere, e aspetta. È la carta di tutto quello che un romanzo lascia intuire senza dirlo: la domanda a cui si risponde parlando d’altro, la fotografia girata contro il muro. A volte quel silenzio protegge qualcuno. Altre volte fa più danni della verità, e chi lo mantiene lo sa benissimo.',
      en: 'The High Priestess has a book in her lap and keeps it shut. She knows something, she knows you want to hear it, and she’s waiting. This is the card of everything a novel lets you guess without saying: the question that gets answered with a change of subject, the photograph turned to face the wall. Sometimes that silence protects someone. Sometimes it does more harm than the truth would, and whoever is keeping it knows that perfectly well.',
    },
    discussionHints: {
      it: [
        'Qual è la cosa che tutti sanno e nessuno dice ad alta voce? Cosa succederebbe se qualcuno la dicesse?',
        'Quale dettaglio ti era sembrato da niente e alla fine si è rivelato importante?',
        'Chi ha un segreto in questa storia? Secondo te protegge qualcun altro o soltanto sé stesso?',
        'Che cosa il libro non spiega mai fino in fondo? Ti sta bene così o avresti voluto una risposta?',
      ],
      en: [
        'What does everyone know and nobody say out loud? What would happen if somebody did?',
        'Which detail seemed like nothing at the time and turned out to matter?',
        'Who has a secret in this story? Do you think they’re protecting someone else, or only themselves?',
        'What does the book never fully explain? Are you fine with that, or did you want an answer?',
      ],
    },
  },
  {
    id: 'classic-03-empress',
    deckId: 'classic',
    arcanaNumber: 3,
    numeral: 'III',
    imagePath: './cards/classic/03-empress.webp',
    accentTheme: 'emerald',
    title: {
      it: 'L’Imperatrice',
      en: 'The Empress',
    },
    visualDescription: {
      it: 'Una figura coronata di dodici stelle immersa in un giardino notturno rigoglioso di spighe dorate, rose vellutate, frutti e un ruscello illuminato dagli astri.',
      en: 'A star-crowned figure resting in a lush nocturnal garden of golden wheat, velvet roses, ripe fruit, and a starlit stream beneath an emerald Art Nouveau arch.',
    },
    keywords: {
      it: ['Sensorialità', 'Cura', 'Generatività', 'Soffocamento'],
      en: ['Sensory World', 'Nurture', 'Generativity', 'Smothering'],
    },
    literaryDescription: {
      it: 'Ci sono libri di cui dimentichi la trama ma ricordi la cucina. L’Imperatrice è questo: il caldo, gli odori, quello che si mangia, le mani di chi si occupa di qualcuno. È la carta dei mondi così concreti che ti dispiace uscirne. È anche la carta delle madri, vere o acquisite, e di quell’amore che ti riempie il piatto senza chiederti se hai fame. Può essere una gran fortuna. Può anche togliere il respiro.',
      en: 'There are books whose plot you forget but whose kitchen you remember. That’s the Empress: the heat, the smells, what people eat, the hands of someone looking after someone else. She’s the card of worlds so solid you’re sorry to leave them. She’s also the card of mothers, by blood or otherwise, and of the kind of love that fills your plate without asking if you’re hungry. It can be the best luck in the world. It can also make it hard to breathe.',
    },
    discussionHints: {
      it: [
        'Se chiudi gli occhi e pensi al libro, cosa ti arriva per primo: un odore, un sapore, una temperatura?',
        'Chi si prende cura degli altri in questa storia? E di quella persona, chi si occupa?',
        'In quale casa o luogo del libro passeresti volentieri una settimana? Da quale scapperesti dopo un’ora?',
        'Quale affetto, in questa storia, stringe troppo? Chi lo riceve se ne accorge?',
      ],
      en: [
        'If you close your eyes and think of the book, what comes first: a smell, a taste, a temperature?',
        'Who takes care of other people in this story? And who takes care of them?',
        'Which house or place in the book would you happily spend a week in? Which one would you flee after an hour?',
        'Whose love holds on too tight in this story? Does the person on the receiving end notice?',
      ],
    },
  },
  {
    id: 'classic-04-emperor',
    deckId: 'classic',
    arcanaNumber: 4,
    numeral: 'IV',
    imagePath: './cards/classic/04-emperor.webp',
    accentTheme: 'crimson',
    title: {
      it: 'L’Imperatore',
      en: 'The Emperor',
    },
    visualDescription: {
      it: 'Un sovrano barbuto dallo sguardo fermo assiso su un trono di pietra scolpito con teste d’ariete, avvolto in un mantello cremisi ricamato d’oro con scettro ankh e globo davanti a vette crepuscolari.',
      en: 'A resolute bearded sovereign seated on a stone throne carved with ram heads, draped in an embroidered crimson-and-gold mantle holding an ankh scepter and orb before twilight peaks.',
    },
    keywords: {
      it: ['Potere', 'Architettura', 'Confine', 'Rigidità'],
      en: ['Authority', 'Structure', 'Boundaries', 'Rigidity'],
    },
    literaryDescription: {
      it: 'L’Imperatore siede su un trono di pietra, e basta guardarlo per capire che non è comodo. È la carta di chi comanda: padri, capi, governi, ma anche quelle regole di famiglia che nessuno ha mai scritto e tutti rispettano. Una mano ferma può tenere in piedi una casa quando fuori va tutto storto. Il guaio comincia quando chi comanda non sa più fare altro, e prende per mancanza di rispetto il fatto che gli altri siano cresciuti.',
      en: 'The Emperor’s throne is made of stone, and you can tell at a glance it isn’t comfortable. He’s the card of whoever is in charge: fathers, bosses, governments, but also those family rules nobody ever wrote down and everybody follows. A steady hand can keep a house standing when everything outside is going wrong. The trouble starts when he no longer knows how to do anything else, and takes it as disrespect that other people have grown up.',
    },
    discussionHints: {
      it: [
        'Qual è la regola non scritta che conta di più nel mondo del libro? Come hai capito che c’era?',
        'Chi comanda davvero? È la stessa persona che crede di comandare?',
        'C’è un momento in cui il personaggio più duro si lascia sfuggire qualcosa di fragile? Ti ha fatto cambiare idea su di lui?',
        'Alla fine, chi ha il potere? È cambiato qualcosa o solo la persona seduta sul trono?',
      ],
      en: [
        'What’s the unwritten rule that matters most in the world of this book? How did you work out it was there?',
        'Who’s really in charge? Is it the same person who thinks they are?',
        'Is there a moment when the toughest character lets something fragile slip? Did it change how you saw them?',
        'Who has the power at the end? Has anything changed, or just the person on the throne?',
      ],
    },
  },
  {
    id: 'classic-05-hierophant',
    deckId: 'classic',
    arcanaNumber: 5,
    numeral: 'V',
    imagePath: './cards/classic/05-hierophant.webp',
    accentTheme: 'amber',
    title: {
      it: 'Il Papa',
      en: 'The Hierophant',
    },
    visualDescription: {
      it: 'Un saggio custode canuto sotto l’arco gotico di un’antica biblioteca con rosone stellato, mentre regge chiavi d’oro incrociate e un codice miniato tra candele fluttuanti.',
      en: 'A wise elder keeper beneath a Gothic library arch and starry rose window, holding crossed golden keys and an illuminated codex amidst floating candles.',
    },
    keywords: {
      it: ['Tradizione', 'Canone', 'Maestro', 'Ortodossia'],
      en: ['Tradition', 'Canon', 'Mentorship', 'Orthodoxy'],
    },
    literaryDescription: {
      it: 'Prima che sapessimo leggere, qualcuno ci aveva già spiegato com’è fatto il mondo. Il Papa è la carta di quel qualcuno: la nonna, il prete, la maestra, il libro che in casa non si poteva contraddire. Ha in mano delle chiavi, e può usarle per aprire o per chiudere. Da lui ci arrivano le parole con cui pensiamo, e non è poco. Prima o poi, però, in quasi ogni romanzo qualcuno si gira e gli chiede: “E chi l’ha detto?”.',
      en: 'Before we could read, someone had already told us how the world works. The Hierophant is the card of that someone: the grandmother, the priest, the teacher, the one book in the house you weren’t allowed to argue with. He’s holding keys, and he can use them to open or to lock. The words we think with come to us from him, and that’s no small thing. But sooner or later, in almost every novel, somebody turns around and asks him, “Says who?”',
    },
    discussionHints: {
      it: [
        'Che cosa hanno insegnato da piccoli a questi personaggi? Quanto ci mettono a dubitarne?',
        'Chi fa da maestro in questa storia? Vuole che gli altri imparino o che gli diano ragione?',
        'Cosa succede, nel libro, a chi dice “io no”?',
        'In cosa questo libro segue le regole del suo genere? E dove se ne infischia?',
      ],
      en: [
        'What were these characters taught as children? How long does it take them to doubt it?',
        'Who acts as a teacher in this story? Do they want others to learn, or to agree with them?',
        'What happens, in this book, to people who say “not me”?',
        'Where does this book play by the rules of its genre? And where does it happily ignore them?',
      ],
    },
  },
  {
    id: 'classic-06-lovers',
    deckId: 'classic',
    arcanaNumber: 6,
    numeral: 'VI',
    imagePath: './cards/classic/06-lovers.webp',
    accentTheme: 'amethyst',
    title: {
      it: 'Gli Amanti',
      en: 'The Lovers',
    },
    visualDescription: {
      it: 'Due figure alate si sfiorano le mani sotto un grande sole dorato in un cielo ametista trapunto di stelle, incorniciate da due alberi dai frutti d’oro e rose fiorite.',
      en: 'Two winged figures reach toward each other’s hands beneath a radiant golden sun in a starry amethyst sky, framed by twin golden-fruited trees and blooming roses.',
    },
    keywords: {
      it: ['Affinità', 'Bivio', 'Desiderio', 'Fedeltà'],
      en: ['Affinity', 'Crossroads', 'Desire', 'Allegiance'],
    },
    literaryDescription: {
      it: 'Tutti pensano all’amore, ed è giusto. Però nei Tarocchi di Marsiglia questa carta mostra un ragazzo fermo tra due donne, e il punto è che deve decidere. Gli Amanti parlano dell’incontro che ti manda all’aria i piani, e di quello a cui rinunci per andargli dietro. Vale per una passione, per un’amicizia, per un mestiere. Dire di sì a qualcuno è bellissimo; poi c’è sempre l’altra vita, quella che non hai scelto, e ogni tanto ci ripensi.',
      en: 'Everyone thinks of love, and fair enough. But in the old Marseille decks this card shows a young man standing between two women, and the point is that he has to choose. The Lovers are about the meeting that wrecks your plans, and about what you give up to follow it. It could be a passion, a friendship, a line of work. Saying yes to someone is wonderful; there’s still the other life, the one you didn’t pick, and now and then you think about it.',
    },
    discussionHints: {
      it: [
        'Qual è la coppia più viva del libro? Non dev’essere per forza una coppia d’amore: valgono anche amici, sorelle, rivali.',
        'C’è una scelta dopo la quale non si torna indietro? Tu cosa avresti fatto?',
        'Quale personaggio capisce un altro meglio di quanto l’altro capisca sé stesso?',
        'In quale momento avresti voluto entrare nella pagina e dire “no, lascia perdere”?',
      ],
      en: [
        'Which pair feels most alive in the book? It doesn’t have to be a romance: friends, sisters and rivals count too.',
        'Is there a choice there’s no coming back from? What would you have done?',
        'Which character understands another better than that person understands themselves?',
        'When did you want to step into the page and say “no, don’t do it”?',
      ],
    },
  },
  {
    id: 'classic-07-chariot',
    deckId: 'classic',
    arcanaNumber: 7,
    numeral: 'VII',
    imagePath: './cards/classic/07-chariot.webp',
    accentTheme: 'sapphire',
    title: {
      it: 'Il Carro',
      en: 'The Chariot',
    },
    visualDescription: {
      it: 'Un auriga in armatura blu notte e oro con elmo alato guida un carro dorato sotto un baldacchino di stelle, trainato da due sfingi opposte, una nera d’ossidiana e una bianca di marmo.',
      en: 'A winged-helm charioteer in midnight-and-gold armor steers a gilded chariot under a starry canopy drawn by twin opposing sphinxes, one black obsidian and one white marble.',
    },
    keywords: {
      it: ['Slancio', 'Ambizione', 'Redini', 'Conquista'],
      en: ['Momentum', 'Ambition', 'Harnessed Tension', 'Quest'],
    },
    literaryDescription: {
      it: 'Una sfinge è nera, l’altra è bianca, e di redini non se ne vedono. Per andare avanti, chi guida ha solo la sua testardaggine. A volte basta: è la carta di chi parte dal fondo e ce la fa, e dei libri che finisci alle tre di notte. Però anche Achab aveva una nave, un equipaggio e una gran determinazione. Con il Carro conviene chiedersi chi altro c’è a bordo, e se qualcuno gli ha mai domandato dove voleva andare.',
      en: 'One sphinx is black, the other is white, and there are no reins in sight. All the driver has to go on is stubbornness. Sometimes that’s enough: this is the card of people who start at the bottom and make it, and of books you finish at three in the morning. But Ahab had a ship, a crew and plenty of determination too. With the Chariot it’s worth asking who else is on board, and whether anyone ever checked where they wanted to go.',
    },
    discussionHints: {
      it: [
        'Che cosa vuole più di tutto il protagonista? E cos’altro vuole, che con la prima cosa non va d’accordo?',
        'Di quale personaggio hai ammirato la determinazione, ma solo fino a un certo punto? Qual era il punto?',
        'Dove hai letto di corsa, e dove hai cominciato a contare le pagine che mancavano?',
        'Quello che i personaggi inseguivano valeva la fatica? Loro, alla fine, cosa risponderebbero?',
      ],
      en: [
        'What does the main character want most? And what else do they want that doesn’t fit with it?',
        'Whose determination did you admire, but only up to a point? What was the point?',
        'Where did you race through the pages, and where did you start counting how many were left?',
        'Was the thing the characters were chasing worth the effort? What would they say, at the end?',
      ],
    },
  },
  {
    id: 'classic-08-strength',
    deckId: 'classic',
    arcanaNumber: 8,
    numeral: 'VIII',
    imagePath: './cards/classic/08-strength.webp',
    accentTheme: 'emerald',
    title: {
      it: 'La Forza',
      en: 'Strength',
    },
    visualDescription: {
      it: 'Una giovane donna vestita d’avorio e verde smeraldo, coronata di fiori sotto il segno luminoso dell’infinito, accarezza con calma affettuosa la criniera di un grande leone dorato in un giardino stellato.',
      en: 'A woman in ivory and emerald robes crowned with flowers beneath a glowing infinity sign gently cradles the golden mane of a tranquil lion in a starry floral garden.',
    },
    keywords: {
      it: ['Mitezza', 'Tenacia', 'Istinto', 'Padronanza'],
      en: ['Gentleness', 'Endurance', 'Instinct', 'Quiet Mastery'],
    },
    literaryDescription: {
      it: 'Una donna tiene tra le mani la testa di un leone, e il leone la lascia fare. Niente frusta, niente gabbia. Questa è la forza di chi resta calmo in una stanza dove tutti urlano, di chi assiste un malato per mesi, di chi è furioso e riesce a non prendersela con nessuno. Nei libri fa poco rumore e spesso te ne accorgi tardi. Vale la pena chiedersi anche quanto costa, perché un leone che non ruggisce mai forse non sta tanto bene.',
      en: 'A woman holds a lion’s head in her hands, and the lion lets her. No whip, no cage. This is the strength of someone who stays calm in a room full of shouting, who nurses a sick relative for months, who is furious and manages not to take it out on anyone. In books it makes very little noise, and you often notice it late. It’s worth asking what it costs, too, because a lion that never roars may not be all that well.',
    },
    discussionHints: {
      it: [
        'Qual è il gesto più coraggioso del libro, tra quelli che nessuno nota?',
        'Qual è il “leone” del protagonista: una rabbia, una paura, una voglia? Ci fa amicizia o lo tiene in gabbia?',
        'Chi credevi che sarebbe crollato per primo e invece ha retto?',
        'C’è qualcuno che è stato zitto troppo a lungo? Cosa avresti voluto sentirgli dire?',
      ],
      en: [
        'What’s the bravest thing anyone does in the book that nobody notices?',
        'What’s the main character’s “lion”: an anger, a fear, a hunger? Do they make friends with it or keep it caged?',
        'Who did you expect to fall apart first, and then they held on?',
        'Is there someone who kept quiet for too long? What did you want to hear them say?',
      ],
    },
  },
  {
    id: 'classic-09-hermit',
    deckId: 'classic',
    arcanaNumber: 9,
    numeral: 'IX',
    imagePath: './cards/classic/09-hermit.webp',
    accentTheme: 'sapphire',
    title: {
      it: 'L’Eremita',
      en: 'The Hermit',
    },
    visualDescription: {
      it: 'Un anziano viandante avvolto in un mantello indaco bordato d’oro sosta su un picco innevato nella notte stellata, appoggiato al bastone mentre solleva una lanterna che irradia una stella a sei punte.',
      en: 'An elder cloaked traveler in gold-trimmed indigo stands atop a snowy crag under starry skies, leaning on a wooden staff and raising a lantern glowing with a six-pointed star.',
    },
    keywords: {
      it: ['Raccoglimento', 'Lanterna', 'Estraneità', 'Lucidità'],
      en: ['Solitude', 'Lantern-Light', 'Outsider', 'Discernment'],
    },
    literaryDescription: {
      it: 'A dodici anni Cosimo, il barone rampante di Calvino, sale su un albero e decide di non scendere più. Da lassù vede meglio tutti quanti. L’Eremita è così: si allontana per capire, con una lanterna che illumina giusto il prossimo passo. È anche la carta di chi legge, che per qualche ora sparisce e non risponde al telefono. Solo che in cima fa freddo, e più ci resti, più è difficile ricordarsi come si sta con gli altri.',
      en: 'At twelve, Cosimo in Calvino’s The Baron in the Trees climbs a tree and decides he’s never coming down. From up there he sees everyone more clearly. That’s the Hermit: he steps away in order to understand, with a lantern that lights just the next step. He’s also the card of anyone who reads, who vanishes for a few hours and doesn’t pick up the phone. But it’s cold at the top, and the longer you stay, the harder it is to remember how to be around people.',
    },
    discussionHints: {
      it: [
        'Chi sta per conto suo in questa storia? L’ha scelto o gli è capitato?',
        'Chi guarda gli altri da fuori? Che cosa vede che loro non vedono?',
        'Quando è che un personaggio deve andare avanti senza sapere come finirà? Che cosa lo convince a muoversi?',
        'C’è una frase che ti ha fatto posare il libro per un minuto? Se ti va, leggila agli altri.',
      ],
      en: [
        'Who keeps to themselves in this story? Did they choose it, or did it just happen?',
        'Who’s watching the others from the outside? What do they see that the others don’t?',
        'When does a character have to keep going without knowing how it will turn out? What gets them moving?',
        'Was there a sentence that made you put the book down for a minute? If you feel like it, read it to the group.',
      ],
    },
  },
  {
    id: 'classic-10-wheel-of-fortune',
    deckId: 'classic',
    arcanaNumber: 10,
    numeral: 'X',
    imagePath: './cards/classic/10-wheel-of-fortune.webp',
    accentTheme: 'amber',
    title: {
      it: 'La Ruota della Fortuna',
      en: 'Wheel of Fortune',
    },
    visualDescription: {
      it: 'Un monumentale astrolabio dorato con ingranaggi celesti e fasi lunari ruota tra nubi indaco e ametista, vegliato ai quattro angoli da un angelo, un’aquila, un toro e un leone alati.',
      en: 'A monumental golden clockwork astrolabe wheel ringed with moon phases turns amid indigo and amethyst clouds, watched from the four corners by a winged angel, eagle, bull, and lion.',
    },
    keywords: {
      it: ['Rovescio', 'Contingenza', 'Ciclicità', 'Fato'],
      en: ['Reversal', 'Contingency', 'Cycles', 'Destiny'],
    },
    literaryDescription: {
      it: 'Un treno perso, una telefonata che arriva cinque minuti dopo, una guerra decisa a mille chilometri da casa tua. La Ruota gira, e non ce l’ha con nessuno in particolare. A chi scrive romanzi piace molto, perché basta una spinta e chi stava in alto si ritrova in basso. Fa anche un po’ paura: ci ricorda quanto di quello che siamo dipende da dove siamo nati e da chi abbiamo incontrato. Qualcosa da decidere, però, rimane quasi sempre.',
      en: 'A missed train, a phone call that comes five minutes late, a war decided a thousand miles from your house. The Wheel turns, and it has nothing against anyone in particular. Novelists are fond of it, because one push and whoever was up is suddenly down. It’s a little frightening, too: it reminds us how much of who we are comes down to where we were born and who we happened to meet. There’s almost always something left to decide, though.',
    },
    discussionHints: {
      it: [
        'Qual è la coincidenza che cambia tutto? Se quel giorno fosse andata diversamente, che libro avremmo letto?',
        'Secondo te questi personaggi sarebbero finiti lì comunque, per come sono fatti?',
        'C’è un errore che in questa storia si ripete, magari da una generazione all’altra? Qualcuno riesce a interromperlo?',
        'A quale colpo di scena non hai creduto fino in fondo? Che cosa stonava?',
      ],
      en: [
        'Which coincidence changes everything? If that day had gone differently, what book would we have read?',
        'Do you think these characters would have ended up there anyway, being who they are?',
        'Is there a mistake that keeps repeating in this story, maybe from one generation to the next? Does anyone manage to stop it?',
        'Which twist didn’t you quite believe? What felt off?',
      ],
    },
  },
  {
    id: 'classic-11-justice',
    deckId: 'classic',
    arcanaNumber: 11,
    numeral: 'XI',
    imagePath: './cards/classic/11-justice.webp',
    accentTheme: 'crimson',
    title: {
      it: 'La Giustizia',
      en: 'Justice',
    },
    visualDescription: {
      it: 'Una figura solenne in vesti cremisi e oro siede davanti a drappi viola, impugnando nella destra una spada dritta lucente e nella sinistra una bilancia d’oro in perfetto equilibrio.',
      en: 'A solemn figure in crimson and gold sits before violet drapery, holding an upright gleaming double-edged sword in one hand and finely balanced golden scales in the other.',
    },
    keywords: {
      it: ['Equità', 'Conseguenza', 'Verdetto', 'Zona grigia'],
      en: ['Reckoning', 'Consequence', 'Moral Weight', 'Gray Zones'],
    },
    literaryDescription: {
      it: 'Nei tribunali la Giustizia ha spesso gli occhi bendati. Nei tarocchi ti guarda in faccia. In una mano ha la bilancia e nell’altra la spada, perché prima si pesa, ma poi bisogna decidere. I bei romanzi si fermano volentieri un attimo prima. Ci mostrano che chi ha sbagliato aveva i suoi motivi, che chi ha ragione sa essere crudele, che la legge dice una cosa e lo stomaco un’altra. Poi lasciano a noi il compito scomodo di dire cosa ne pensiamo.',
      en: 'In courthouses, Justice often wears a blindfold. In the tarot she looks you in the face. She has scales in one hand and a sword in the other, because first you weigh things up, but then you have to decide. Good novels like to stop just short of that. They show us that the person in the wrong had reasons, that the person in the right can be cruel, that the law says one thing and your gut says another. Then they leave us the awkward job of saying what we think.',
    },
    discussionHints: {
      it: [
        'Facciamo un processo: quale personaggio mettiamo alla sbarra? E chi di voi lo difende?',
        'Che cosa, nel libro, è del tutto permesso eppure ti è sembrato ingiusto?',
        'Qualcuno paga per una colpa che non è sua? E chi dovrebbe pagare se la cava?',
        'Chi ha scritto il libro sta dalla parte di qualcuno? Da cosa lo capisci?',
      ],
      en: [
        'Let’s hold a trial: which character goes in the dock? And who here will defend them?',
        'What’s perfectly allowed in this book, and still struck you as unfair?',
        'Does anyone pay for something they didn’t do? And does the one who should pay get away with it?',
        'Is the author on somebody’s side? How can you tell?',
      ],
    },
  },
  {
    id: 'classic-12-hanged-man',
    deckId: 'classic',
    arcanaNumber: 12,
    numeral: 'XII',
    imagePath: './cards/classic/12-hanged-man.webp',
    accentTheme: 'sapphire',
    title: {
      it: 'L’Appeso',
      en: 'The Hanged Man',
    },
    visualDescription: {
      it: 'Un giovane dal volto disteso è sospeso per un piede a un ramo fiorito dalle foglie d’oro sopra acque notturne immobili, con il capo circondato da un’aureola radiosa di stelle.',
      en: 'A serene figure hangs upside down by one foot from a golden-leaved bough above mirror-still midnight water, their head haloed in radiant starlight.',
    },
    keywords: {
      it: ['Capovolgimento', 'Attesa', 'Rinuncia', 'Sguardo obliquo'],
      en: ['Inversion', 'Limbo', 'Surrender', 'Shifted Gaze'],
    },
    literaryDescription: {
      it: 'È appeso per un piede e ha la faccia di chi sta bene. Non può andare da nessuna parte, quindi guarda, e da lì il mondo è tutta un’altra cosa. Nella Montagna incantata Hans Castorp va a trovare il cugino in sanatorio per tre settimane e ci resta sette anni. L’Appeso è quel tempo lì: la malattia, l’attesa, la pausa che non avevi chiesto e che ti cambia più di un viaggio. Occhio però a chi ci si accomoda, e del proprio sacrificio fa un mestiere.',
      en: 'He’s hanging by one foot and looks perfectly fine about it. He can’t go anywhere, so he looks, and from there the world is a different place. In The Magic Mountain, Hans Castorp visits his cousin at a sanatorium for three weeks and stays seven years. The Hanged Man is that kind of time: illness, waiting, the pause you never asked for that changes you more than a journey would. Just watch out for people who settle into it, and make a career of their own sacrifice.',
    },
    discussionHints: {
      it: [
        'Quale pagina ti ha costretto a ripensare tutto quello che avevi letto fino a lì?',
        'Se la storia la raccontasse un altro personaggio, chi sceglieresti? Cosa verrebbe fuori?',
        'Quando è che sembra non succedere niente e invece cambia tutto?',
        'Chi si sacrifica nel libro? Qualcuno gliel’aveva chiesto?',
      ],
      en: [
        'Which page made you rethink everything you’d read up to then?',
        'If another character told this story, who would you pick? What would come out?',
        'When does it look as if nothing is happening, and actually everything changes?',
        'Who makes a sacrifice in this book? Had anyone asked them to?',
      ],
    },
  },
  {
    id: 'classic-13-death',
    deckId: 'classic',
    arcanaNumber: 13,
    numeral: 'XIII',
    imagePath: './cards/classic/13-death.webp',
    accentTheme: 'amethyst',
    title: {
      it: 'La Morte',
      en: 'Death',
    },
    visualDescription: {
      it: 'Un cavaliere scheletrico in armatura argento brunito avanza su un destriero bianco in un prato crepuscolare, reggendo uno stendardo con la rosa mistica mentre il sole sorge tra due torri lontane.',
      en: 'A skeletal knight in dark silver armor rides a pale horse across a twilight field, carrying a midnight mystical-rose banner while a golden sun rises between twin distant towers.',
    },
    keywords: {
      it: ['Metamorfosi', 'Congedo', 'Spogliazione', 'Alba'],
      en: ['Metamorphosis', 'Parting', 'Shedding Skin', 'New Dawn'],
    },
    literaryDescription: {
      it: 'È la carta che nessuno vuole pescare, quindi diciamolo subito: quasi mai parla di morire. Guarda in fondo, tra le due torri: sta sorgendo il sole. La Morte è la fine di qualcosa che non si riesce più a tenere in piedi, un matrimonio, un’idea di sé, un’epoca intera. Fa male, inutile girarci intorno. Ma nei romanzi spesso soffre di più chi fa finta di niente, e continua ad apparecchiare per qualcuno che non torna.',
      en: 'It’s the card nobody wants to draw, so let’s say it straight away: it’s hardly ever about dying. Look at the background, between the two towers: the sun is coming up. Death is the end of something that can’t be kept going any longer, a marriage, an idea of yourself, a whole era. It hurts, and there’s no point pretending otherwise. But in novels the ones who suffer most are often those who carry on as if nothing had happened, still setting a place for someone who isn’t coming back.',
    },
    discussionHints: {
      it: [
        'Morti a parte, che cosa finisce per sempre in questo libro?',
        'Chi riesce a lasciar andare e chi no? Tu a chi somigli di più?',
        'Pensa al protagonista della prima pagina e a quello dell’ultima: cosa ha perso per strada? Gli manca?',
        'In fondo alla carta sta sorgendo il sole. C’è qualcosa che comincia, alla fine di questa storia?',
      ],
      en: [
        'Actual deaths aside, what ends for good in this book?',
        'Who manages to let go, and who doesn’t? Which one are you more like?',
        'Think of the main character on the first page and on the last: what did they lose along the way? Do they miss it?',
        'In the background of the card the sun is coming up. Does anything begin at the end of this story?',
      ],
    },
  },
  {
    id: 'classic-14-temperance',
    deckId: 'classic',
    arcanaNumber: 14,
    numeral: 'XIV',
    imagePath: './cards/classic/14-temperance.webp',
    accentTheme: 'emerald',
    title: {
      it: 'La Temperanza',
      en: 'Temperance',
    },
    visualDescription: {
      it: 'Un angelo alato in tunica avorio e smeraldo posa un piede sulla riva fiorita di iris e l’altro nell’acqua calma di ninfee, travasando un filo luminoso d’acqua stellare tra due coppe.',
      en: 'A winged angel in ivory and emerald stands with one foot on an iris-lined bank and one in a waterlily pond, pouring a luminous stream of starlight between two chalices.',
    },
    keywords: {
      it: ['Alchimia', 'Misura', 'Traduzione', 'Ponte'],
      en: ['Alchemy', 'Equilibrium', 'Bridge-Building', 'Modulation'],
    },
    literaryDescription: {
      it: 'L’angelo versa l’acqua da una coppa all’altra, un piede a terra e uno nello stagno, e non ha nessuna fretta. La Temperanza è la pazienza di mescolare cose che da sole non andrebbero d’accordo. La trovi nei libri che ti fanno ridere a un funerale, e in quella persona che in ogni famiglia spiega gli uni agli altri, perché qualcuno deve pur farlo. È un lavoro prezioso, e di solito nessuno ringrazia. Ogni tanto, però, a forza di tenere tutti buoni, nessuno sa più cosa pensi tu.',
      en: 'The angel pours water from one cup to the other, one foot on land and one in the pond, in no hurry at all. Temperance is the patience to mix things that wouldn’t get along by themselves. You find it in books that make you laugh at a funeral, and in that one person in every family who explains the others to each other, because somebody has to. It’s precious work, and usually nobody says thank you. Sometimes, though, you keep the peace so well that no one knows what you think anymore.',
    },
    discussionHints: {
      it: [
        'Quale scena ti ha fatto ridere e stare male allo stesso tempo?',
        'Chi fa da ponte tra persone che altrimenti non si parlerebbero? E chi glielo fa fare?',
        'Che cosa si aggiusta piano piano, senza che nessuno faccia un gran discorso?',
        'C’è un litigio che andava fatto e che tutti hanno evitato?',
      ],
      en: [
        'Which scene made you laugh and feel terrible at the same time?',
        'Who’s the bridge between people who otherwise wouldn’t speak? And why do they bother?',
        'What gets mended little by little, without anyone making a big speech?',
        'Is there an argument that needed to happen and that everybody avoided?',
      ],
    },
  },
  {
    id: 'classic-15-devil',
    deckId: 'classic',
    arcanaNumber: 15,
    numeral: 'XV',
    imagePath: './cards/classic/15-devil.webp',
    accentTheme: 'crimson',
    title: {
      it: 'Il Diavolo',
      en: 'The Devil',
    },
    visualDescription: {
      it: 'Una figura magnetica d’ossidiana dalle grandi ali notturne e corna dorate siede su un piedistallo cremisi tra bracieri accesi, avvolta da catene d’oro allentate sotto un astro capovolto.',
      en: 'A magnetic horned obsidian figure with sweeping dark wings sits atop a crimson pedestal amid glowing braziers, draped in loose golden chains beneath an inverted star.',
    },
    keywords: {
      it: ['Ossessione', 'Catene', 'Ombra', 'Complicità'],
      en: ['Obsession', 'Golden Chains', 'Shadow', 'Complicity'],
    },
    literaryDescription: {
      it: 'Nella versione più famosa di questa carta, ai piedi del Diavolo ci sono due persone incatenate, e gli anelli che hanno al collo sono così larghi che potrebbero sfilarseli. Non lo fanno. Il Diavolo è tutto quello da cui potremmo andarcene e non ce ne andiamo: l’amore sbagliato, i soldi, il bisogno di avere ragione. Ed è di ottima compagnia, questo è il problema. Dal Paradiso perduto in poi ha spesso le battute migliori, e noi, zitti zitti, voltiamo pagina per vedere cosa combina.',
      en: 'In the best-known version of this card, two people stand chained at the Devil’s feet, and the loops around their necks are so loose they could lift them off. They don’t. The Devil is everything we could walk away from and don’t: the wrong lover, money, the need to be right. And he’s excellent company, which is the problem. Ever since Paradise Lost he’s tended to get the best lines, and we quietly turn the page to see what he’ll do next.',
    },
    discussionHints: {
      it: [
        'Da cosa potrebbe liberarsi un personaggio, se solo volesse? Perché non lo fa?',
        'Quale compromesso all’inizio sembrava piccolo? Quanto è costato, alla fine?',
        'Siamo sinceri: quale personaggio discutibile ti è piaciuto più di quelli per bene?',
        'C’è qualcosa che ti ha messo a disagio perché un po’ ti ci riconosci? (Si può anche passare il turno.)',
      ],
      en: [
        'What could a character break free from, if they only wanted to? Why don’t they?',
        'Which compromise looked small at first? What did it cost in the end?',
        'Let’s be honest: which dubious character did you like more than the decent ones?',
        'Did anything make you uncomfortable because you recognized a bit of yourself in it? (You’re allowed to pass.)',
      ],
    },
  },
  {
    id: 'classic-16-tower',
    deckId: 'classic',
    arcanaNumber: 16,
    numeral: 'XVI',
    imagePath: './cards/classic/16-tower.webp',
    accentTheme: 'crimson',
    title: {
      it: 'La Torre',
      en: 'The Tower',
    },
    visualDescription: {
      it: 'Un’alta torre gotica su uno sperone roccioso battuto dal mare in tempesta viene squarciata in cima da una folgore d’oro che ne fa saltare la corona tra scintille e finestre incandescenti.',
      en: 'A Gothic stone tower on a storm-lashed sea cliff is struck at its summit by a brilliant bolt of golden lightning, blasting off its gilded crown amid sparks and glowing windows.',
    },
    keywords: {
      it: ['Deflagrazione', 'Smascheramento', 'Vertigine', 'Liberazione'],
      en: ['Rupture', 'Unmasking', 'Shockwave', 'Liberation'],
    },
    literaryDescription: {
      it: 'Di solito le crepe c’erano già. Il fulmine dura un secondo, ma la Torre veniva su storta da anni: un segreto di famiglia, un matrimonio di facciata, una bugia detta a fin di bene e mai più corretta. È la scena in cui qualcuno trova la lettera, o dice la frase sbagliata davanti a tutti, e non si può più tornare a prima. È terribile. Però la mattina dopo si vede il cielo, e a qualcuno scappa perfino un sospiro di sollievo.',
      en: 'Usually the cracks were already there. The lightning lasts a second, but the Tower had been going up crooked for years: a family secret, a marriage kept up for show, a kind lie nobody ever got around to correcting. It’s the scene where somebody finds the letter, or says the wrong thing in front of everyone, and there’s no going back to before. It’s awful. But the next morning you can see the sky, and somebody even lets out a sigh of relief.',
    },
    discussionHints: {
      it: [
        'Qual è la scena in cui crolla tutto? Te l’aspettavi?',
        'Prima del disastro c’erano già delle crepe? Chi le aveva viste e ha fatto finta di niente?',
        'Chi ti ha sorpreso nel momento peggiore, nel bene o nel male?',
        'A chi, sotto sotto, ha fatto bene che andasse tutto in pezzi?',
      ],
      en: [
        'Which is the scene where it all comes down? Did you see it coming?',
        'Were there cracks before the disaster? Who had seen them and pretended not to?',
        'Who surprised you at the worst moment, for better or worse?',
        'Who was secretly better off once everything fell to pieces?',
      ],
    },
  },
  {
    id: 'classic-17-star',
    deckId: 'classic',
    arcanaNumber: 17,
    numeral: 'XVII',
    imagePath: './cards/classic/17-star.webp',
    accentTheme: 'celestial',
    title: {
      it: 'La Stella',
      en: 'The Star',
    },
    visualDescription: {
      it: 'Una figura inginocchiata senza difese accanto a uno specchio d’acqua notturno versa luce liquida da due anfore d’oro sulla terra e nello stagno, sotto un grande astro a otto punte.',
      en: 'An unguarded kneeling figure beside a midnight pool pours luminous water from two golden amphorae onto earth and pond beneath a radiant eight-pointed star.',
    },
    keywords: {
      it: ['Tregua', 'Fiducia', 'Riparazione', 'Orizzonte'],
      en: ['Grace', 'Vulnerability', 'Repair', 'North Star'],
    },
    literaryDescription: {
      it: 'Nel mazzo viene subito dopo la Torre, e si vede. È notte, una donna è in ginocchio vicino all’acqua e versa quello che ha, un po’ nello stagno e un po’ per terra. Nessuno le ha promesso che servirà. La Stella è la speranza di chi sa com’è andata e ci prova lo stesso: il primo caffè dopo un funerale, una gentilezza da chi meno te l’aspettavi. Ha un difetto solo. Le stelle sono lontane, e c’è chi passa la vita a guardarle per non guardarsi intorno.',
      en: 'In the deck she comes right after the Tower, and it shows. It’s night, a woman is kneeling by the water, pouring out what she has, some into the pool and some onto the ground. Nobody has promised her it will help. The Star is the hope of people who know how things went and try anyway: the first coffee after a funeral, a kindness from the last person you expected. She has just one flaw. Stars are a long way off, and some people spend their lives looking up so they don’t have to look around.',
    },
    discussionHints: {
      it: [
        'In quale pagina hai finalmente tirato il fiato?',
        'Quale gesto gentile ti è rimasto in mente? Perché proprio quello?',
        'La speranza che c’è nel libro ti ha convinto o ti è sembrata una consolazione facile?',
        'Che cosa tiene in piedi il protagonista quando va tutto male? È una cosa vera o se la racconta?',
      ],
      en: [
        'On which page did you finally breathe out?',
        'Which act of kindness stayed with you? Why that one?',
        'Did the hope in this book convince you, or did it feel like easy comfort?',
        'What keeps the main character going when everything is going wrong? Is it real, or something they tell themselves?',
      ],
    },
  },
  {
    id: 'classic-18-moon',
    deckId: 'classic',
    arcanaNumber: 18,
    numeral: 'XVIII',
    imagePath: './cards/classic/18-moon.webp',
    accentTheme: 'sapphire',
    title: {
      it: 'La Luna',
      en: 'The Moon',
    },
    visualDescription: {
      it: 'Una grande luna dorata dal profilo enigmatico splende sopra un sentiero argenteo che si snoda tra due torri di pietra, pini avvolti nella foschia e acque scure increspate.',
      en: 'A golden moon with an enigmatic crescent profile glows above a silver path winding between twin stone towers, misty pines, and dark rippling waters.',
    },
    keywords: {
      it: ['Inquietudine', 'Miraggio', 'Memoria', 'Inconscio'],
      en: ['Uncanny', 'Unreliable Memory', 'Reverie', 'Mirage'],
    },
    literaryDescription: {
      it: 'Di notte una sedia piena di vestiti sembra una persona. La Luna è la carta di quell’attimo, prima di accendere la luce. Nei libri è chi racconta e forse mente, chi ricorda e forse inventa. Sui fantasmi di Giro di vite si litiga da più di un secolo: ci sono davvero o se li immagina l’istitutrice? Il libro non lo dice, e fa bene. A volte il dubbio è la parte migliore di una storia. A volte è solo una nostra paura che ha trovato una forma.',
      en: 'In the dark, a chair piled with clothes looks like a person. The Moon is the card of that moment, before you switch on the light. In books it’s the narrator who may be lying, the memory that may be made up. People have been arguing about the ghosts in The Turn of the Screw for more than a century: are they really there, or does the governess imagine them? The book doesn’t say, and it’s right not to. Sometimes the doubt is the best part of a story. Sometimes it’s just a fear of ours that has found itself a shape.',
    },
    discussionHints: {
      it: [
        'Ti fidi di chi racconta? C’è stato un momento in cui hai smesso?',
        'Quale scena sembra un sogno, magari un brutto sogno?',
        'Di che cosa ha paura il protagonista senza ammetterlo? Cosa gli fa fare quella paura?',
        'Quale scena, secondo te, gli altri hanno letto in modo diverso dal tuo? Chiediglielo.',
      ],
      en: [
        'Do you trust whoever is telling the story? Was there a moment when you stopped?',
        'Which scene feels like a dream, maybe a bad one?',
        'What is the main character afraid of without admitting it? What does that fear make them do?',
        'Which scene do you suspect the others read differently from you? Ask them.',
      ],
    },
  },
  {
    id: 'classic-19-sun',
    deckId: 'classic',
    arcanaNumber: 19,
    numeral: 'XIX',
    imagePath: './cards/classic/19-sun.webp',
    accentTheme: 'amber',
    title: {
      it: 'Il Sole',
      en: 'The Sun',
    },
    visualDescription: {
      it: 'Un radioso sole dorato dai raggi ondulati illumina un giardino cinto da mura colmo di alti girasoli, farfalle gioiello e un cavallo bianco che balza libero sotto un cielo cobalto.',
      en: 'A radiant golden sun with undulating rays illuminates a walled garden filled with tall sunflowers, jewel-toned butterflies, and a leaping white horse beneath a cobalt sky.',
    },
    keywords: {
      it: ['Disvelamento', 'Pienezza', 'Candore', 'Vitalità'],
      en: ['Illumination', 'Vitality', 'Candor', 'Unmasked Joy'],
    },
    literaryDescription: {
      it: 'Una carta facile, per una volta: un cavallo, i girasoli, una giornata di sole. Eppure la felicità è difficilissima da scrivere, e quando in un libro funziona te la ricordi per anni. Due che ridono fino alle lacrime, un’estate, una verità detta così com’è senza che caschi il mondo. Certo, a mezzogiorno si vede tutto, anche quello che qualcuno preferiva tenere all’ombra, e non tutti fanno una bella figura in piena luce.',
      en: 'An easy card, for once: a horse, sunflowers, a bright day. And yet happiness is terribly hard to write, and when a book gets it right you remember it for years. Two people laughing until they cry, a summer, a truth told plainly without the sky falling in. Of course, at noon you can see everything, including what somebody would rather have kept in the shade, and not everyone looks good in full light.',
    },
    discussionHints: {
      it: [
        'Quale pagina ti ha fatto ridere, o almeno sorridere sul serio?',
        'Con quale personaggio passeresti volentieri una giornata? Cosa fareste?',
        'Quando la verità viene fuori, chi sta meglio? E chi sta peggio?',
        'Lasciamo stare le critiche per un minuto: che cosa ti è piaciuto e basta?',
      ],
      en: [
        'Which page made you laugh, or at least properly smile?',
        'Which character would you happily spend a day with? What would you do?',
        'When the truth comes out, who’s better off? And who’s worse off?',
        'Let’s drop the criticism for a minute: what did you just plain enjoy?',
      ],
    },
  },
  {
    id: 'classic-20-judgement',
    deckId: 'classic',
    arcanaNumber: 20,
    numeral: 'XX',
    imagePath: './cards/classic/20-judgement.webp',
    accentTheme: 'celestial',
    title: {
      it: 'Il Giudizio',
      en: 'Judgement',
    },
    visualDescription: {
      it: 'Un angelo dalle grandi ali candide squarcia le nubi indaco suonando una tromba d’oro con stendardo cremisi, mentre figure in attesa levano le braccia da piccole barche su un mare all’alba.',
      en: 'A white-winged angel parts indigo clouds sounding a golden trumpet draped in a crimson banner, as figures raise outstretched arms from small wooden boats upon dawn-lit waters.',
    },
    keywords: {
      it: ['Risveglio', 'Vocazione', 'Redenzione', 'Resa dei conti'],
      en: ['Awakening', 'Vocation', 'Redemption', 'Reckoning'],
    },
    literaryDescription: {
      it: 'A Scrooge servono quattro fantasmi, contando Marley, per capire una cosa che tutti intorno a lui sapevano già. Il Giudizio è quella notte lì. Suona una tromba, e quello che avevi messo via torna a galla: una persona trattata male, una lettera mai spedita, la vita che avevi detto che avresti fatto. Nessuno ti condanna, ma una risposta la devi dare. C’è chi si alza e va a chiedere scusa, e c’è chi si gira dall’altra parte e si rimette a dormire.',
      en: 'It takes four ghosts, counting Marley, for Scrooge to understand something everyone around him already knew. Judgement is that night. A trumpet sounds, and whatever you’d put away comes back up: someone you treated badly, a letter you never sent, the life you said you were going to live. Nobody is sentencing you, but you do have to give an answer. Some people get up and go and apologize. Others roll over and go back to sleep.',
    },
    discussionHints: {
      it: [
        'Chi apre gli occhi, in questa storia? Che cosa ci è voluto?',
        'Che cosa, nel libro, non viene perdonato? Tu lo perdoneresti?',
        'Chi dovrebbe chiedere scusa e non lo fa mai?',
        'Il libro ti ha fatto pensare a qualcosa che rimandi da un po’? (Non serve dire cosa.)',
      ],
      en: [
        'Whose eyes get opened in this story? What did it take?',
        'What goes unforgiven in this book? Would you forgive it?',
        'Who ought to apologize and never does?',
        'Did the book remind you of something you’ve been putting off? (You don’t have to say what.)',
      ],
    },
  },
  {
    id: 'classic-21-world',
    deckId: 'classic',
    arcanaNumber: 21,
    numeral: 'XXI',
    imagePath: './cards/classic/21-world.webp',
    accentTheme: 'emerald',
    title: {
      it: 'Il Mondo',
      en: 'The World',
    },
    visualDescription: {
      it: 'Una figura danzante avvolta in seta ametista regge due bacchette di luce stellare dentro una ghirlanda ovale d’alloro e fiori, circondata ai quattro angoli da angelo, aquila, toro e leone alati.',
      en: 'A dancing figure draped in amethyst silk holds two starlight wands within an oval laurel-and-blossom wreath, framed at the four corners by a winged angel, eagle, bull, and lion.',
    },
    keywords: {
      it: ['Compimento', 'Cosmo', 'Risonanza', 'Ritorno'],
      en: ['Wholeness', 'Cosmos', 'Afterglow', 'Full Circle'],
    },
    literaryDescription: {
      it: 'Il mazzo comincia con un ragazzo sull’orlo di un burrone e finisce con una donna che balla. In mezzo è successo di tutto. Il Mondo è l’ultima pagina: chiudi il libro, lo tieni in mano ancora un momento, e la tua stanza ti sembra un po’ strana. Ci sono finali che mettono a posto ogni cosa e finali che ti lasciano a fissare il muro. E ci sono libri che credevi di aver finito, e una settimana dopo stai ancora discutendo con un personaggio.',
      en: 'The deck starts with a boy at the edge of a cliff and ends with a woman dancing. A lot has happened in between. The World is the last page: you close the book, hold on to it a moment longer, and your own room looks slightly strange. Some endings put everything in its place, and some leave you staring at the wall. And then there are the books you thought you’d finished, and a week later you’re still arguing with one of the characters.',
    },
    discussionHints: {
      it: [
        'Ti è piaciuto come finisce? Se potessi cambiare l’ultima pagina, lo faresti?',
        'Se potessi portarti via un solo oggetto da questo libro, quale ti metteresti in tasca?',
        'Quale altro libro, film o canzone metteresti accanto a questo?',
        'A chi regaleresti questo libro? E a chi proprio no?',
      ],
      en: [
        'Did you like the way it ends? If you could change the last page, would you?',
        'If you could take one object home from this book, what would you put in your pocket?',
        'What other book, film or song would you put next to this one?',
        'Who would you give this book to? And who definitely not?',
      ],
    },
  },
] as const;
