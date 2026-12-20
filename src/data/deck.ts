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
      it: 'Un viandante sognatore sull’orlo di una scogliera stellata all’alba dorata, con una rosa bianca e un piccolo cane argenteo.',
      en: 'A dreamlike traveler poised on a starry cliff at golden dawn, carrying a white rose alongside a leaping silver dog.',
    },
    keywords: {
      it: ['Inizio', 'Innocenza', 'Salto nel vuoto', 'Stupore'],
      en: ['Beginnings', 'Innocence', 'Leap of Faith', 'Wonder'],
    },
    literaryDescription: {
      it: 'Il Matto incarna la soglia dell’ignoto: il momento in cui un personaggio abbandona ciò che è sicuro per inseguire un desiderio, una follia o un nuovo orizzonte. Nelle storie porta freschezza e coraggio, ma anche ingenuità e incoscienza davanti ai pericoli non ancora compresi.',
      en: 'The Fool embodies the threshold of the unknown—the moment a character steps away from certainty toward curiosity, folly, or reinvention. In literature, it brings daring freshness and wonder, yet also naivety and blind spots before the real stakes emerge.',
    },
    discussionHints: {
      it: [
        'Quale personaggio compie il salto nel vuoto più rischioso della storia, e quanto era davvero consapevole delle conseguenze?',
        'In che momento del libro l’ingenuità o la leggerezza di qualcuno apre una possibilità inattesa invece di causare un disastro?',
        'Se potessi avvertire il protagonista prima del suo primo passo decisivo, cosa gli diresti—e ti ascolterebbe?',
        'Quanto ha influito la tua prima impressione delle pagine iniziali rispetto a come hai giudicato il libro alla fine?',
      ],
      en: [
        'Which character takes the boldest leap into the unknown, and how aware were they of what it would cost?',
        'Where in the book does naivety or spontaneity unlock an unexpected door rather than lead to disaster?',
        'If you could whisper one warning to the protagonist before their first irreversible step, what would it be—and would they listen?',
        'How did your first-chapter expectations compare with where the story ultimately carried you?',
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
      it: 'Una figura in veste blu zaffiro e oro davanti a un altare con calice, bacchetta, spada e pentacolo, sotto un simbolo d’infinito stellare.',
      en: 'A poised figure in sapphire and gold before an altar bearing chalice, wand, sword, and pentacle beneath a glowing starlight infinity halo.',
    },
    keywords: {
      it: ['Ingegno', 'Volontà', 'Illusione', 'Creazione'],
      en: ['Resourcefulness', 'Agency', 'Illusion', 'Craft'],
    },
    literaryDescription: {
      it: 'Il Mago rappresenta la padronanza degli strumenti e il potere di trasformare un’idea in realtà—ma anche l’arte dell’inganno e della manipolazione. Invita il club del libro a osservare chi muove davvero i fili della trama e come l’autore stesso orchestra l’illusione narrativa.',
      en: 'The Magician signifies mastery of tools and the willpower to turn vision into reality—as well as sleight of hand and manipulation. It invites the book club to examine who truly steers the plot and how the author crafts narrative illusion.',
    },
    discussionHints: {
      it: [
        'Chi dimostra più ingegno nel piegare le circostanze a proprio favore, e dove finisce l’abilità e inizia la manipolazione?',
        'Quale scelta stilistica o espediente narrativo dell’autore ti è sembrato un vero “trucco di magia” riuscito—o scoperto?',
        'C’è un personaggio che possiede già tutti gli strumenti per cambiare il proprio destino ma esita a usarli?',
        'Quale illusione o narrazione falsa tiene in piedi il mondo del libro più a lungo del dovuto?',
      ],
      en: [
        'Who proves most resourceful in bending circumstances to their will, and where does cleverness cross into manipulation?',
        'Which stylistic choice or structural device felt like a brilliant piece of authorial sleight of hand—or one where you saw the strings?',
        'Is there a character who already holds every tool needed to change their fate yet hesitates to act?',
        'What illusion or carefully curated story sustains the characters longer than the truth allows?',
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
      it: 'Una figura velata e serena seduta tra due colonne di ossidiana e avorio, con un tomo illuminato tra le mani e una falce di luna ai piedi.',
      en: 'A serene veiled figure seated between twin obsidian and ivory columns, cradling an illuminated book with a golden crescent moon at her feet.',
    },
    keywords: {
      it: ['Segreto', 'Intuizione', 'Sottotesto', 'Silenzio'],
      en: ['Mystery', 'Intuition', 'Subtext', 'Silence'],
    },
    literaryDescription: {
      it: 'La Papessa custodisce ciò che resta tra le righe: segreti taciuti, presagi, verità intuite prima di essere pronunciate. Nel romanzo parla della saggezza interiore e dell’enigma, ma anche del peso dei silenzi che separano i personaggi.',
      en: 'The High Priestess guards what lives between the lines—unspoken truths, quiet omens, and knowledge sensed before it is proved. In fiction, she highlights inner wisdom and mystery alongside the heavy cost of secrets kept too long.',
    },
    discussionHints: {
      it: [
        'Qual è il silenzio o il non detto più potente del libro, e cosa cambia nel momento in cui emerge?',
        'Quale personaggio si affida all’intuito anziché alle prove, e la storia gli dà ragione oppure lo smentisce?',
        'Quale dettaglio nascosto o simbolo ricorrente hai colto solo ripensando al libro a lettura conclusa?',
        'Cosa ha scelto deliberatamente di lasciare ambiguo l’autore, e quella zona d’ombra arricchisce o frustra la lettura?',
      ],
      en: [
        'What is the most consequential silence or unspoken secret in the book, and how does the story shift when it surfaces?',
        'Which character trusts intuition over hard evidence, and does the narrative reward or challenge that instinct?',
        'What subtle clue or recurring motif only clicked into focus once you looked back after finishing?',
        'Where did the author deliberately leave ambiguity, and did that mystery deepen or frustrate your reading?',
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
      it: 'Una figura coronata di dodici stelle in un giardino notturno rigoglioso di grano dorato, rose vellutate e fogliame smeraldo.',
      en: 'A radiant figure crowned with twelve stars resting in an enchanted nocturnal garden of golden wheat, velvet roses, and lush emerald botanicals.',
    },
    keywords: {
      it: ['Abbondanza', 'Cura', 'Sensorialità', 'Natura'],
      en: ['Abundance', 'Nurture', 'Sensory Richness', 'Growth'],
    },
    literaryDescription: {
      it: 'L’Imperatrice celebra la vitalità, la cura, il desiderio e la ricchezza sensoriale del mondo narrativo. Quando è in ombra, rivela però l’eccesso, l’iperprotezione o la soffocante dipendenza affettiva che impedisce di crescere.',
      en: 'The Empress celebrates vitality, nurture, creativity, and the lush sensory texture of a story world. In shadow, she exposes overindulgence, smothering care, or possessive attachment that stifles independence.',
    },
    discussionHints: {
      it: [
        'Quale descrizione sensoriale—un luogo, un odore, un pasto, una stagione—ti ha fatto sentire fisicamente dentro il libro?',
        'Chi svolge il ruolo di chi nutre o protegge gli altri, e quella cura libera chi la riceve oppure lo intrappola?',
        'In che modo la natura, la casa o l’ambiente fisico riflettono lo stato interiore dei personaggi?',
        'Dove il libro mostra generosità e pienezza di vita, e dove invece l’eccesso diventa un ostacolo?',
      ],
      en: [
        'Which sensory passage—a place, scent, meal, or season—pulled you most vividly into the book’s world?',
        'Who acts as caretaker or nurturer in the story, and does their care empower others or quietly confine them?',
        'How do the physical landscape, nature, or domestic spaces mirror the characters’ inner lives?',
        'Where does abundance bring warmth to the narrative, and where does excess turn suffocating?',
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
      it: 'Un sovrano austero su un trono di pietra scolpita e oro con mantello cremisi, scettro e globo, sullo sfondo di vette notturne.',
      en: 'A dignified sovereign seated on a carved stone-and-gold throne in a crimson mantle holding orb and scepter before jagged twilight peaks.',
    },
    keywords: {
      it: ['Autorità', 'Ordine', 'Potere', 'Rigidità'],
      en: ['Authority', 'Order', 'Power', 'Rigidity'],
    },
    literaryDescription: {
      it: 'L’Imperatore incarna la struttura, la legge, la responsabilità e il bisogno di controllo. Nei romanzi dà forma a istituzioni, padri, leader e regole sociali: può offrire protezione e stabilità, ma scivola facilmente nella tirannia e nell’incapacità di mostrare vulnerabilità.',
      en: 'The Emperor represents structure, law, stewardship, and the drive for control. In stories, he shapes institutions, patriarchs, leaders, and social codes—capable of offering stability yet prone to tyranny and emotional rigidity.',
    },
    discussionHints: {
      it: [
        'Quale autorità—una persona, una famiglia, una legge o una norma sociale—detta le regole del gioco in questo libro?',
        'Come reagiscono i personaggi quando l’ordine imposto entra in conflitto con i loro bisogni umani?',
        'Il desiderio di controllo di un personaggio nasce dal senso di responsabilità o dalla paura di perdere tutto?',
        'Alla fine del libro, le strutture di potere risultano scosse, confermate o semplicemente sostituite da altre?',
      ],
      en: [
        'Which authority—a person, family, institution, or unwritten social rule—governs the world of this book?',
        'How do the characters respond when rigid order collides with human vulnerability or empathy?',
        'Does the most controlling character act out of genuine duty, or out of fear of losing control?',
        'By the closing chapter, are the book’s power structures dismantled, reinforced, or merely handed to someone new?',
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
      it: 'Un custode della conoscenza sotto un arco gotico Art Nouveau di biblioteca, con chiavi dorate incrociate, manoscritto e candele sospese.',
      en: 'A keeper of lore beneath a vaulted Gothic Art Nouveau library arch holding crossed golden keys and an illuminated manuscript amid candlelight.',
    },
    keywords: {
      it: ['Tradizione', 'Mentore', 'Eredità', 'Dogma'],
      en: ['Tradition', 'Mentorship', 'Heritage', 'Dogma'],
    },
    literaryDescription: {
      it: 'Il Papa parla di sapere tramandato, rituali condivisi, maestri e appartenenza a una comunità. Invita a interrogare il valore della tradizione: quando la memoria collettiva sostiene e guida, e quando invece diventa dogma da infrangere?',
      en: 'The Hierophant speaks to inherited wisdom, shared rituals, mentors, and belonging. It asks readers to weigh tradition’s double edge: when does cultural memory anchor a character, and when does it harden into suffocating dogma?',
    },
    discussionHints: {
      it: [
        'Quale tradizione, credenza o insegnamento ereditato plasma maggiormente le scelte dei personaggi?',
        'C’è una figura di mentore o guida nel libro? Ciò che trasmette aiuta davvero, oppure va superato?',
        'In che modo la comunità o il gruppo di appartenenza sostiene il protagonista e in che modo lo giudica?',
        'Quale “regola sacra” del mondo del libro ti piacerebbe veder messa in discussione?',
      ],
      en: [
        'Which inherited tradition, belief system, or ritual most strongly shapes the characters’ decisions?',
        'Is there a mentor or keeper of wisdom in the book, and does their guidance liberate or limit the protagonist?',
        'How does the surrounding community offer belonging while simultaneously policing conformity?',
        'Which unquestioned “sacred rule” in this story’s world did you most want someone to challenge?',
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
      it: 'Due silhouette che si tendono la mano sotto un sole celeste e ali dorate su un cielo ametista, tra alberi fioriti e rose stellate.',
      en: 'Two silhouettes reaching toward each other beneath a celestial sun and sweeping golden wings across an amethyst sky above twin flowering trees.',
    },
    keywords: {
      it: ['Legame', 'Scelta', 'Desiderio', 'Lealtà'],
      en: ['Connection', 'Choice', 'Desire', 'Allegiance'],
    },
    literaryDescription: {
      it: 'Oltre il romanticismo, Gli Amanti rappresentano l’attrazione profonda e il bivio morale: scegliere qualcuno o un valore significa sempre rinunciare a qualcos’altro. Illuminano amicizie, amori, alleanze e le fedeltà divise al cuore del romanzo.',
      en: 'Beyond romance, The Lovers symbolize magnetic connection and moral crossroads—choosing one person or value always means relinquishing another. They illuminate love, friendship, devotion, and divided loyalties at a story’s core.',
    },
    discussionHints: {
      it: [
        'Qual è la relazione più memorabile del libro (amorosa, fraterna o di amicizia), e cosa la rende autentica o fragile?',
        'Quale bivio emotivo o morale costringe un personaggio a scegliere tra due lealtà inconciliabili?',
        'Quale coppia di personaggi funziona meglio come specchio reciproco, rivelando pregi e difetti l’uno dell’altro?',
        'Hai trovato credibili le scelte dettate dal cuore in questa storia, o avresti scelto una strada diversa?',
      ],
      en: [
        'Which relationship—romantic, platonic, or familial—felt most alive to you, and what made it resonant or fragile?',
        'Where does a character face an agonizing crossroads between two competing loyalties or values?',
        'Which pair of characters best serves as mirrors for one another, exposing each other’s strengths and flaws?',
        'Did the characters’ heart-led choices ring true to you, or did you find yourself wishing they had chosen differently?',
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
      it: 'Una figura in armatura blu notte e oro su un carro dorato sotto un baldacchino stellato, guidato da due sfingi di ossidiana e perla.',
      en: 'A resolute figure in midnight-and-gold armor riding a gilded chariot beneath a starry canopy, drawn by twin obsidian and pearl sphinxes.',
    },
    keywords: {
      it: ['Ambizione', 'Slancio', 'Viaggio', 'Conflitto interiore'],
      en: ['Momentum', 'Ambition', 'Journey', 'Inner Drive'],
    },
    literaryDescription: {
      it: 'Il Carro è la determinazione che spinge avanti la trama anche quando forze opposte tirano in direzioni contrarie. Parla di conquista, viaggio e coraggio, ma chiede anche cosa si rischia di travolgere pur di non fermarsi.',
      en: 'The Chariot represents sheer momentum—driving forward while holding opposing forces in tense harness. It celebrates resolve, ambition, and the quest, yet asks what gets trampled when winning matters more than pausing.',
    },
    discussionHints: {
      it: [
        'Quale obiettivo o ossessione imprime il ritmo principale al romanzo, e riesce a trascinarti con sé?',
        'Quali due impulsi opposti (come le sfingi del Carro) il protagonista deve tenere insieme per non perdere la rotta?',
        'C’è un momento in cui la determinazione di un personaggio diventa ostinazione cieca?',
        'Com’è stato il ritmo della lettura: ti sei sentito trasportato in corsa o avresti voluto sostare di più in alcuni capitoli?',
      ],
      en: [
        'What central ambition, quest, or obsession propels the plot forward, and did its urgency pull you along?',
        'Which two opposing drives—like the Chariot’s twin sphinxes—must the protagonist keep in balance to survive?',
        'At what point does a character’s admirable determination tip into reckless tunnel vision?',
        'How did the book’s pacing feel to you—exhilarating momentum, or moments where you wanted to slow down?',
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
      it: 'Una figura calma incoronata di fiori d’oro che accarezza con grazia la criniera di un leone dorato sotto un arco smeraldo e indaco.',
      en: 'A calm luminous figure wearing a golden floral wreath gently cradling a noble golden lion beneath an emerald and indigo Art Nouveau arch.',
    },
    keywords: {
      it: ['Coraggio', 'Gentilezza', 'Resilienza', 'Autocontrollo'],
      en: ['Courage', 'Compassion', 'Resilience', 'Quiet Power'],
    },
    literaryDescription: {
      it: 'La Forza non è violenza, ma padronanza mite: la capacità di restare presenti davanti alla paura, alla rabbia o al dolore senza farsi divorare. In letteratura mette a confronto la forza rumorosa con quella silenziosa e tenace.',
      en: 'Strength is not brute force but gentle mastery—meeting fear, fury, or grief with steady compassion rather than denial. In literature, it contrasts loud displays of power with quiet, enduring resilience.',
    },
    discussionHints: {
      it: [
        'Quale gesto silenzioso di coraggio o compassione ti ha colpito più delle scene d’azione o di scontro aperto?',
        'Come affronta il protagonista il proprio “leone interiore” (rabbia, paura, orgoglio o trauma)?',
        'C’è un personaggio apparentemente fragile che alla fine si rivela il più resiliente del libro?',
        'In che punto della storia la dolcezza riesce a disinnescare un conflitto che la forza bruta avrebbe peggiorato?',
      ],
      en: [
        'Which quiet act of courage or compassion moved you more than any dramatic confrontation?',
        'How does the protagonist reckon with their own “inner lion”—anger, pride, grief, or fear?',
        'Which seemingly underestimated or fragile character proves to be the most resilient by the end?',
        'Where in the story does tenderness defuse a conflict that brute force would only have inflamed?',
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
      it: 'Un viandante ammantato su una vetta notturna innevata che solleva una lanterna d’ottone con una stella dorata a sei punte nella nebbia blu.',
      en: 'A cloaked solitary figure atop a snowy midnight ridge raising a brass lantern glowing with a six-pointed golden star through blue mist.',
    },
    keywords: {
      it: ['Solitudine', 'Ricerca', 'Introspezione', 'Luce interiore'],
      en: ['Solitude', 'Inquiry', 'Introspection', 'Inner Light'],
    },
    literaryDescription: {
      it: 'L’Eremita si ritira dal frastuono per cercare una verità autentica alla luce della propria lanterna. Nelle storie riflette la necessità dell’introspezione e dell’indipendenza, ma anche il rischio dell’isolamento che allontana dagli altri.',
      en: 'The Hermit withdraws from the noise to seek an honest truth by the light of a single lantern. In fiction, this card reflects deep introspection and self-discovery alongside the danger of isolating oneself from connection.',
    },
    discussionHints: {
      it: [
        'In questo libro la solitudine è un rifugio fertile per capirsi oppure una prigione che isola?',
        'Quale momento di pausa o riflessione interiore cambia radicalmente lo sguardo di un personaggio?',
        'Chi porta una “lanterna” capace di illuminare solo il passo successivo, senza avere ancora tutte le risposte?',
        'Quale frase o pensiero del libro ti ha fatto fermare a riflettere sulla tua esperienza personale?',
      ],
      en: [
        'In this book, is solitude a restorative space for clarity, or a self-imposed exile that deepens loneliness?',
        'Which moment of quiet introspection permanently shifts how a character sees themselves or the world?',
        'Who acts as a lantern-bearer—illuminating just enough truth for the next step without pretending to know everything?',
        'Which passage or quiet reflection made you pause and think about your own life?',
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
      it: 'Un grande astrolabio celeste dorato sospeso tra nuvole blu notte, circondato da fasi lunari, ingranaggi stellari e costellazioni.',
      en: 'A grand golden astronomical astrolabe wheel suspended in midnight indigo clouds, ringed with moon phases, celestial gears, and constellations.',
    },
    keywords: {
      it: ['Destino', 'Caso', 'Cicli', 'Svolta'],
      en: ['Fate', 'Chance', 'Cycles', 'Turning Point'],
    },
    literaryDescription: {
      it: 'La Ruota gira senza chiedere permesso: coincidenze, rovesci di fortuna, cicli storici e destini intrecciati ricordano ai personaggi quanto poco controllino davvero. Stimola il dibattito tra libero arbitrio e fatalità nella trama.',
      en: 'The Wheel turns without asking permission—coincidences, sudden reversals, and repeating cycles remind characters how little they truly command. It sparks lively debate over fate versus free will in the plot.',
    },
    discussionHints: {
      it: [
        'Quanto contano il caso e le coincidenze nello svolgersi della trama rispetto alle scelte consapevoli dei personaggi?',
        'Quale rovescio di fortuna—in meglio o in peggio—ha capovolto completamente le tue previsioni?',
        'Hai notato cicli che si ripetono nel libro (errori generazionali, ritorni, stagioni o motivi circolari)?',
        'C’è una svolta di trama che ti è sembrata inevitabile e una che invece ti è parsa troppo forzata dal destino?',
      ],
      en: [
        'How much of the plot hinges on luck and coincidence versus deliberate human agency?',
        'Which sudden reversal of fortune—for better or worse—most completely overturned your predictions?',
        'What repeating cycles (generational patterns, recurring mistakes, or circular motifs) did you notice across the story?',
        'Which plot twist felt earned and inevitable, and did any turn feel overly engineered by fate?',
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
      it: 'Una figura in vesti cremisi e oro davanti a drappi ametista, con una spada eretta scintillante e una bilancia d’ottone in equilibrio.',
      en: 'A poised crimson-and-gold robed figure before amethyst drapery holding an upright gleaming sword and finely balanced golden scales.',
    },
    keywords: {
      it: ['Verità', 'Equilibrio', 'Responsabilità', 'Giudizio'],
      en: ['Truth', 'Balance', 'Accountability', 'Judgment'],
    },
    literaryDescription: {
      it: 'La Giustizia pesa le azioni e chiede coerenza tra ciò che si dichiara e ciò che si compie. Nei libri apre discussioni appassionate su colpa, perdono, equità morale e su quanto sia facile—o impossibile—giudicare un personaggio da fuori.',
      en: 'Justice weighs action against consequence and demands honesty between intent and impact. In book clubs, it fuels spirited debate over guilt, forgiveness, moral gray zones, and how fairly we judge flawed characters.',
    },
    discussionHints: {
      it: [
        'Quale personaggio meriterebbe una “difesa in tribunale” nel nostro book club, anche se ha commesso errori gravi?',
        'Il finale del libro ti sembra moralmente giusto, oppure lascia volutamente un senso di ingiustizia irrisolta?',
        'Dove entra in conflitto la legge formale (o il giudizio sociale) con la giustizia etica e umana?',
        'C’è una verità scomoda che un personaggio rifiuta di guardare in faccia fino all’ultimo?',
      ],
      en: [
        'Which flawed character deserves a defense attorney in our book club, even after making serious mistakes?',
        'Does the book’s ending feel morally balanced, or does it intentionally leave an unresolved sting of injustice?',
        'Where do formal laws or social judgments collide with deeper ethical fairness in the story?',
        'What uncomfortable truth does a key character refuse to face until it can no longer be ignored?',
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
      it: 'Una figura serena sospesa a testa in giù da un ramo vivo dalle foglie dorate sopra acque calme notturne, con un’aureola di luce stellare.',
      en: 'A serene figure suspended upside down from a living golden-leaved bough over still midnight water, framed by a warm starlight halo.',
    },
    keywords: {
      it: ['Prospettiva', 'Sospensione', 'Sacrificio', 'Capovolgimento'],
      en: ['Perspective', 'Suspension', 'Sacrifice', 'Reversal'],
    },
    literaryDescription: {
      it: 'L’Appeso invita a guardare il mondo capovolto: fermarsi, rinunciare al controllo e scoprire ciò che era invisibile dal punto di vista ordinario. In narrativa richiama il sacrificio volontario, lo stallo frustrante e i cambi di prospettiva che ribaltano la storia.',
      en: 'The Hanged Man invites seeing the world upside down—pausing, releasing control, and discovering what ordinary perspective hides. In literature, it evokes voluntary sacrifice, agonizing limbo, and paradigm-shifting viewpoints.',
    },
    discussionHints: {
      it: [
        'Quale scena o rivelazione ti ha costretto a capovolgere completamente il modo in cui stavi leggendo la storia?',
        'Se il romanzo fosse raccontato dal punto di vista di un personaggio secondario o dell’antagonista, cosa cambierebbe?',
        'Quale sacrificio o rinuncia compiuta nel libro ti è sembrata nobile, e quale invece inutile o tragica?',
        'C’è un momento di attesa o immobilità nella trama che si rivela decisivo quanto l’azione?',
      ],
      en: [
        'Which scene or revelation forced you to flip your entire interpretation of the story upside down?',
        'If this book were retold from a secondary character’s or antagonist’s point of view, what truth would emerge?',
        'Which sacrifice in the narrative felt deeply meaningful, and did any sacrifice feel tragic or unnecessary?',
        'Where does a period of waiting, stillness, or helplessness prove just as transformative as direct action?',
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
      it: 'Un cavaliere scheletrico poetico in armatura argento scuro con uno stendardo blu notte e una rosa bianca, mentre un sole dorato sorge tra due torri.',
      en: 'A poetic skeletal knight in dark silver armor bearing a midnight banner with a white mystical rose as a golden sun rises between twin towers.',
    },
    keywords: {
      it: ['Trasformazione', 'Fine', 'Lutto', 'Rinascita'],
      en: ['Transformation', 'Endings', 'Grief', 'Renewal'],
    },
    literaryDescription: {
      it: 'Più che una fine letterale, La Morte simboleggia la metamorfosi irreversibile: ciò che deve finire perché possa iniziare una nuova stagione. Nel libro tocca il lutto, la perdita dell’innocenza, la chiusura di un’epoca e la fatica di lasciar andare.',
      en: 'Far more than literal mortality, Death signifies irreversible metamorphosis—what must end so a new chapter can begin. In fiction, it speaks to grief, lost innocence, fading eras, and the painful art of letting go.',
    },
    discussionHints: {
      it: [
        'Quale identità, legame o epoca “muore” nel corso del libro per permettere una trasformazione inevitabile?',
        'Come affrontano i personaggi la perdita o il cambiamento: opponendo resistenza o accettando di ricominciare?',
        'Quale personaggio subisce l’arco di trasformazione più radicale dall’inizio alla fine del romanzo?',
        'Cosa lascia andare il libro nelle sue pagine finali, e quale nuova alba lascia intravedere?',
      ],
      en: [
        'What identity, bond, or era metaphorically “dies” in this book to make room for an irreversible change?',
        'How do the characters cope with loss or endings—clinging to what was, or surrendering to reinvention?',
        'Which character undergoes the deepest transformation from their first appearance to their last?',
        'What does the book finally lay to rest by the ending, and what quiet dawn does it hint toward?',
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
      it: 'Una figura alata luminosa accanto a uno stagno di iris al chiaro di luna che versa un nastro di luce stellare liquida tra due calici dorati.',
      en: 'A luminous winged figure beside a moonlit iris pond pouring a shimmering ribbon of liquid starlight between two ornate silver-and-gold chalices.',
    },
    keywords: {
      it: ['Alchimia', 'Armonia', 'Pazienza', 'Mediazione'],
      en: ['Alchemy', 'Harmony', 'Patience', 'Synthesis'],
    },
    literaryDescription: {
      it: 'La Temperanza mescola opposti fino a creare qualcosa di nuovo: ironia e dolore, ragione e sentimento, passato e futuro. Invita a osservare l’equilibrio tonale del romanzo e chi riesce—o fallisce—nel costruire ponti tra mondi divisi.',
      en: 'Temperance blends opposites into something new—humor with sorrow, intellect with emotion, tradition with change. It highlights the book’s tonal alchemy and the characters who strive (or fail) to bridge divided worlds.',
    },
    discussionHints: {
      it: [
        'Quali elementi opposti (es. leggerezza e tragedia, realismo e magia) l’autore riesce a fondere meglio nella sua voce?',
        'Chi svolge il ruolo di mediatore tra fazioni, generazioni o temperamenti diversi, e a quale prezzo personale?',
        'In quale momento del libro la pazienza e la misura si rivelano più efficaci dell’impulsività?',
        'Ti è sembrato equilibrato il dosaggio tra trama, introspezione e ambientazione, oppure qualcosa ha preso il sopravvento?',
      ],
      en: [
        'Which contrasting elements—such as humor and grief, or realism and wonder—does the author blend most skillfully?',
        'Who serves as a bridge-builder between clashing worlds, families, or temperaments, and what does it cost them?',
        'Where in the book do patience and restraint accomplish what urgency never could?',
        'Did the balance of plot, character depth, and atmosphere feel harmonious, or did one element outweigh the others?',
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
      it: 'Una figura ombrosa di ossidiana sopra un arco labirintico cremisi e oro, con catene dorate allentate tra braci tremolanti e ombre viola.',
      en: 'A dramatic shadowy obsidian figure above a crimson-and-gold labyrinthine arch with loose golden chains draped amid flickering embers.',
    },
    keywords: {
      it: ['Tentazione', 'Dipendenza', 'Ombra', 'Catene'],
      en: ['Temptation', 'Entanglement', 'Shadow', 'Chains'],
    },
    literaryDescription: {
      it: 'Il Diavolo espone le catene visibili e invisibili: dipendenze emotive, compromessi seducenti, desiderio di potere, vergogna e autoinganni. Spesso nei tarocchi le catene sono larghe abbastanza da potersi sfilare—eppure i personaggi restano legati.',
      en: 'The Devil exposes visible and invisible chains—toxic attachments, seductive compromises, greed, shame, and self-deception. Traditionally those chains hang loosely enough to slip off, raising the sharpest question: why do characters stay bound?',
    },
    discussionHints: {
      it: [
        'Quale tentazione, compromesso o dipendenza emotiva tiene prigioniero un personaggio anche quando potrebbe liberarsi?',
        'Dove il libro esplora il lato oscuro dell’animo umano con più onestà—senza sconti né moralismi?',
        'Quale “patto” implicito o esplicito firmato per comodità finisce per costare molto più del previsto?',
        'Quale lato ombra del protagonista ti ha messo a disagio, ma ti è sembrato terribilmente realistico?',
      ],
      en: [
        'Which temptation, obsession, or toxic attachment keeps a character chained even when an exit is within reach?',
        'Where does the book confront human shadow or selfishness with the most unflinching honesty?',
        'What bargain—spoken or unspoken—made for comfort or status ends up exacting a steep price?',
        'Which darker trait in a sympathetic character made you uneasy yet felt strikingly true to life?',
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
      it: 'Un’antica torre di pietra su una rupe notturna colpita da un fulmine celeste dorato, con la corona dorata che si solleva tra scintille e nubi.',
      en: 'An ancient stone spire on a craggy midnight cliff struck by a brilliant golden lightning bolt, its gilded crown lifting amid swirling sparks.',
    },
    keywords: {
      it: ['Crollo', 'Rivelazione', 'Crisi', 'Verità improvvisa'],
      en: ['Upheaval', 'Revelation', 'Crisis', 'Shattered Illusions'],
    },
    literaryDescription: {
      it: 'La Torre è il fulmine che abbatte le fondamenta fragili: un segreto smascherato, un tradimento, una catastrofe che rende impossibile tornare indietro. È traumatica, ma spazza via le menzogne e rivela chi sono davvero i personaggi sotto pressione.',
      en: 'The Tower is the lightning strike that shatters brittle foundations—a devastating secret, betrayal, or crisis making denial impossible. Terrifying as the collapse is, it strips away pretense and reveals who characters truly are under pressure.',
    },
    discussionHints: {
      it: [
        'Qual è il vero “momento Torre” del libro—la scena in cui le certezze crollano e nulla può più tornare com’era?',
        'Le crepe di quel crollo erano già visibili nei capitoli precedenti, o il fulmine ti ha colto del tutto di sorpresa?',
        'Chi rivela la propria vera natura nel mezzo della crisi—in modo eroico o deludente?',
        'Cosa di prezioso poteva nascere soltanto dopo la caduta delle vecchie illusioni?',
      ],
      en: [
        'What is the book’s defining “Tower moment”—the point where fragile certainties collapse beyond repair?',
        'Were the cracks in those foundations visible early on, or did the lightning strike catch you off guard?',
        'Who reveals their truest character in the heat of crisis—either inspiringly or disappointingly?',
        'What genuine truth or freedom could only emerge once the old illusions were swept away?',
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
      it: 'Una figura aggraziata inginocchiata presso uno specchio d’acqua notturno che versa luce stellare da due anfore sotto una grande stella dorata.',
      en: 'A graceful figure kneeling by a tranquil midnight pool pouring starlight from two amphorae beneath a radiant eight-pointed golden star.',
    },
    keywords: {
      it: ['Speranza', 'Guarigione', 'Ispirazione', 'Chiarezza'],
      en: ['Hope', 'Healing', 'Inspiration', 'Clarity'],
    },
    literaryDescription: {
      it: 'Dopo la tempesta della Torre, La Stella porta respiro, vulnerabilità sincera e una speranza quieta ma tenace. In letteratura illumina i gesti di riparazione, gli ideali che guidano da lontano e la bellezza che resiste nonostante le ferite.',
      en: 'After the Tower’s storm, The Star brings breath, openhearted vulnerability, and quiet, stubborn hope. In literature, it shines on acts of healing, guiding ideals, and moments of grace that endure despite past wounds.',
    },
    discussionHints: {
      it: [
        'Quale scena ti ha regalato il momento più luminoso di speranza, sollievo o grazia in tutta la lettura?',
        'Che cosa permette ai personaggi di guarire o ricostruire dopo una ferita—e la guarigione ti è sembrata autentica?',
        'Quale ideale o sogno lontano funge da “stella polare” per il protagonista, anche nei momenti più bui?',
        'Alla chiusura del libro, prevale in te una sensazione di fiducia, malinconia o speranza cauta?',
      ],
      en: [
        'Which scene gave you the brightest sense of hope, tenderness, or emotional exhale in the entire book?',
        'What allows characters to begin healing after hardship—and did that recovery feel earned and honest?',
        'What distant dream or guiding principle acts as the protagonist’s North Star during their darkest chapters?',
        'When you closed the final page, were you left with optimism, bittersweet melancholy, or cautious hope?',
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
      it: 'Una luna piena dorata sospesa su un sentiero d’argento tra due antiche torri di pietra, riflessa in acque indaco velate di nebbia.',
      en: 'A luminous golden moon hanging over a silver winding path between twin ancient stone towers, reflected in mist-veiled indigo waters.',
    },
    keywords: {
      it: ['Sogno', 'Incertezza', 'Memoria', 'Inganno'],
      en: ['Dreams', 'Uncertainty', 'Memory', 'Mirage'],
    },
    literaryDescription: {
      it: 'Alla luce della Luna le ombre si allungano e i contorni si confondono: è il regno dei sogni, della memoria inaffidabile, delle paure profonde e delle doppie verità. Invita il club a chiedersi di chi—e di quali ricordi—ci si possa davvero fidare.',
      en: 'Under moonlight, shadows stretch and certainties blur—this is the realm of dreams, unreliable memory, subconscious fears, and half-truths. It invites the book club to question whose version of reality can truly be trusted.',
    },
    discussionHints: {
      it: [
        'Quanto è affidabile il narratore (o la memoria dei personaggi) nel raccontare ciò che è davvero accaduto?',
        'Quale paura nascosta, sogno o fantasma del passato continua a distorcere il presente della storia?',
        'C’è una scena immersa nel mistero o nell’ambiguità che ognuno di noi potrebbe interpretare in modo diverso?',
        'In che modo l’autore gioca con le apparenze per farci sospettare o dubitare fino all’ultimo?',
      ],
      en: [
        'How reliable is the narrator—or the characters’ own memories—in recounting what truly happened?',
        'Which haunting fear, dream, or ghost from the past keeps distorting the characters’ present?',
        'Is there an ambiguous or uncanny scene that different readers in our group might interpret in opposite ways?',
        'How does the author use shadows, misdirection, or half-truths to keep you questioning appearances?',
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
      it: 'Un magnifico sole dorato Art Nouveau con raggi fluenti sopra un giardino di girasoli luminosi, farfalle e un destriero bianco gioioso.',
      en: 'A magnificent radiant Art Nouveau golden sun shining over a walled garden of sunflowers, luminous butterflies, and a joyful white steed.',
    },
    keywords: {
      it: ['Gioia', 'Chiarezza', 'Vitalità', 'Verità svelata'],
      en: ['Joy', 'Clarity', 'Vitality', 'Illumination'],
    },
    literaryDescription: {
      it: 'Il Sole porta calore, schiettezza e rivelazione in piena luce: i dubbi si dissolvono e la gioia di vivere emerge senza difese. Anche nei romanzi più cupi, invita a cercare i momenti di autentica felicità o le verità finalmente dette ad alta voce.',
      en: 'The Sun brings warmth, candor, and full daylight—dissolving doubt and letting unfiltered joy shine through. Even in darker books, it invites readers to spot moments of genuine delight or truths finally spoken aloud.',
    },
    discussionHints: {
      it: [
        'Qual è il momento più luminoso, divertente o sinceramente gioioso del libro—quello che rileggeresti volentieri?',
        'Quando finalmente la luce dissipa un equivoco o una menzogna, quale effetto ha sui personaggi?',
        'Quale personaggio irradia calore e autenticità, portando sollievo anche nelle circostanze più dure?',
        'Che cosa hai amato senza riserve di questo libro, al di là di ogni analisi critica?',
      ],
      en: [
        'What is the warmest, funniest, or most genuinely joyful scene in the book—one you would gladly reread?',
        'When daylight finally exposes a misunderstanding or secret, how does clarity liberate the characters?',
        'Which character radiates candor and warmth, bringing light even into difficult chapters?',
        'Setting critical analysis aside for a moment, what did you wholeheartedly delight in about this book?',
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
      it: 'Fasci di luce dorata che scendono tra nuvole indaco attorno a una tromba celeste, risvegliando figure luminose da acque stellate.',
      en: 'Radiant golden beams descending through parting indigo clouds around a celestial trumpet, awakening luminous figures from starry waters.',
    },
    keywords: {
      it: ['Risveglio', 'Chiamata', 'Resa dei conti', 'Redenzione'],
      en: ['Awakening', 'Calling', 'Reckoning', 'Redemption'],
    },
    literaryDescription: {
      it: 'Il Giudizio è il momento della chiamata e della resa dei conti con il passato: fare i conti con chi siamo stati per decidere chi vogliamo diventare. Nelle storie segna i grandi risvegli di coscienza, il perdono o il rifiuto della redenzione.',
      en: 'Judgement marks the awakening and reckoning with the past—answering an inner call and deciding who to become next. In fiction, it illuminates moments of conscience, hard-won redemption, or the poignant refusal to change.',
    },
    discussionHints: {
      it: [
        'Quale personaggio vive un vero risveglio di coscienza e decide finalmente di rispondere alla propria chiamata?',
        'In questa storia la redenzione o il perdono sono possibili, oppure alcune colpe restano insanabili?',
        'Quale evento del passato ritorna a chiedere conto nel presente, costringendo tutti a prendere posizione?',
        'Se dovessi riassumere il “verdetto” del libro sulla natura umana, sarebbe indulgente, severo o pieno di stupore?',
      ],
      en: [
        'Which character experiences a true awakening of conscience and finally answers their calling?',
        'Does the book believe in redemption and second chances, or do certain past deeds remain unforgivable?',
        'What unfinished chapter from the past returns to demand a reckoning in the present?',
        'If you summed up the book’s ultimate verdict on human nature, would it be forgiving, fierce, or wonder-struck?',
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
      it: 'Una figura danzante avvolta in seta ametista sospesa dentro una ghirlanda circolare Art Nouveau di alloro dorato e stelle su cielo blu notte.',
      en: 'A triumphant dancing figure draped in shimmering amethyst silk suspended within an opulent circular Art Nouveau laurel wreath and stars.',
    },
    keywords: {
      it: ['Compimento', 'Pienezza', 'Orizzonte', 'Risonanza'],
      en: ['Completion', 'Wholeness', 'Horizon', 'Legacy'],
    },
    literaryDescription: {
      it: 'Il Mondo chiude il cerchio degli Arcani Maggiori: integrazione, senso di compimento e apertura verso un ciclo più ampio. Invita il book club a guardare il libro nella sua interezza—ciò che ha compiuto e il dialogo che lascia aperto fuori dalle pagine.',
      en: 'The World completes the Major Arcana cycle—integration, arrival, and the opening of a wider horizon. It invites the book club to step back and view the book as a living whole, celebrating what it achieved and what keeps echoing beyond the final page.',
    },
    discussionHints: {
      it: [
        'Il finale chiude il cerchio in modo appagante per te, oppure lascia fili aperti che ti piacerebbe continuare a seguire?',
        'Quale tema o immagine di questo libro continuerà a dialogare con te anche tra qualche mese?',
        'Se dovessi abbinare questo romanzo a un altro libro, film o brano musicale per completare il suo “mondo”, cosa sceglieresti?',
        'Con quale singola parola o immagine saluteresti questo libro al termine della nostra discussione?',
      ],
      en: [
        'Did the ending bring the story full circle in a satisfying way, or leave lingering threads you wish kept unfolding?',
        'Which theme, character, or image from this book will still be resonating with you months from now?',
        'If you paired this book with another novel, film, or piece of music to expand its world, what would you choose?',
        'What single word or image best captures what this book means to you as we wrap up our discussion?',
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
