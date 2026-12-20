import type { CardId, TarotCard } from '../domain/types';

export const CARD_BACK_IMAGE_PATH = './cards/card-back.webp';

export const TAROT_DECK: readonly TarotCard[] = [
  {
    id: '00-fool',
    arcanaNumber: 0,
    numeral: '0',
    imagePath: './cards/00-fool.webp',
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
      it: 'Il Matto è l’energia pura dell’incipit: l’istante sospeso sull’orlo del precipizio in cui un personaggio – e con lui chi legge – lascia la riva del noto con un bagaglio leggerissimo. Senza questa disponibilità allo stupore e all’errore nessuna storia potrebbe mai mettersi in cammino; eppure quello sguardo rivolto al cielo sfiora sempre il baratro dell’ingenuità, della fuga dalle responsabilità o del pericolo sottovalutato.',
      en: 'The Fool is the pure electricity of an opening chapter: that suspended heartbeat at the cliff’s edge when a character—and the reader beside them—steps beyond familiar ground carrying almost nothing. Without this appetite for wonder and misstep, no story could ever leave port; yet eyes fixed on the stars always skirt the precipice of naivety, escapism, or unseen danger.',
    },
    discussionHints: {
      it: [
        'Qual è il vero “passo sull’orlo della scogliera” che mette in moto il libro, e chi lo compie sapeva davvero cosa stava rischiando?',
        'C’è un personaggio la cui apparente ingenuità o leggerezza si rivela una bussola più lucida della prudenza degli altri?',
        'Chi svolge il ruolo del piccolo cane bianco accanto al protagonista: una voce istintiva che prova ad avvertirlo o che lo accompagna comunque nel salto?',
        'Ripensando alle prime pagine, con quali aspettative eri partito e in quale punto il libro ti ha portato altrove rispetto a ciò che immaginavi?',
      ],
      en: [
        'What is the true “step off the cliff” that sets this book in motion, and did the person taking it grasp what was actually at stake?',
        'Does any character’s apparent naivety or unguardedness prove wiser than everyone else’s caution?',
        'Who plays the role of the leaping white dog at the protagonist’s heels—an instinctive voice trying to warn them, or a loyal companion into folly?',
        'Looking back at the opening pages, what expectations did you pack at the start, and where did the book carry you somewhere wholly unexpected?',
      ],
    },
  },
  {
    id: '01-magician',
    arcanaNumber: 1,
    numeral: 'I',
    imagePath: './cards/01-magician.webp',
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
      it: 'Sul tavolo del Mago sono già disposti tutti gli elementi del racconto: parola, desiderio, calcolo e materia. È l’archetipo dell’artefice – il personaggio che plasma la realtà con il carisma e l’astuzia, ma anche lo scrittore stesso che governa il patto finzionale. La sua zona d’ombra è sottilissima: il confine dove il talento diventa prestigio, manipolazione o menzogna così ben raccontata da sembrare vera.',
      en: 'Laid out on the Magician’s altar are every raw element of story: language, desire, intellect, and matter. This is the archetype of the maker—the character who bends reality through wit and charisma, and the author orchestrating narrative spellwork. Its shadow lies along a razor’s edge, where mastery slips into sleight of hand, manipulation, or a lie told so persuasively it passes for truth.',
    },
    discussionHints: {
      it: [
        'Chi è il vero regista occulto degli eventi nel libro, e usa il proprio ingegno per costruire o per manovrare gli altri?',
        'C’è una bugia, una messa in scena o una storia inventata da un personaggio che finisce per diventare più potente della realtà?',
        'Guardando al mestiere dell’autore – lingua, struttura, punto di vista – quale “incantesimo” narrativo ti ha conquistato e dove hai invece intravisto il trucco?',
        'Quale personaggio aveva già davanti a sé tutti gli strumenti per salvarsi o cambiare rotta, ma non ha saputo riconoscerli in tempo?',
      ],
      en: [
        'Who is the true behind-the-scenes architect of events in this book, and do they use their wit to create or to manipulate?',
        'Where does a fabricated story, performance, or half-truth spun by a character end up wielding more power than the facts?',
        'Looking at the author’s craft—voice, structure, pacing—what narrative spell completely worked on you, and where did you catch sight of the strings?',
        'Which character already had every tool they needed right on the table in front of them, yet failed to recognize it in time?',
      ],
    },
  },
  {
    id: '02-high-priestess',
    arcanaNumber: 2,
    numeral: 'II',
    imagePath: './cards/02-high-priestess.webp',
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
      it: 'Seduta davanti al velo con un libro socchiuso tra le mani, la Papessa governa tutto ciò che un testo sceglie di tacere. Abita le ellissi, i silenzi carichi di tensione nei dialoghi, i segreti custoditi per proteggere o per escludere. Quando illumina la lettura regala profondità e risonanza interiore; quando si incupisce diventa omissione colpevole, incomunicabilità o verità trattenuta finché non ferisce.',
      en: 'Seated before a veil with a half-concealed book in her lap, the High Priestess presides over everything a text refuses to say out loud. She inhabits ellipses, charged pauses in dialogue, and secrets kept either to shelter or to exclude. At her brightest she grants a novel haunting interiority; in shadow she turns into corrosive silence, estrangement, or knowledge withheld until it wounds.',
    },
    discussionHints: {
      it: [
        'Dove si annida il non detto più denso del libro, e quanto pesa ciò che i personaggi tacciono rispetto a ciò che si dicono apertamente?',
        'C’è un presagio, un dettaglio marginale o un simbolo ricorrente che all’inizio sembrava innocuo e a fine lettura ha cambiato significato?',
        'Chi custodisce un segreto nella storia lo fa per saggezza e protezione, oppure per paura e desiderio di potere sugli altri?',
        'L’autore lascia qualche interrogativo volutamente irrisolto dietro il velo: quell’ambiguità ti è sembrata fertile o elusiva?',
      ],
      en: [
        'Where does the heaviest silence sit in this book, and how much more weight carries in what characters withhold than in what they say?',
        'Which quiet omen, small detail, or recurring motif seemed minor early on only to unlock its real meaning once you finished?',
        'When a character keeps a crucial secret here, is it an act of protection and wisdom, or of fear and control?',
        'Where does the author deliberately leave questions behind the veil—and did that ambiguity enrich the book or leave you unsatisfied?',
      ],
    },
  },
  {
    id: '03-empress',
    arcanaNumber: 3,
    numeral: 'III',
    imagePath: './cards/03-empress.webp',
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
      it: 'L’Imperatrice è la carne viva della pagina: i profumi, i paesaggi, le stanze, il cibo, i corpi e i legami di cura che rendono un mondo inventato abitabile coi cinque sensi. Parla di creazione, accoglienza e desiderio vitale, ma conosce anche il rovescio oscuro del giardino: l’affetto che trattiene invece di liberare, l’abbondanza che impigrisce o la natura indifferente che reclama i propri spazi.',
      en: 'The Empress is the living, breathing texture of the page: scents, weather, rooms, meals, bodies, and bonds of care that make a fictional world tangible to the senses. She embodies generativity, warmth, and appetite for life, yet knows the garden’s overgrown shadow too—devotion that cages rather than frees, lushness tilting into decadence, or nature reclaiming human designs.',
    },
    discussionHints: {
      it: [
        'Quale scena, luogo o dettaglio sensoriale – un pasto, una casa, una stagione, un paesaggio – ti è rimasto addosso in modo quasi fisico?',
        'Come viene raccontato il prendersi cura degli altri nel libro: genera libertà e fioritura, oppure nasconde possesso e dipendenza?',
        'Se l’ambientazione naturale o domestica del romanzo fosse un personaggio a tutti gli effetti, che temperamento avrebbe?',
        'Dove esplode la fame di vita dei personaggi, e dove invece il troppo pieno – di emozioni, beni o aspettative – diventa una gabbia?',
      ],
      en: [
        'Which sensory moment—a meal, room, change of weather, or landscape—lingered with you almost physically after reading?',
        'How is caregiving portrayed in the story: does it nourish independence, or quietly entangle people in obligation and control?',
        'If the book’s physical setting or natural world were a character at the table, what temperament would it have?',
        'Where do characters show a fierce appetite for life, and where does abundance or comfort begin to suffocate them?',
      ],
    },
  },
  {
    id: '04-emperor',
    arcanaNumber: 4,
    numeral: 'IV',
    imagePath: './cards/04-emperor.webp',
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
      it: 'Sul suo trono di pietra l’Imperatore traccia confini, fonda città e stabilisce gerarchie. Nei libri prende il volto dei padri, delle istituzioni, delle leggi scritte e dei codici sociali non scritti che tengono insieme – o schiacciano – una comunità. La sua grandezza sta nel farsi argine contro il caos; la sua tragedia nasce quando l’armatura non si toglie più e l’ordine si muta in controllo sterile, durezza o paura della fragilità.',
      en: 'From his carved stone throne, the Emperor draws borders, builds institutions, and enforces hierarchy. In literature he wears the face of fathers, rulers, Empires, and unspoken social codes that hold a world together—or crush those inside it. His virtue is shelter and steadiness against chaos; his tragedy begins when armor fused to skin turns stewardship into tyranny and dread of vulnerability.',
    },
    discussionHints: {
      it: [
        'Quali regole – familiari, politiche, economiche o sociali – governano davvero il mondo del libro, e chi paga il prezzo della loro tenuta?',
        'Chi detiene l’autorità nella storia agisce per proteggere qualcosa di fragile o per terrore di perdere il proprio trono?',
        'Quale crepa di vulnerabilità umana si apre sotto la corazza del personaggio più rigido o potente del romanzo?',
        'Arrivati all’ultima pagina, l’ordine che reggeva quel mondo è stato scardinato, riformato o si è richiuso identico a prima?',
      ],
      en: [
        'What rules—familial, political, economic, or social—actually govern this book’s world, and who pays the price to keep them standing?',
        'Does the story’s primary authority figure rule out of genuine responsibility, or out of terror at losing command?',
        'Where does a crack of raw human vulnerability show beneath the armor of the book’s sternest or most powerful character?',
        'By the final page, has the ruling order been dismantled, reshaped, or simply restored under a new name?',
      ],
    },
  },
  {
    id: '05-hierophant',
    arcanaNumber: 5,
    numeral: 'V',
    imagePath: './cards/05-hierophant.webp',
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
      it: 'Custode delle chiavi e dei manoscritti, il Papa presiede alla trasmissione del senso: la lingua madre, i riti condivisi, i maestri, la memoria culturale e i racconti in cui una comunità si riconosce. Ogni romanzo dialoga con lui, perché interroga ciò che ereditiamo prima ancora di scegliere: un patrimonio che può darci radici e orientamento, oppure irrigidirsi in conformismo, ipocrisia e dogma da dissacrare.',
      en: 'Keeper of crossed keys and illuminated manuscripts, the Hierophant presides over inherited meaning: mother tongues, shared rituals, mentors, and the stories a community tells to define who belongs. Every book wrestles with this card by testing what we inherit before we choose—a lineage that can ground and guide, or calcify into conformity, hypocrisy, and dogma begging for heresy.',
    },
    discussionHints: {
      it: [
        'Quale eredità culturale, familiare o morale pesa sulle spalle dei personaggi come un testo sacro difficile da contraddire?',
        'C’è un maestro, un anziano o un modello nel libro: consegna davvero le chiavi per capire il mondo o chiede soltanto obbedienza?',
        'Quanto costa, dentro questa storia, dire di no al coro e rompere il conformismo del proprio ambiente?',
        'Allargando lo sguardo fuori dalla trama, il libro rispetta le convenzioni del suo genere letterario o si diverte a trasgredirle?',
      ],
      en: [
        'What cultural, familial, or moral inheritance rests on the characters like scripture they are afraid to question?',
        'Look at the mentors, elders, or role models in the story: do they hand over real keys to understanding, or demand obedience?',
        'What is the social price, inside this book’s community, of heresy—of refusing to recite the expected script?',
        'Stepping back to literary tradition, does the author honor the conventions of their genre or subvert them from within?',
      ],
    },
  },
  {
    id: '06-lovers',
    arcanaNumber: 6,
    numeral: 'VI',
    imagePath: './cards/06-lovers.webp',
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
      it: 'Nelle antiche stese gli Amanti non parlano soltanto d’amore, ma dell’istante irreversibile della scelta: dire “sì” a una persona, a una vocazione o a una verità significa sempre lasciare un’altra vita non vissuta. Nei romanzi accendono la chimica degli incontri che ci trasformano, le amicizie elettive e le alleanze impreviste, insieme al tormento delle fedeltà divise e delle promesse che mettono a nudo chi siamo.',
      en: 'In classic tarot lore, the Lovers speak not merely of romance, but of the irreversible crossroads of choice: saying “yes” to one person, calling, or truth always leaves an unlived life behind. In fiction, they ignite the chemistry of encounters that remake us—loves, fierce friendships, unlikely alliances—alongside the ache of divided loyalties and desires that strip away pretense.',
    },
    discussionHints: {
      it: [
        'Quale legame del libro – d’amore, d’amicizia, di sangue o persino di rivalità – ti è sembrato più vivo, elettrico e carico di verità?',
        'Davanti a quale bivio un personaggio capisce che non può più tenere il piede in due staffe, e cosa sacrifica scegliendo?',
        'Due personaggi nella storia funzionano come specchi opposti: cosa vede ciascuno nell’altro che da solo non riusciva ad ammettere?',
        'Ti sei sentito complice delle scelte dettate dal desiderio in questo libro, oppure c’è stato un momento in cui avresti voluto fermarli?',
      ],
      en: [
        'Which bond in the book—romantic, platonic, familial, or even rivalrous—felt most charged with life and emotional truth?',
        'At what crossroads does a character realize they can no longer keep two worlds intact, and what must they surrender to choose?',
        'Which pair of characters act as mirrors for each other, revealing truths neither could admit alone?',
        'Did you find yourself rooting for the heart-driven choices in this story, or wanting to shake a character awake?',
      ],
    },
  },
  {
    id: '07-chariot',
    arcanaNumber: 7,
    numeral: 'VII',
    imagePath: './cards/07-chariot.webp',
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
      it: 'Trainato da due sfingi di colore opposto senza briglie visibili, il Carro avanza solo finché chi lo guida riesce a tenere insieme spinte contrarie con la pura forza dell’intento. È il motore epico della trama: il viaggio, l’ascesa, l’ambizione che non accetta soste. Ma la sua corsa solleva sempre una domanda tagliente: dove sta andando davvero tutta quella velocità, e chi rimane schiacciato lungo la strada?',
      en: 'Drawn by twin black-and-white sphinxes with no iron reins, the Chariot moves forward only so long as its driver holds opposing impulses together through sheer force of will. It is narrative propulsion itself—the quest, the climb, the refusal to yield. Yet every headlong ride raises a sharp question: is the driver steering the chariot or driven by it, and what gets overrun along the road?',
    },
    discussionHints: {
      it: [
        'Quali due spinte contraddittorie – come la sfinge bianca e quella nera – tirano il protagonista in direzioni opposte mentre cerca di avanzare?',
        'Dove finisce la determinazione ammirevole di un personaggio e dove comincia l’ossessione che non guarda in faccia nessuno?',
        'Parlando di ritmo narrativo: la corsa del libro ti ha trascinato a bordo fin dall’inizio o ha avuto tratti troppo frenetici o troppo lenti?',
        'La vittoria o il traguardo inseguito dai personaggi valeva davvero il prezzo del viaggio per arrivarci?',
      ],
      en: [
        'What two contradictory drives—like the black and white sphinxes—pull the protagonist in opposite directions even as they push ahead?',
        'Where does admirable resolve in this story cross the line into blind obsession or collateral damage?',
        'How did the narrative momentum feel to you as a reader—an irresistible ride, or stretches where the wheels spun too fast or too slow?',
        'Was the destination or victory the characters chased actually worth what the journey cost them?',
      ],
    },
  },
  {
    id: '08-strength',
    arcanaNumber: 8,
    numeral: 'VIII',
    imagePath: './cards/08-strength.webp',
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
      it: 'Nessuna spada e nessuna catena: nella Forza una mano disarmata placa il leone accogliendolo anziché sopprimerlo. In letteratura è il coraggio antieroico e silenzioso di chi resiste senza indurirsi, addomesticando paura, furia, dolore o vergogna attraverso la presenza e la compassione. In ombra smaschera invece la falsa forza di chi urla per nascondere la propria fragilità, o la fatica di chi trattiene troppo a lungo il ruggito.',
      en: 'No sword, no cage: in Strength, an unarmed hand calms the lion by meeting it rather than breaking it. In literature this is quiet, unshowy courage—enduring hardship without growing cruel, and befriending rage, terror, or grief rather than denying their pulse. Its shadow exposes the brittle bluster of loud power, or the quiet exhaustion of swallowing one’s own roar for too long.',
    },
    discussionHints: {
      it: [
        'Quale atto di coraggio silenzioso, pazienza o dignità ti ha emozionato più di qualsiasi scontro spettacolare nel libro?',
        'Qual è il “leone” interiore – rabbia, desiderio, paura, orgoglio ferito – con cui un personaggio deve imparare a convivere anziché negarlo?',
        'Chi sembrava il personaggio più debole o marginale all’inizio e si è rivelato invece la colonna portante della storia?',
        'C’è un momento in cui trattenersi e restare miti non è stata virtù, ma rinuncia a far sentire un ruggito necessario?',
      ],
      en: [
        'Which quiet act of endurance, dignity, or tenderness moved you more than any loud confrontation in the book?',
        'What inner “lion”—rage, appetite, terror, or wounded pride—must a character learn to work with rather than cage or deny?',
        'Who initially seemed fragile or overlooked, only to prove the most quietly unbreakable presence in the story?',
        'Was there a moment when gentleness or self-restraint went too far—when you wished a character had finally let themselves roar?',
      ],
    },
  },
  {
    id: '09-hermit',
    arcanaNumber: 9,
    numeral: 'IX',
    imagePath: './cards/09-hermit.webp',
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
      it: 'La lanterna dell’Eremita non squarcia tutta la notte: illumina appena il passo successivo, ma quella luce è autentica perché conquistata lontano dal rumore del branco. È la carta stessa della lettura solitaria, degli outsider, dei diari interiori e della ricerca paziente di senso; eppure conosce bene la vertigine del gelo in vetta, quando il bisogno di autonomia scivola nella misantropia o nell’incapacità di tornare tra gli altri.',
      en: 'The Hermit’s lantern never floods the whole mountain—it lights only the next honest foothold, earned by stepping away from the crowd’s noise. This is the archetype of the outsider, the contemplative voice, and the solitary act of reading itself; yet the snowy ridge carries its own chill when healthy retreat hardens into aloofness, exile, or fear of human closeness.',
    },
    discussionHints: {
      it: [
        'Per i personaggi di questo libro stare in disparte è una scelta che rende liberi e lucidi, o una ferita di solitudine da cui non sanno uscire?',
        'Chi possiede lo sguardo dell’outsider nella storia, capace di vedere verità che chi è immerso nel gruppo non nota più?',
        'La lanterna fa luce su un passo alla volta: in quale punto i personaggi devono procedere al buio fidandosi solo di una piccola certezza interiore?',
        'Qual è la pagina o la frase che ti ha fatto posare un istante il libro per ascoltare cosa stava risvegliando in te?',
      ],
      en: [
        'For the characters in this book, is standing apart a source of hard-won clarity, or an ache of isolation they cannot cross?',
        'Who holds the outsider’s vantage point in the story, noticing truths everyone inside the circle has grown blind to?',
        'A lantern lights only one step ahead: where must a character keep walking without knowing how the whole journey will resolve?',
        'Which line or quiet page made you lower the book for a moment to sit with what it stirred in your own life?',
      ],
    },
  },
  {
    id: '10-wheel-of-fortune',
    arcanaNumber: 10,
    numeral: 'X',
    imagePath: './cards/10-wheel-of-fortune.webp',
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
      it: 'Impassibile e splendida come un orologio cosmico, la Ruota innalza e precipita: un incontro fortuito, un treno perso, una guerra che irrompe nella vita privata o una colpa che ritorna a distanza di generazioni. Nelle trame mette alla prova l’illusione umana di avere tutto in pugno, aprendo il grande interrogativo narrativo tra caso, destino storico e quel piccolo margine di libertà che resta al centro del mozzo.',
      en: 'Vast and indifferent as celestial clockwork, the Wheel lifts and topples: a chance encounter, a missed train, history crashing into private life, or generational echoes circling back. Across narrative arcs it tests the human illusion of total control, staging the timeless friction between sheer contingency, larger fate, and the still point of choice at the hub.',
    },
    discussionHints: {
      it: [
        'Quale coincidenza, incidente o svolta storica fa girare di colpo la Ruota del romanzo, cambiando le carte in tavola per tutti?',
        'Se togliessimo il caso dalla trama, il destino dei personaggi sarebbe stato diverso o il loro carattere li avrebbe portati esattamente lì?',
        'Quali schemi ciclici hai riconosciuto nel libro: errori che passano di padre in figlio, stagioni, ritorni al punto di partenza con occhi nuovi?',
        'Tutte le svolte della storia ti sono sembrate guadagnate sul campo, o in qualche punto hai sentito troppo la mano dell’autore che girava gli ingranaggi?',
      ],
      en: [
        'What coincidence, accident, or sweep of larger history suddenly spins the Wheel in this book and upends everyone’s plans?',
        'If chance were removed, would these characters have escaped their fate, or would their own nature have led them to the same place?',
        'What repeating cycles echo across the book—inherited family patterns, recurring seasons, or coming full circle with changed eyes?',
        'Did the story’s major reversals feel organically earned, or was there a moment where you felt the author turning the gears by force?',
      ],
    },
  },
  {
    id: '11-justice',
    arcanaNumber: 11,
    numeral: 'XI',
    imagePath: './cards/11-justice.webp',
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
      it: 'La Giustizia non ha gli occhi bendati nei tarocchi: guarda dritto chi ha davanti, con la bilancia che soppesa le complessità e la spada che chiede chiarezza e responsabilità. La grande letteratura vive esattamente su quei due piatti mai fermi, dove le buone intenzioni producono ferite reali, i colpevoli hanno ragioni comprensibili e il verdetto legale o sociale raramente coincide con la verità morale.',
      en: 'Unlike courtroom statues, tarot’s Justice wears no blindfold: she looks straight ahead, weighing tangled human context in one hand while holding the clean edge of accountability in the other. Great books thrive in the tremor of those scales—where good intentions cause real harm, wrongdoers have understandable motives, and legal or social verdicts rarely match moral truth.',
    },
    discussionHints: {
      it: [
        'Se il nostro book club fosse una giuria, quale personaggio sarebbe più difficile da assolvere o condannare all’unanimità, e perché?',
        'Dove si apre nel libro lo scarto più doloroso tra ciò che è formalmente “legittimo” o accettato e ciò che è profondamente giusto?',
        'Ogni scelta ha un peso sull’altro piatto della bilancia: quale conseguenza imprevista costringe un personaggio a fare davvero i conti con le proprie azioni?',
        'L’autore giudica i suoi personaggi dall’alto o riesce a concedere dignità e complessità anche a chi sbaglia gravemente?',
      ],
      en: [
        'If our book club had to sit as a jury, which character would split the room most sharply between sympathy and condemnation?',
        'Where does the story expose the sharpest gap between what is officially lawful or socially respectable and what is genuinely just?',
        'Every choice tips the scales: which unintended consequence forces a character to reckon honestly with what they set in motion?',
        'Does the author pass judgment from above, or grant full human complexity even to characters who do real harm?',
      ],
    },
  },
  {
    id: '12-hanged-man',
    arcanaNumber: 12,
    numeral: 'XII',
    imagePath: './cards/12-hanged-man.webp',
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
      it: 'Sospeso a testa in giù ma con il volto illuminato da una strana pace, l’Appeso scopre che quando non si può più agire resta una libertà radicale: cambiare il modo di guardare. In narrativa è lo straniamento che scardina i luoghi comuni, la pausa forzata in cui matura una svolta interiore, o il prezzo di una rinuncia consapevole; in ombra diventa paralisi, vittimismo o sacrificio chiesto sempre agli stessi.',
      en: 'Suspended upside down yet haloed in calm light, the Hanged Man discovers that when action is blocked, one radical freedom remains: inverting how we see. In literature this is defamiliarization—making the familiar strange—alongside periods of enforced limbo or willing sacrifice; in shadow it curdles into paralysis, martyrdom, or surrendering agency out of habit.',
    },
    discussionHints: {
      it: [
        'Quale pagina o rivelazione ti ha costretto a rimettere “a testa in giù” tutto quello che credevi di aver capito fino a quel momento?',
        'Prova a ribaltare la telecamera del racconto: quale personaggio marginale o avversario ne uscirebbe con tutt’altra storia se avesse la voce narrante?',
        'C’è una fase di stallo, malattia, prigionia o attesa forzata nel libro che trasforma qualcuno più di mille azioni?',
        'Quando nel romanzo qualcuno si sacrifica o fa un passo indietro, lo fa per una scelta luminosa o perché intrappolato nel ruolo di vittima?',
      ],
      en: [
        'Which scene or revelation flipped your reading of the book upside down, forcing you to reinterpret earlier chapters?',
        'Invert the narrative camera for a moment: whose marginal or opposing perspective would tell a startlingly different version of this book?',
        'Where does a stretch of limbo, waiting, confinement, or forced stillness transform a character more deeply than action could?',
        'When characters make sacrifices here, do those surrenders feel clarifying and chosen, or trapped in needless martyrdom?',
      ],
    },
  },
  {
    id: '13-death',
    arcanaNumber: 13,
    numeral: 'XIII',
    imagePath: './cards/13-death.webp',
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
      it: 'Sullo sfondo della carta XIII il sole non tramonta: sorge tra due torri. Nei tarocchi la Morte è la grande potatura narrativa, la soglia oltre la quale un’identità, un amore, un’illusione o un intero mondo storico non possono più sopravvivere nella vecchia forma. Racconta il dolore necessario dei congedi e la nudità dell’essenziale, ma anche l’ostinazione tragica di chi imbalsama il passato pur di non attraversare il cambiamento.',
      en: 'On the horizon of Card XIII, the sun is not setting between twin towers—it is rising. In tarot, Death is narrative pruning at its most uncompromising: the threshold past which an old self, relationship, illusion, or historical era can no longer survive in its former skin. It honors the grief of necessary endings while exposing the tragedy of embalming the past out of fear of change.',
    },
    discussionHints: {
      it: [
        'Al di là delle eventuali morti fisiche, che cosa finisce per sempre nel corso del libro – un’innocenza, un mondo, una maschera – senza possibilità di ritorno?',
        'Chi nel romanzo sa fare il lutto e cambiare pelle, e chi invece resta aggrappato a macerie o fantasmi di ciò che non esiste più?',
        'Ripensando all’arco del protagonista dal primo all’ultimo capitolo, che cosa ha dovuto perdere per diventare chi è alla fine?',
        'Quel piccolo sole tra le due torri in fondo alla carta: quale seme di futuro o di rinascita intravedi tra ciò che il libro lascia dietro di sé?',
      ],
      en: [
        'Setting literal mortality aside, what ends irrevocably over the course of this book—an innocence, a relationship, an era, a self-image?',
        'Who in the story learns to grieve and shed an outgrown skin, and who clings to ghosts of a world already gone?',
        'Tracing the protagonist from chapter one to the close, what had to be stripped away for them to become who they are at the end?',
        'Looking toward that rising sun between the distant towers: what quiet seed of renewal survives among everything the story lays to rest?',
      ],
    },
  },
  {
    id: '14-temperance',
    arcanaNumber: 14,
    numeral: 'XIV',
    imagePath: './cards/14-temperance.webp',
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
      it: 'Un piede sulla terra ferma e uno nell’acqua corrente, la Temperanza compie il miracolo silenzioso della mescolanza giusta: travasa senza versare una goccia, unendo ciò che pareva inconciliabile. È l’arte sottile del tono letterario – quando tragico e ironico, intimo e politico respirano insieme – e dei personaggi-ponte che mediano tra lingue o mondi lontani, sempre in bilico tra sintesi feconda e compromesso tiepido.',
      en: 'With one foot on solid earth and one in living water, Temperance performs the quiet miracle of right proportion—pouring between two cups without spilling a drop, wedding elements that seemed incompatible. She embodies literary tonal alchemy—where grief and wit, the intimate and the political breathe together—and the bridge-builders who translate across divided worlds without diluting their soul.',
    },
    discussionHints: {
      it: [
        'Qual è l’alchimia di toni più riuscita del libro – ad esempio ferocia e tenerezza, commedia e lutto, cronaca e poesia – e tiene fino in fondo?',
        'Chi abita “con un piede su due rive” nella storia, cercando di far comunicare famiglie, culture, classi o generazioni lontane?',
        'C’è una guarigione o una riconciliazione lenta, fatta di piccoli gesti quotidiani invece che di colpi di scena clamorosi?',
        'Dove la ricerca di equilibrio nel libro è saggezza vitale, e dove rischia invece di diventare compromesso tiepido che evita il conflitto necessario?',
      ],
      en: [
        'What tonal alchemy impressed you most in the writing—blending humor with grief, tenderness with ferocity, realism with myth—and did the mix hold?',
        'Who stands with “one foot on each shore” in this book, translating between divided families, classes, cultures, or generations?',
        'Where does change happen slowly, drop by drop through patient daily gestures, rather than through explosive drama?',
        'When does moderation in the story represent genuine wisdom, and when does keeping the peace blur into timid compromise?',
      ],
    },
  },
  {
    id: '15-devil',
    arcanaNumber: 15,
    numeral: 'XV',
    imagePath: './cards/15-devil.webp',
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
      it: 'Il dettaglio più inquietante del Diavolo nei tarocchi non è il mostro sul piedistallo, ma gli anelli delle catene: sono larghi, quasi comodi, facili da sfilare se solo lo si volesse davvero. In letteratura è il fascino magnetico dell’ombra: le ossessioni, la fame di denaro o riconoscimento, i legami tossici, i piccoli patti col male e quella segreta complicità del lettore che non riesce a staccare gli occhi dall’abisso.',
      en: 'The most unsettling detail in traditional Devil cards is never the horned figure on the pedestal—it is the chains, hanging loose enough to slip off whenever one truly chooses. In literature this is the magnetic pull of shadow: obsession, status hunger, toxic bonds, Faustian bargains, and the reader’s own secret fascination with characters who lean into the abyss.',
    },
    discussionHints: {
      it: [
        'Quali sono le “catene d’oro” di questa storia: un vincolo, un privilegio, un vizio o un’idea di sé da cui un personaggio non vuole davvero sfilarsi?',
        'Qual è il patto morale più ambiguo stretto nel libro in cambio di sicurezza, successo, amore o vendetta?',
        'Parliamoci francamente da lettori: quale personaggio moralmente discutibile o oscuro ha esercitato su di te più fascino dei “buoni”?',
        'Il romanzo guarda le pulsioni più scomode dei suoi personaggi con lucidità spietata, con empatia o con giudizio morale?',
      ],
      en: [
        'What are the “loose golden chains” in this story—an attachment, privilege, grievance, or self-deception a character refuses to slip off?',
        'What quiet Faustian bargain do characters strike for safety, status, desire, or revenge, and when does the bill come due?',
        'Speaking candidly as readers: which morally compromised or shadowy character exerted more magnetism on the page than the virtuous ones?',
        'How does the book handle human darkness—with clinical lucidity, messy empathy, or covert moralizing?',
      ],
    },
  },
  {
    id: '16-tower',
    arcanaNumber: 16,
    numeral: 'XVI',
    imagePath: './cards/16-tower.webp',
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
      it: 'Il fulmine della Torre non colpisce a caso: abbatte le costruzioni erette per chiudere fuori la realtà e difendere un’orgogliosa finzione. È il climax traumatico dei grandi libri – la lettera trovata, il segreto esploso a tavola, il crollo storico o interiore – che riduce in macerie le certezze; eppure, caduta la corona, per la prima volta entra aria vera e nessuno può più fingere di non sapere.',
      en: 'The Tower’s lightning never strikes at random: it brings down fortresses built to wall out reality and crown a fragile fiction. This is literature’s seismic rupture—the exposed secret at dinner, the sudden historical shockwave, the collapse of an identity—shattering every alibi; yet once the gilded roof blows off, fresh air rushes in and nobody can pretend not to know anymore.',
    },
    discussionHints: {
      it: [
        'Qual è l’epicentro del crollo nel libro – la scena in cui salta il coperchio – e avevi già notato le crepe nei muri prima del fulmine?',
        'Che cosa proteggeva davvero la “torre” che i personaggi avevano costruito: una famiglia, una reputazione, un’ideologia o una bugia a fin di bene?',
        'Quando tutto precipita, chi ti ha sorpreso per lucidità o generosità sotto le macerie e chi invece è crollato insieme alla propria facciata?',
        'Quel fulmine è soltanto una catastrofe, o libera i personaggi da una prigione che da soli non avrebbero mai avuto il coraggio di demolire?',
      ],
      en: [
        'Where does lightning strike the narrative fortress in this book—and had you already spotted hairline cracks in the masonry chapters earlier?',
        'What were the characters really fortifying inside their “tower”: a reputation, a family myth, an ideology, or a comforting lie?',
        'In the immediate aftermath of the collapse, who surprised you with grace under the rubble, and who crumbled along with their facade?',
        'Is the book’s catastrophe purely destructive, or does it blast open a prison no one had the courage to dismantle by hand?',
      ],
    },
  },
  {
    id: '17-star',
    arcanaNumber: 17,
    numeral: 'XVII',
    imagePath: './cards/17-star.webp',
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
      it: 'Subito dopo le macerie della Torre, la Stella si inginocchia disarmata al buio e ricomincia a versare acqua viva nella terra assetata. Non è l’ottimismo ingenuo di chi ignora il male, ma la speranza ostinata di chi ha attraversato la notte e sceglie comunque la tenerezza, la fiducia e la bellezza. In ombra ci interroga sulle promesse lontane e irraggiungibili che consolano ma rischiano di far dimenticare il presente.',
      en: 'Directly after the Tower’s wreckage, the Star kneels unarmed in the dark and pours living water back into parched earth. Hers is never naive optimism untouched by loss, but the clear-eyed grace that survives devastation and still chooses tenderness, trust, and beauty. In shadow, she asks whether a distant ideal guides the characters home or keeps them longing for an unreachable sky.',
    },
    discussionHints: {
      it: [
        'Qual è il momento di grazia o di respiro del libro: una pagina di quiete, bellezza o gentilezza inattesa in mezzo alle difficoltà?',
        'Dopo le ferite raccontate nella storia, che cosa rende credibile la possibilità di ricucire o ricominciare, senza scadere nella consolazione facile?',
        'Quale desiderio o principio lontano brilla come una stella polare per i personaggi quando tutto intorno sembra buio?',
        'Chiudendo il libro, ti resta addosso una luce di fiducia, una nostalgia dolceamara o la sensazione di una promessa rimasta lontana?',
      ],
      en: [
        'Where did you feel an unexpected moment of grace or emotional exhale on the page—a pocket of beauty or kindness amid hardship?',
        'After the wounds inflicted in this story, what makes repair or hope feel earned rather than like easy consolation?',
        'What distant ideal, memory, or promise serves as a North Star for the characters when the landscape around them goes dark?',
        'As you closed the book, did it leave behind steady warmth, bittersweet longing, or a star still out of reach?',
      ],
    },
  },
  {
    id: '18-moon',
    arcanaNumber: 18,
    numeral: 'XVIII',
    imagePath: './cards/18-moon.webp',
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
      it: 'Sotto il chiarore obliquo della Luna un cespuglio sembra una belva e il sentiero tra le torri si perde nella bruma. È il territorio magnetico dei narratori inattendibili, dei ricordi deformati dalla nostalgia o dalla colpa, dei sogni, dei doppi e del perturbante che affiora sotto la vita quotidiana. Ci seduce con il fascino dell’enigma, ammonendoci però su quanto facilmente prendiamo per vero ciò che temiamo o desideriamo.',
      en: 'Under oblique moonlight, familiar outlines warp into beasts and the silver path disappears into mist between dark towers. This is the haunted territory of unreliable narrators, memories reshaped by guilt or longing, dreams, doubles, and the uncanny pulsing beneath ordinary rooms. It seduces with atmosphere while warning how readily we mistake our own projections for truth.',
    },
    discussionHints: {
      it: [
        'Fino a che punto possiamo fidarci di chi racconta questa storia – o di ciò che i personaggi raccontano a sé stessi sui propri ricordi?',
        'Quale scena ha un’atmosfera notturna, onirica o lievemente inquietante, in cui i confini tra realtà e proiezione interiore sfumano?',
        'Quale paura irrazionale o fantasma sommerso risale dall’acqua scura e guida i comportamenti dei personaggi senza che se ne accorgano?',
        'C’è un episodio ambiguo del libro su cui noi del gruppo abbiamo avuto percezioni completamente diverse leggendolo?',
      ],
      en: [
        'How far can we actually trust the voice telling this story—or the stories the characters tell themselves about their own past?',
        'Which scene felt dreamlike, uncanny, or mist-lit, blurring the line between outer events and inner projection?',
        'What submerged fear or old ghost rises from dark water to steer the characters’ choices behind their own backs?',
        'Is there an ambiguous moment in the book that people around our table read in completely different ways?',
      ],
    },
  },
  {
    id: '19-sun',
    arcanaNumber: 19,
    numeral: 'XIX',
    imagePath: './cards/19-sun.webp',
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
      it: 'A mezzogiorno le ombre si ritirano ai piedi delle cose: il Sole porta la felicità semplice di essere vivi, l’amicizia limpida, l’umorismo liberatorio e la verità pronunciata finalmente alla luce del giorno. Eppure la piena luce può anche abbagliare o mettere a nudo senza pietà chi preferiva nascondersi nella penombra, ricordandoci quanto coraggio serva, nei libri come nella vita, per mostrarsi senza maschere.',
      en: 'At high noon shadows shrink beneath our feet: the Sun brings unguarded vitality, generous humor, lucid companionship, and truth spoken plainly in broad daylight. Yet full sunlight can also dazzle or strip away the half-shadows people hide behind, reminding us how much courage it takes—on the page as in life—to stand completely unmasked and still rejoice.',
    },
    discussionHints: {
      it: [
        'Qual è la pagina più solare, comica o piena di vita del libro, quella che ti ha strappato un sorriso sincero durante la lettura?',
        'Quando una verità viene finalmente portata alla luce del sole, per i personaggi è una liberazione o un bagliore difficile da sostenere?',
        'Chi nel romanzo porta calore, schiettezza o uno sguardo limpido capace di sciogliere le complicazioni degli altri?',
        'Mettendo da parte per un attimo lo spirito critico: che cosa ti ha dato pura gioia di lettore tra queste pagine?',
      ],
      en: [
        'Which scene radiated the most warmth, humor, or sheer aliveness—the page that drew an unguarded smile while you were reading?',
        'When a hidden truth is finally dragged into full daylight, does that clarity feel liberating or blindingly exposed for the characters?',
        'Who brings candor, generosity, or clear-eyed warmth into the story, cutting through everyone else’s complications?',
        'Setting critical dissection aside for a moment: what gave you pure, uncomplicated readerly joy in this book?',
      ],
    },
  },
  {
    id: '20-judgement',
    arcanaNumber: 20,
    numeral: 'XX',
    imagePath: './cards/20-judgement.webp',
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
      it: 'Lo squillo della tromba nel Giudizio non è una sentenza calata dall’alto, ma un appello che sveglia i dormienti: l’istante in cui il passato torna a bussare e non è più possibile rimandare la risposta su chi si è diventati. Nei romanzi segna l’epifania decisiva, la confessione attesa da una vita, la possibilità – o il tragico rifiuto – del perdono e della seconda occasione.',
      en: 'The trumpet blast of Judgement is less a courtroom sentence from on high than an unmistakable wake-up call: the hour when buried history surfaces and a character can no longer postpone answering for who they have become. In fiction it marks the decisive epiphany, the long-delayed confession, and the grace—or heartbreaking refusal—of forgiveness and a second life.',
    },
    discussionHints: {
      it: [
        'Per quale personaggio suona una vera “chiamata al risveglio”, e ha il coraggio di risponderle o preferisce tapparsi le orecchie?',
        'Il passato in questo libro può essere redento e perdonato, oppure ci sono debiti che continuano a reclamare il conto fino alla fine?',
        'C’è un momento di anagnorisi – di improvvisa presa di coscienza – in cui un personaggio si vede finalmente per quello che è stato?',
        'A libro chiuso, quale chiamata o domanda scomoda resta sospesa nell’aria anche per noi che lo abbiamo appena letto?',
      ],
      en: [
        'For whom does an unmistakable wake-up call sound in this book—and do they rise to answer it or cover their ears?',
        'In the moral universe of this story, are forgiveness and a genuine second chance possible, or do certain debts stay unpaid forever?',
        'Where does a flash of recognition force a character to see their own past life clearly at last, without excuses?',
        'Now that we have finished reading, what lingering call or question does the book leave echoing in the room for us?',
      ],
    },
  },
  {
    id: '21-world',
    arcanaNumber: 21,
    numeral: 'XXI',
    imagePath: './cards/21-world.webp',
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
      it: 'Danzando leggera al centro della ghirlanda, la figura del Mondo raccoglie in un solo respiro tutte le tappe attraversate dal Matto in poi. È la vista dall’alto dell’ultima pagina: quando i fili sparsi rivelano il disegno dell’arazzo, oppure quando un finale aperto spalanca una soglia più vasta del libro stesso. Ci invita a chiederci se quel microcosmo narrativo sia davvero compiuto e come continuerà ad abitarci.',
      en: 'Dancing weightlessly inside the laurel wreath, the figure of the World gathers every step traveled since the Fool into a single living breath. This is the view from the final page—when scattered threads reveal the whole tapestry, or an open ending widens into a horizon larger than the plot itself. It asks how completely this fictional cosmos holds together, and how it will keep living inside us.',
    },
    discussionHints: {
      it: [
        'Guardando l’opera da lontano come un piccolo cosmo compiuto: l’ultima pagina chiude il cerchio con armonia o lascia una feritoia aperta che continua a lavorare dentro?',
        'Se dovessi scegliere un solo oggetto, luogo o immagine per custodire l’intero “mondo” di questo libro nella memoria, quale salveresti?',
        'Con quale altro romanzo, film, quadro o canzone metteresti in dialogo questo libro per allargarne l’orizzonte?',
        'Adesso che il viaggio è finito, in cosa ti senti anche solo impercettibilmente diverso rispetto a quando hai aperto la prima pagina?',
      ],
      en: [
        'Stepping back to view the book as a complete cosmos: does the ending bring the circle together, or leave an open doorway that keeps working on you?',
        'If you could preserve a single object, room, or image to hold the entire world of this book in memory, which one would you choose?',
        'What other novel, film, painting, or piece of music belongs in conversation with this book to widen its horizon?',
        'Now that we have reached the final page together, what in your own gaze feels even slightly shifted compared to chapter one?',
      ],
    },
  },
] as const;

export const TAROT_DECK_BY_ID: Readonly<Record<CardId, TarotCard>> = Object.fromEntries(
  TAROT_DECK.map((card) => [card.id, card]),
) as Record<CardId, TarotCard>;

export function getCardById(id: CardId): TarotCard {
  return TAROT_DECK_BY_ID[id];
}
