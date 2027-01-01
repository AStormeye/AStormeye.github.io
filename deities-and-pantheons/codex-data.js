/* O Trovador — Codex das Divindades · data
   window.CODEX_DATA = { pantheons: [ { id, name, type, accent, accentDeep, tagline, blurb, deities:[...] } ] }
   Deity schema:
     name, fullName, headerLabel, tagline, epithets,
     img, img2, hasArt,
     animal, colors[], symbol,
     p1, p2, concerns[], edictsShort[], anathemaShort[],
     attr, font, sanct, skill, weapon, domains, altDomains, spells,
     fullParas[], edictsFull[], anathemaFull[], pending(optional)
*/
window.CODEX_DATA = {
 "pantheons": [
  {
   "id": "antarian",
   "name": "The Antarian Pantheon",
   "type": "Major Pantheon",
   "accent": "#e2911c",
   "accentDeep": "#c26a12",
   "tagline": "The faith of humanity, built on creation, prophecy, and the Messiahs.",
   "blurb": "Aldar's children are the gods who shaped humanity from divine blood and hold the barrier against the Fae. The seven rule creation, wild magic, and arcane law, and three of them are Messiahs.",
   "lore": {
    "origin": [
     "Before the Ninth World existed, the space of creation was inhabited by beings of vast power whose motions gave shape to the cosmos and origin to the worlds preceding this one. Aldar was among them. While others moved to create and to compete, he remained still and deliberate, watching eight prior creations form and fail.",
     "When the last of those worlds collapsed and the gods who had built it fell silent or withdrew, Aldar acted. He sought out two others who had also held back from the earlier cycles, Vandux and Cástia, and the three together turned their attention to the elemental force drifting formless through the void, raw matter left over from existences already ended. Aldar imposed his will on the elemental spirits remaining from those collapsed creations, binding them to his design, and from their substance he drew the material from which the Ninth World was built. Cástia and Vandux organized what was necessary to sustain it: the laws governing time and space, the network of magical lines running through the creation's fabric, and the other creatures that would share the world with its intended inhabitants.",
     "Those inhabitants were humanity. Aldar shaped them from his own blood and power and made them foreseeing, creative, and ambitious, in the image of a god who plans before he acts. The faith teaches that humanity was the world's purpose from the beginning."
    ],
    "sects": [
     {
      "name": "Steel Saints",
      "subtitle": "The largest and most politically consequential sect",
      "paragraphs": [
       "The Steel Saints are the largest and most politically consequential sect of the Antarian Pantheon. Their structure mirrors a military hierarchy, in which authority flows downward through ranks of command and the organization's mandate precedes any individual concern. That mandate has three components: defending the human race through politics and the sword, unifying the nations bound by Aldar's bloodline under a common purpose, and eliminating any concentration of Xeno corruption within reach.",
       "Their devotional focus is the most martial corner of an already martial faith: Aldar and his three recognized Messiahs, Marduk, Ianbadev, and Ariela. Those divine powers express themselves in civic life through the Steel Saints. Inquisitions against corruption are organized under the sect's authority. Blood Hunts, coordinated campaigns against non-human elements deemed hostile to human civilization, are conducted with its endorsement and logistical support. The arms and training it provides make its members among the most consistently equipped fighters in any region where Antarian culture holds sway.",
       "Membership is restricted to humans. Practitioners of non-divine magic are ineligible."
      ],
      "symbol": "A purple coat of arms bearing six weapons arranged clockwise: a silver sword, a gold sword, the blunt end of a black lance, a scarlet sword, a second gold sword, and the sharpened end of a black lance.",
      "colors": "purple, silver, red",
      "benefits": "Training in social skills or religious knowledge; proficiency with the signature weapons of Aldar, Ariela, Ianbadev, and Marduk; access to equipment and derivatives made from Red Iron; shelter at sect refuges; reduced prices for arms, armor, and sacred equipment supplied through the sect; financial support for investigations into crimes against humanity or hostile Xeno activity.",
      "edicts": [
       "Defend the human race as a collective; treat actions against humanity as a primary concern that supersedes all other obligations",
       "Collaborate with Inquisitions and Blood Hunts when summoned; maintain sect secrets, kingdom intelligence, and ecclesiastical information without exception unless fulfilling the first obligation requires otherwise",
       "Contribute annually to the sect in material, funds, or service"
      ],
      "anathema": [
       "Collaborate with any action that could weaken the human race as a whole",
       "Strengthen the position of a non-human unless doing so is strictly necessary to fulfill the first obligation",
       "Accept membership from a non-human or from a practitioner of non-divine magic"
      ]
     },
     {
      "name": "The Arcane Trinity",
      "subtitle": "Institutional authority over all things supernatural",
      "paragraphs": [
       "The Arcane Trinity holds that the gods of magic require an institutional presence in the world, an organization capable of studying, acquiring, containing, and policing all things supernatural within its reach. The sect worships Cástia, Vandux, and Cyx jointly, drawing on each deity's particular relationship with the magical framework of the Ninth World. It has become the dominant religious authority in Kastoy and is recognized across multiple kingdoms as the primary institutional resource for supernatural threats and magical inquiry.",
       "Their work is practical before it is devout in the conventional sense. They maintain libraries, license the use of dangerous magical objects, locate and contain artifacts removed from secure custody, fund expeditions to ruins where magical material may be recovered, and investigate supernatural disturbances that local authorities cannot address. Devotion runs alongside this operational work and does not drive it. A member of the Arcane Trinity who neglects the sect's investigations in favor of ritual observance will not be a member for long.",
       "Membership is restricted to practitioners of non-divine magic."
      ],
      "symbol": "An eye suspended above a vortex caught within a portal.",
      "colors": "blue, white, gold",
      "benefits": "Training in magical knowledge; access to the sect's libraries and knowledge repositories; reduced prices for magical components and items for magic users; authorization to handle magical artifacts and dangerous objects; financial support for expeditions to ruins whose findings will benefit the sect.",
      "edicts": [
       "Submit any artifact or dangerous magical object in your possession to the sect, or report its location if you cannot retrieve it yourself",
       "Collaborate with the sect in investigations, expeditions, and research when called upon",
       "Contribute annually to the sect through monetary donations, research findings, or newly documented magical discoveries"
      ],
      "anathema": [
       "Practice dangerous or unlicensed magic",
       "Retain a dangerous artifact without sect authorization when the sect has the means to secure it",
       "Accept membership from a practitioner of divine magic"
      ]
     },
     {
      "name": "The Azurri Nobility",
      "subtitle": "Guardians against uncontrolled wild magic (the Evanescence)",
      "paragraphs": [
       "The Azurri Nobility exists because Guilhermo Azurri survived something that should have killed him, and because no institution except Cyx's church was willing to do anything useful about it.",
       "Azurri was a rare case. He developed the Evanescence, an uncontrolled manifestation of wild magical ability arising without formal training to manage it, and survived the condition into adulthood through sheer will. Marduk recruited him during that period, recognizing a potential the Evanescence had not destroyed, and Guilhermo served as one of the Messiah's closest followers during the campaign against the Archlich. When Marduk ascended, Guilhermo turned his full attention to the condition that had nearly taken his life and to the danger uncontrolled wild magic represented to the world.",
       "The church of Cyx provided funding, arranged the treatment and training of other Evanescents he located, and secured noble titles, generally the lowest available rank in the relevant region, for those who entered the organization. The result is the Azurri Nobility. Its members call themselves Nobles, and their detractors call them Azurros. They hold that the obligation to watch magic belongs to them above even the Arcane Trinity, and they work in tandem with the Trinity's institutions to pursue that end.",
       "The sect operates by conscription. Members hold the authority to recruit other individuals to assist in their work, on a temporary or permanent basis, by offering amnesty, settling debts, or exchanging influence. This authority is formalized by the church of Cyx and has been exercised against more prominent figures than most expect.",
       "Membership is restricted to humans carrying the Evanescence condition. No heirs may be held while a member is active. Noble titles may be transferred only to confirmed apprentices at retirement."
      ],
      "symbol": "A one-eyed face, the left eye absent, crowned with a blue diadem.",
      "colors": "blue, gray, silver",
      "benefits": "Proficiency with any weapon; use of Arcane Trinity and Steel Saints facilities when pursuing a magical threat; financial support from the sect for operations aimed at neutralizing such threats; authority to conscript other individuals, temporarily or permanently, by negotiation or coercion, to assist in operations; a noble title, generally the lowest available in the member's region of origin.",
      "edicts": [
       "Contribute consistently to the work of the sect; neutralize magical threats within your reach",
       "Use sect facilities, noble title, and conscription authority exclusively in service of neutralizing magical threats",
       "Report individuals you encounter who carry the Evanescence condition to the sect"
      ],
      "anathema": [
       "Produce or acknowledge heirs while affiliated with the sect",
       "Use your noble title or sect authority for purposes unrelated to the sect's mandate",
       "Transfer your title to anyone other than a confirmed apprentice upon retirement",
       "Accept membership from anyone who does not carry the Evanescence condition or from a non-human"
      ]
     },
     {
      "name": "The Silver Cross",
      "subtitle": "Seekers of the two lost Messiahs, Eidala and Irothellos",
      "paragraphs": [
       "The established Antarian orders view the Silver Cross with greater discomfort than any other sect, because its founding premise is that the official count of Aldar's Messiahs is wrong.",
       "Briana of Etoia, an itinerant inquisitor, founded the sect in 103 of the Fourth Era, one year after Ariela's ascension, following fieldwork in the Shattered Valley and a funded expedition into the newly exposed ruins of Old Antarion. Her position, documented and still taught, is that two Messiahs whose names history does not record, the siblings Eidala and Irothellos, existed and were captured by enemies of the human race. Briana claims that Eidala answers prayers, that the goddess remains alive somewhere in Eion, held against her will, and that her brother Irothellos is farther still but recoverable through Eidala.",
       "The Innocentary Knights, paladins of the sect blessed through Eidala's power, travel across Eion seeking any evidence of the two lost Messiahs' whereabouts. The sect's devotional structure is unusual by Antarian standards. Its members maintain vows of chastity and benevolence, prefer peaceful resolution of conflict, and avoid taking sentient lives where any alternative exists. The vows are also practical, since the mission requires sustained travel, broad access, and the goodwill of populations across many jurisdictions that would otherwise be hostile.",
       "The older Antarian sects regard the Silver Cross as heretical for asserting Messiahs the tradition does not recognize. The Silver Cross regards the older sects as incomplete in their count.",
       "Membership is open to humans and to those of mixed human heritage."
      ],
      "symbol": "A silver galloping unicorn with a scarlet shadow.",
      "colors": "silver, white, scarlet",
      "benefits": "Training in healing techniques or negotiation; access to divine magic; shelter at sect temples; funding for extended travel.",
      "edicts": [
       "Actively seek evidence of the whereabouts of Eidala and Irothellos",
       "Mediate conflicts and propose peaceful resolutions before endorsing violence",
       "Maintain the vows of chastity and benevolence while affiliated with the sect"
      ],
      "anathema": [
       "Kill a human or other sentient creature when any viable alternative exists",
       "Refuse mediation in a conflict within your reach and capacity",
       "Abandon the active search for the lost Messiahs while affiliated with the sect"
      ]
     }
    ],
    "beliefs": [
     {
      "title": "The Wars of Inheritance",
      "paragraphs": [
       "The Antarian faith teaches that the Ninth World was made for humanity. Aldar planned a creation in which his children could flourish, and for a time that plan held. What ended it was the arrival of the Fae.",
       "The Fae came from a prior world that had failed, and whose gods had failed with it, which left them without a home or a legitimate claim to any new one. They coveted what Aldar had built for his children, and they entered through what the faith calls the Fae Lands, seeking to seize what they could not create.",
       "Aldar drove them back by force, and humanity fought alongside him. The fighting was proceeding toward a conclusion when Cástia's intervention changed the terms of the war by giving the Fae access to the magical lines of the Ninth World. Aldar repelled the invasion nonetheless. From his wounds in that conflict was drawn the barrier that prevents the Fae Lords from returning to this creation in their full power. The war is over and the barrier holds, but its cost lives in Aldar's body, and the faith does not permit its faithful to forget it."
      ]
     },
     {
      "title": "The Creation of the End",
      "paragraphs": [
       "During the fighting with the Fae, a structural problem in the war became visible. The Fae could not be killed in any permanent way, because their existence continued independently of physical death. The humans they fought against were mortal, and their losses were final. The disparity was significant enough to alter the conflict's course.",
       "A solution was found. A woman recorded only as a priestess of Cástia, her name not preserved, was appointed to a function that had not previously existed. She would gather the souls of the dead and carry them to the between-worlds, where they would await a new purpose. By introducing finality into Fae death, she rebalanced the war. She is remembered only as the Reaper. Her task was necessary but not glorious, and those who recorded her work were not careful about preserving her name. Over subsequent eras the Reaper became conflated with the concept of death itself, an identification the faith neither promotes nor corrects."
      ]
     },
     {
      "title": "The Betrayal of Cástia",
      "paragraphs": [
       "During the invasion, Cástia did not fight. Aldar engaged the Fae directly and Vandux maintained deliberate neutrality, but Cástia moved toward the invaders out of curiosity. She found a people condemned to extinction by Aldar's victory, exiles without a world, and she chose to share her magic with them.",
       "Whether her motive was compassion or caprice, the outcome was the same. The moment she did so, the Fae gained access to the Ninth World's magical lines, and the first permanent deaths on the human side followed. Aldar censured her for it. She answered that the world they had built was the work of all three of them, not his alone, and that she saw room in it for the Fae. Vandux sided with her. Aldar accepted the outcome because no alternative was available.",
       "The Antarian faith does not pretend this event did not happen, since too much that came after depends on its having occurred. It teaches that Cástia's action was an error, made for reasons that remain her own, and that its consequences were too severe for the faith to call it wisdom simply because a god chose it. A god may be wrong. Cástia was."
      ]
     },
     {
      "title": "Maldrith, the Devourer of Prophecy",
      "paragraphs": [
       "In the earliest nights of the Draconic Tyranny, Eastarus, the Laughing Goddess, sought to undermine the advantage Aldar's people held, the capacity for foresight. Repeatedly denied access to Aldar's prophetic network, she devised a cruder approach. She abducted Sarithiel of the Shattered Star, a priestess of the Fae, and from that act produced Maldrith, the Devourer of Prophecy, born when the three moons aligned under the ill omen called the Eye of the Wolf.",
       "Maldrith descended on the settlement of Tarvignon and killed the faithful there, evading Aldar's seers entirely. The Aldarian Inquisition, led by High Inquisitor Morven the Radiant, tracked and destroyed the creature. The victory was real but incomplete, because the curse Eastarus had woven into Maldrith's birth ensured that the Devourer would be reborn every one hundred and twenty-five years, each time the Eye of the Wolf returns. The last Eye of the Wolf came in 110 of the Fourth Era.",
       "Aldar discerned the pattern through divine insight and has sent visions to his prophets at the opening of each new cycle since. The Inquisition locates Maldrith through those visions and destroys it again. The faithful regard this perpetual war as proof that Aldar's foresight is equal to anything Eastarus can devise."
      ]
     },
     {
      "title": "The Winged Serpents",
      "paragraphs": [
       "The dragons were not native to this world. The Fae brought them into it as an act of desperation.",
       "In the final stages of the Wars of Inheritance, the Fae faced defeat. In response they invoked creatures from another failed world, beings of immense power who had been confined there and wanted out. The Fae offered them a place in the Ninth World in exchange for their service in the war.",
       "The dragons accepted, and they won the war. Then they did what the Fae had not accounted for. They turned on those who had summoned them, took the world for themselves, and began the Draconic Tyranny. Aldar, weakened by his wounds from the Wars of Inheritance, could not prevent it and was barred from his own creation."
      ]
     },
     {
      "title": "The Messiahs",
      "paragraphs": [
       "Exiled from the Ninth World, Aldar cannot intervene with the directness the Wars of Inheritance had required. He maintains constant watch over his people, but direct action consumes a portion of his power that takes centuries to recover. At great cost and long intervals, he can manifest an avatar within the world for a limited time. In that time, he fathers a child, a son or daughter who inherits enormous power and a precise understanding of what that power is for.",
       "Three such children were recognized in Antarian history and are now worshipped as gods within this pantheon. The church counts Marduk first, Ianbadev second, and Ariela third.",
       "Marduk, the first Messiah, was born during the Kagol Empire. His feats as a soldier, his refusal to obey suicidal orders he judged without merit, and the rebellion he led against the empire's corruption all concluded in his ascension, with the liberation of the world from the dragons and the imprisonment of the Archlich, which closed the Second Era.",
       "Ianbadev, the second, was born during the worst period of Elsur's expansion. He infiltrated the occupied territories, destabilized the Elsur Dominion's command structure, and assembled a coalition of enemies capable of ending it. He died in the final battle against the deity behind the conspiracy and ascended at the moment of his death.",
       "Ariela came between Marduk and Ianbadev, but the church's rule of succession places her third. The faith describes her as having lived closest to what a Messiah is meant to be. She fought where the fighting was worst, outlived the conflict she had been born into, and guided the free peoples of Eion through the second war against the dragons. She ascended in 102 of the Fourth Era."
      ]
     },
     {
      "title": "The God of the End",
      "paragraphs": [
       "Before Elricon, death was administered by the Reaper, a being whose origins the faith traces to the mortal woman appointed during the Wars of Inheritance, elevated over centuries into something that resembled divinity without fully becoming it. She was respected as a necessary function is respected, but she was not worshipped.",
       "Elricon ended that arrangement. In the period known as the Year of Death's Silence, the necromancer from Sillux fought the Reaper across a sustained campaign, endured the full divine power Aldar had granted her, and defeated her. He assumed her function and her authority. The other gods of the pantheon rejected him initially, but Aldar interceded and his position was accepted.",
       "He is not worshipped within this pantheon. The Antarian faith recognizes Elricon as a necessary figure, an administrator of death more capable than his predecessor, and instructs its faithful to regard him as a servant of the greater divine order with no independent claim on devotion. What the Terminus Court does with him is the Court's business."
      ]
     },
     {
      "title": "Ariela's Host",
      "paragraphs": [
       "Ariela lacked the raw physical force that marked Marduk and the concentrated personal genius of Ianbadev. Her gifts were the foresight she inherited from Aldar and the capacity for command. When Aldar sent her into the world, he also sent her an army of two hundred angels, nearly all of them women bearing gleaming arms and white wings, who served as her Host and guaranteed the battles she could not win through her gifts alone.",
       "The Host was not the first appearance of such beings in this world, but it was the first time they were seen fighting openly beside humanity. Accounts from the period consistently document the effect on morale. The presence of a single Triumph Angel was sufficient to renew a battered battalion's will to continue, and soldiers prayed for Ariela's appearance in circumstances that had exhausted every other source of hope.",
       "One angel stands apart from the Host. Nergal, male, his expression habitually hostile, his two pairs of wings broad enough to shelter horses, serves as Ariela's personal guardian, her confidant, and what the faith describes as a last resort that has never been necessary to deploy. From this last characterization came the tactical phrase a flight of Nergal, the final measure held in reserve until no alternative remains."
      ]
     },
     {
      "title": "The Clash of the Four",
      "paragraphs": [
       "In 101 of the Fourth Era, the Council of the Five Weapons was conducting its regular session, the gathering at which weapons conferring council membership were submitted and voting rights assessed, when the Elsur Empire attempted to retain its seat at any cost. The Dominion invoked Thol Elsur himself to enforce its position.",
       "Aldar's response was immediate. He sent Marduk to face the Storm Lord, accompanied by Jarizan, the elemental god of fire and conflict. A fourth divine presence also participated in the battle that followed, which leveled the center of Troriad, ended the Black Hawks after a century of existence, and dissolved the Council of the Five Weapons permanently. No record identifies who that fourth party was or what they contributed to the outcome. The faith preserves the absence without commentary."
      ]
     },
     {
      "title": "The Fate of Souls",
      "paragraphs": [
       "When an Antarian dies, Elricon, the God of the End, judges the soul. The criteria are concrete: whether the deceased lived according to the traditions and values of the Antarian gods, honored those obligations through their conduct, and met their death in a manner consistent with that commitment.",
       "If that standard is met, the soul is guided to the Eternal Fields, the realm where the faithful reside alongside the gods who shaped their lives and the ancestors who held the same values before them.",
       "Those who fell short, the criminal, the faithless, and those who abandoned Antarian tradition while alive, are not sent directly to rest. The soul is placed into service as a guardian of those same Fields, as a divine messenger, or in other functions assigned by the gods. This service has no fixed term. It continues until the Antarian gods judge the debt cleared and admit the soul to rest among those who earned it directly."
      ]
     }
    ],
    "relations": [
     {
      "name": "Fae Lords",
      "stance": "Hostile",
      "quote": "\"With a Fae, you only negotiate at swordpoint.\" — Sermons of Ianbadev",
      "paragraphs": [
       "The Antarian faith has a precise accounting of what the Fae are: beings from a world that failed, who invaded a creation that was not theirs because they had nowhere else to go. The Wars of Inheritance left a declared grievance on the Antarian side that has not been formally withdrawn. The Concordat of Blood and Sand, signed in 17 of the Fourth Era, ended active conflict with the Pantheon of Tebas, but no equivalent agreement governs the Antarian relationship with the Fae Lords. Hostility is the default, and it is doctrinal.",
       "The faith is nevertheless open to practical distinctions within its broad position. Dalantherion's reputation with a longsword is treated as real by Antarian duelists who have reason to assess such things. The destructive force attributed to Dareth'Shaellen carries genuine professional respect among Antarian military clergy. Individuals dedicated to Aiene, in her aspect as a goddess of precise physical technique, are quietly sought out by duelists and those who practice formalized combat. Trial by Duel, as administered by the Fae sect called the Judges, is accepted across Antarian territories as a legitimate method of dispute resolution, and the Judges themselves are extended a working respect that does not translate into broader goodwill toward the Fae Lords.",
       "The Antarian faith does not accept the Fae creation narrative. The one element it does accept, that the Fae are not native to the Ninth World, is exactly the part that confirms the Antarian position that they came from somewhere else, uninvited. The rest of the Fae account of origins is treated as self-justifying mythology. The Antarian creation narrative, in the faith's view, is simply accurate."
      ]
     },
     {
      "name": "Pantheon of Tebas",
      "stance": "Armistice",
      "quote": "\"A few hours in the desert and you begin to imagine things. A few days and the sand offers you a life. Years in it, and you start naming serpents the size of mountains and calling them gods.\" — Sermons of Aldar",
      "paragraphs": [
       "The Concordat of Blood and Sand, signed in 17 of the Fourth Era, ended centuries of active doctrinal conflict between the Antarian Pantheon and the Teban faith. The peace that replaced it is maintained by mutual strategic interest, without any convergence of belief. The Antarian position on Teban theology is that it is a heresy produced by prolonged contact with non-human races, a corruption of genuine Antarian tradition through Xeno influence. The Tebans are considered brothers in their opposition to non-human dominance and wrong in almost everything else.",
       "The Antarian faith does not recognize the Teban gods as genuine divine powers. It views them as distorted aspects of the true pantheon, warped beyond recognition by the Teban cultural environment. This view is held without particular hostility at the personal level, because the Tebans are human, and humans are owed a different kind of patience than Xenos. The productive interactions between the faiths concentrate at the sect level. The Vigilants of Dalarid receive acknowledgment and a working degree of respect from Antarian religious institutions, and members of the Society of the Speaking Dead are received in Antarian magic-practicing communities and citadels for purposes of necromantic study and exchange.",
       "The peace is armed. Antarian clergy do not trust the theological direction Tebas has taken, but they do not move against it while the Concordat holds."
      ]
     },
     {
      "name": "Terrestrial Pantheon",
      "stance": "Indifferent",
      "quote": "\"They name mountains, believe oceans have their own will, look for gods that do not exist, and hold that the world, built by our creators' hands, is something that lives on its own. What the rejection of divine truth produces, in those left to find it independently, is every variety of strange and heretical cult. While their prayers stay limited to their own isolation and their own insignificance, we reserve for them only our pity and our compassion.\" — Edict of the Blood Inquisitor",
      "paragraphs": [
       "After Aldar, Cástia, and Vandux built the Ninth World by imposing order and purpose on the elemental forces that permeated the void, those forces became tools of creation, the material from which a world was made. The Antarian faith holds that they were always only that. Worshipping them as though they were divine powers with their own intent is, at best, a product of ignorance and, at worst, evidence of Xeno influence on the practitioner's theology.",
       "When humans practice Terrestrial devotion, the Antarian faith's official position is that they are the product of a poor education or of conscious rejection of Antarian truth, misled people who might be recovered if properly addressed. When non-humans practice it, they are Xeno heretics by definition, which requires no further analysis. When a practitioner of any background demonstrates magical ability that they attribute to Terrestrial powers, the Antarian interpretation is that something unknown and hostile is providing that power while concealing its true nature.",
       "The Terrestrial Pantheon's sectarian structure is largely unknown to Antarian clergy outside border regions. The geography that separates the two faiths' primary territories limits meaningful contact to a thin strip of overlap where neither position is strong enough to act on its beliefs without restraint."
      ]
     },
     {
      "name": "Terminus Court",
      "stance": "Friendly",
      "quote": "\"Their existence is tolerated by Aldar's mercy alone, perhaps as a reminder, for the Xenos who might benefit from it, that death comes to all things regardless of what they are.\" — Teachings of Aldar",
      "paragraphs": [
       "The Antarian faith's relationship with the Terminus Court is one of the most straightforward cross-pantheon arrangements in Eion. The Court's servants, known as Cenobites, administer the passage of souls and resist the creation of undead. Both functions are things the Antarian faith would prefer someone perform, and the Cenobites perform them reliably.",
       "Antarian theology holds that Elricon took the Reaper's function and improved it, and the Antarian gods accepted him. The faithful are not asked to worship him, since he is a servant of the divine order, but they are asked to treat his servants with respect and to make use of their expertise on questions relating to the fate of souls and the mechanics of death.",
       "Cenobites are welcomed in Antarian regions while they keep to administering death's passage and fighting the undead. They are not invited to involve themselves in religious disputes or political matters, and those who have done so have found the welcome extended to them withdrawn with considerable efficiency. The working arrangement suits both parties. The Cenobites obtain cooperation in territories that would otherwise be hostile to non-human religious institutions, and the Antarian faith obtains expert service in a domain it acknowledges as Elricon's."
      ]
     },
     {
      "name": "The Patrons",
      "stance": "Hostile",
      "quote": "\"How could you worship a god that refuses to reveal its true origin?\" — Sermons of Aldar",
      "paragraphs": [
       "The Antarian faith regards the Patrons as a particularly irritating form of heresy because the Patrons' theology drew heavily from Antarian tradition in its formation and then corrupted what it borrowed. The Abbots who follow the Patrons often began with Antarian belief or come from Antarian cultural backgrounds, and the faith finds it more offensive to see its own framework distorted than to encounter a theology that originated elsewhere.",
       "The Patrons' gods are mysterious by design. Their origins are obscure, their purposes are ambiguous, and their relationships with their followers are indirect. The Antarian faith teaches that this ambiguity is concealment, that whatever conceals its nature has a reason for doing so, and that the reasons available to a divine power that hides itself are not favorable. When Antarian instructors ask how anyone could worship a god that refuses to say what it is, they expect a specific answer: you cannot, and you should not.",
       "The Patrons' sectarian structure is almost entirely unknown to Antarian institutions, a result of both the Patrons' deliberate insularity and the fact that the two faiths' adherents rarely occupy the same territories for extended periods."
      ]
     },
     {
      "name": "Avatars of Vice",
      "stance": "Hostile",
      "quote": "\"The exaltation of the vile, the impure, excess, and hubris. The Avatars and their devotees are exactly what we fight against, what we refuse, and what we consider beyond redemption. Only the pyre or the blade are adequate responses.\" — Sermons of Aldar",
      "paragraphs": [
       "Contact between the Avatars of Vice and the Antarian Pantheon is as predictable as contact between fire and anything flammable. The Antarian faith makes no attempt at neutrality on this question. The Avatars thrive on the corruption of exactly those virtues the Antarian faith cultivates: discipline, loyalty, sacrifice, and the subordination of individual desire to collective human flourishing. The Avatars want those virtues perverted and the Antarians want them preserved, and there is no position between these that both sides can occupy.",
       "The Antarian faith holds that three of Aldar's promised Messiahs never reached the world because the Avatars intervened to prevent it. This accusation is not universally verified even within the faith's own theological tradition, but it is widely believed, and it shapes the intensity with which the three Great Avatars are treated as enemies of the pantheon. Natas and Marduk are understood as natural opposites, gluttony against valor, and so are Absalom and Aldar, pride against creation's purpose. Naphime and Ianbadev's polarity is less formally articulated but equally recognized.",
       "Every Antarian Inquisition targets the Avatars' rites, called Masquerades, for active destruction. The sect known as the Pact-Makers is treated as a direct rival to Antarian chivalric orders such as the Silver Cross and the Azurri Nobility. The institutional competition between them is maintained through surveillance, counter-recruitment, and whatever covert resources the Steel Saints and Arcane Trinity can bring to bear without prompting escalation they are not prepared to manage."
      ]
     }
    ]
   },
   "deities": [
    {
     "name": "ALDAR",
     "fullName": "ALDAR, the Ever-Bleeding",
     "headerLabel": "Antarian Pantheon · The Creator",
     "tagline": "the Ever-Bleeding · Father of Humanity · the Foresighted",
     "epithets": "Father of Humanity · the Creator · the Foresighted · the Ever-Bleeding",
     "img": "art/aldar-src.webp",
     "img2": "art/aldar-2.webp",
     "hasArt": true,
     "animal": "hawk",
     "colors": [
      "#ffffff",
      "#9c2f26"
     ],
     "symbol": "The Evolution, two crosses joined at the lower tip, the lower cross red and the upper cross silver.",
     "p1": "Aldar appears as a man of serene expression in white robes stained red by wounds that never close. The faith teaches that humanity was shaped from his sacred blood. The wounds record the Wars of Inheritance, and every falling drop is the price of the barrier that holds the Fae Lords back from creation.",
     "p2": "Along with life, he gave his children foresight. Barred from his own world by the combined force of the dragons, he watches, warns his prophets, and sends what help he can. The Messiahs are the clearest form of that help, and entering the world himself costs him centuries of recovery.",
     "concerns": [
      "humanity",
      "prophecy",
      "creation",
      "civilization",
      "protection"
     ],
     "edictsShort": [
      "Defend the human race collectively.",
      "Transmit divine visions without distortion.",
      "Keep health, discipline, deliberate conduct."
     ],
     "anathemaShort": [
      "Betray or weaken the human race.",
      "Suppress or falsify a prophetic vision.",
      "Shelter a Blood Hunt's target without cause."
     ],
     "attr": "Wisdom or Constitution",
     "font": "harm or heal",
     "sanct": "can choose holy or unholy",
     "skill": "Society",
     "weapon": "double-bladed sword",
     "domains": "Duty · Protection · Truth · Vigil",
     "altDomains": "(alt. Creation · Knowledge)",
     "spells": "command (1st) · augury (2nd) · zealous conviction (6th)",
     "fullParas": [
      "Aldar appears as a man of serene expression dressed in white robes stained red by wounds that do not close. His blood is sacred, since the Antarian faith teaches that humanity was shaped from it. The faith sees no weakness in the wounds. They are the record of the Wars of Inheritance written permanently into his body, and every drop that falls is the price of the barrier that holds the Fae Lords back from this creation.",
      "The gift Aldar gave his children along with life was foresight. Few humans are true prophets in the formal sense, but the Antarian faith teaches that the race's capacity for adaptation, its ability to improvise in conditions it could not have predicted, comes from having been made by a god who sees ahead of time. Prophecy runs thin through the bloodline but never disappears.",
      "Aldar did not create the Ninth World alone. Cástia and Vandux contributed their own abilities and knowledge, and without them the world would not be what it is. The faith acknowledges this and teaches it. It also teaches that Aldar's was the originating will, and that the others contributed what he invited them to contribute. The distinction matters to Antarian theology and to Antarian politics.",
      "After the Wars of Inheritance, Aldar was barred from his creation by the combined force of the dragons, and he has not been able to return in any sustained way since. He watches instead. His servants are forewarned, his prophets receive visions, and his children receive what help he can send them without entering the world himself, which, when he manages it at all, costs him centuries of recovery. The Messiahs are the clearest expression of that help.",
      "Clerics of Aldar dress in white and red, maintain careful attention to their health and appearance, and train themselves to manage impulse, so that they act deliberately, as their god acts. Many of them carry genuine divinatory ability. Their symbol, the Evolution, is depicted as two crosses joined at the lower tip, the lower cross red and the upper silver, representing the completed divine act of creation rising above the mortal cost that made it possible.",
      "Servants of Aldar take a range of political stances on the question of non-humans. Some maintain views that are simply dismissive. Others participate actively in Blood Hunts against non-human populations deemed hostile to humanity. By the Fourth Era the more moderate position, tolerating non-human presence so long as it demonstrably benefits the Ninth World, has become the functional standard, though the tolerance it grants is conditional and does not extend to non-humans who contest Antarian authority."
     ],
     "edictsFull": [
      "Defend the human race collectively; treat threats to humanity as your primary concern.",
      "Follow the guidance of Aldar's prophets and transmit divine visions without distortion.",
      "Maintain physical health, personal discipline, and deliberate conduct."
     ],
     "anathemaFull": [
      "Betray or weaken the human race through action or willful neglect.",
      "Suppress or falsify a prophetic vision.",
      "Treat a Blood Hunt's target as a legitimate ally without cause sufficient to fulfill the first edict."
     ]
    },
    {
     "name": "CÁSTIA",
     "fullName": "CÁSTIA, the Mist-Veiled",
     "headerLabel": "Antarian Pantheon · Goddess of Wild Magic",
     "tagline": "the Mist-Veiled · the Mist-Maker",
     "epithets": "Goddess of Wild Magic · the Mist-Maker · the Betrayer (in hostile theological traditions)",
     "img": "art/castia-1.webp",
     "img2": "art/castia-2.webp",
     "hasArt": true,
     "animal": "cat",
     "colors": [
      "#2f6fb0",
      "#4c9c6f"
     ],
     "symbol": "The Mist Vortex, a golden triskele on a blue field.",
     "p1": "Cástia lives in every part of creation that resists being understood, such as wild animals, natural cataclysm, the pull of the tides, and the caprice of the wind. The magical lines of the Ninth World are her weaving, held in discipline by the framework Vandux imposed on them.",
     "p2": "She appears as a woman veiled in mist. No two of her priests describe her the same way, except that her eyes carry the color of whatever constellation hangs overhead. In the Wars of Inheritance she sided with the Fae in sympathy, and she turned to protection when the dragons threatened the world she had helped make.",
     "concerns": [
      "wild magic",
      "nature",
      "mystery",
      "elemental forces",
      "freedom"
     ],
     "edictsShort": [
      "Pursue magical knowledge freely.",
      "Protect the natural world.",
      "Act on your own judgment."
     ],
     "anathemaShort": [
      "Needlessly destroy an ecosystem.",
      "Surrender your will entirely.",
      "Refuse a sincere student knowledge."
     ],
     "attr": "Charisma or Wisdom",
     "font": "heal",
     "sanct": "can choose holy or unholy",
     "skill": "Arcana",
     "weapon": "starknife",
     "domains": "Dreams · Nature · Knowledge · Magic",
     "altDomains": "(alt. Freedom · Time)",
     "spells": "dizzying colors (1st) · dream message (3rd) · contingency (7th)",
     "fullParas": [
      "Cástia is present in every part of the creation she helped build that resists being understood. Wild animals, natural cataclysms, the pull of tides, and the unpredictability of wind are all her work, and in all of them the magic she wove into the world finds expression. The magical lines of the Ninth World's fabric are Cástia's creation, maintained by the structure Vandux imposed on them. Without the lines, his framework would have no material. Without his framework, her lines would be raw energy without discipline.",
      "She appears as a beautiful woman whose silhouette is wrapped in mist and whose aspect is youthful but shifting. No two of her priests describe her the same way. The only constants across all accounts are that she is always a woman and that her eyes always carry the color of whatever constellation is overhead when she is seen. Her conduct is no more consistent. In the Wars of Inheritance she chose sympathy toward the Fae over loyalty to Aldar. When the dragons threatened the world she had helped make, she set that sympathy aside and turned toward protection. When Aldar sent Marduk to break draconic rule, Cástia and Vandux sent Cyx to support him and seal the magical passages, blocking the arcane routes the dragons had used to sustain their hold over the world from outside the World Shield.",
      "The priesthood of Cástia is composed exclusively of women, human or Atar, though the goddess will extend her blessing to anyone who shows her genuine respect, regardless of race or sex. Her clerics wear blue and light green. They do not form hierarchies with the ease that Aldar's clerics do, and their organization tends toward the loose and the informal, reflecting the nature of what they serve.",
      "Her sacred symbol is the Mist Vortex, a golden triskele on a blue field."
     ],
     "edictsFull": [
      "Pursue magical knowledge for its own sake; do not restrict it to those who will use it safely.",
      "Protect the natural world and the creatures within it.",
      "Act on your own judgment when the choices before you are genuinely open."
     ],
     "anathemaFull": [
      "Permanently destroy a natural ecosystem or a population of wild creatures without necessity.",
      "Submit entirely to another's will when your own judgment is available and capable.",
      "Refuse to share magical knowledge with a sincere and capable student."
     ]
    },
    {
     "name": "VANDUX",
     "fullName": "VANDUX, Lord of Mysteries",
     "headerLabel": "Antarian Pantheon · Lord of Arcane Law",
     "tagline": "the Silent One · the Arcane Eye",
     "epithets": "The Silent One · the Arcane Eye · Lord of Arcane Law",
     "img": "art/vandux-1.webp",
     "img2": "art/vandux-2.webp",
     "hasArt": true,
     "animal": "crow",
     "colors": [
      "#1a1a1a",
      "#c9c9d2"
     ],
     "symbol": "The Arcane Eye, a central eye whose pupil is shaped like an infinity symbol.",
     "p1": "Cástia's magic governs the physical and elemental, and Vandux commands the abstract. He created the rules of time and the arcane framework on which her magical lines are suspended, and he organized and regulated every form of magic that mortals practice.",
     "p2": "He is the only entity able to undo or silence the magic of the Ninth World, a power he exercises precisely, publicly, and without warning. He appears as an elderly man in the black of deep night and the silver of stars. He answers prayer with silence, or with a fragment of knowledge that the petitioner must interpret alone.",
     "concerns": [
      "arcane law",
      "knowledge",
      "time",
      "silence",
      "magical order"
     ],
     "edictsShort": [
      "Maintain the order of the arcane.",
      "Catalogue magic for the competent.",
      "Hold to an absolute standard."
     ],
     "anathemaShort": [
      "Use magic carelessly.",
      "Let arcane corruption stand.",
      "Arm the untrustworthy with magic."
     ],
     "attr": "Intelligence or Wisdom",
     "font": "harm",
     "sanct": "can choose holy",
     "skill": "Arcana",
     "weapon": "staff",
     "domains": "Knowledge · Magic · Time · Truth",
     "altDomains": "(alt. Duty · Vigil)",
     "spells": "force barrage (1st) · suggestion (4th) · warp mind (7th)",
     "fullParas": [
      "Cástia's magic governs the physical and elemental, and Vandux commands the abstract. He created the rules of time, organized the arcane framework on which the magical lines Cástia established are suspended, and determined the structures that allow mortal magic to function at all. Every form of magic practiced by mortals was organized and regulated by him. He is the only entity capable of undoing or silencing the magic of the Ninth World, a capability he has exercised precisely, publicly, and without warning when the situation required it.",
      "His historical interventions have been few and surgical. He named the first Black Hawks and blessed that organization, he silenced Berengário during the wars with the Archlich, and he counseled the other gods of the pantheon to accept Elricon's ascension to divine authority over death. He did not accompany any of these acts with extensive explanation.",
      "When he has manifested in the world, Vandux appears as an elderly man of serene and focused expression, with golden skin, short black hair pulled back, a trimmed beard, and eyes that radiate their own faint light, dressed in the black of deep night and the silver of star constellations. He answers prayers with silence, supplications with flashes of knowledge that the recipient must interpret without additional context, and requests for forgiveness with contempt. His servants have come to understand that the silence and the contempt do not come from indifference. Vandux holds them to the same standard he applies to himself.",
      "The priesthood of Vandux admits no women, by the god's explicit design, in symmetry with Cástia's exclusively female clergy. His clerics are men who are focused, meticulous, and wholly devoted to their art, and the black and silver of their vestments match the god's own appearance. Their symbol, the Arcane Eye, is a central eye whose pupil is shaped like an infinity symbol."
     ],
     "edictsFull": [
      "Maintain the order and structure of the arcane; investigate and address violations of magical law.",
      "Pursue and catalogue magical knowledge; make it available to those who demonstrate competence and reliability.",
      "Hold yourself and those who serve with you to an absolute standard; do not tolerate failure that could have been avoided."
     ],
     "anathemaFull": [
      "Use magic carelessly or without accounting for its consequences.",
      "Allow arcane corruption to go unaddressed when intervention is within your power.",
      "Grant magical knowledge to someone who cannot be trusted to use it without causing serious harm."
     ]
    },
    {
     "name": "MARDUK",
     "fullName": "MARDUK, the Dauntless",
     "headerLabel": "Antarian Pantheon · Third Messiah · God of Strength",
     "tagline": "the Dauntless · Son of Aldar · the Archlich's Scourge",
     "epithets": "First Messiah · God of Strength · Son of Aldar · the Young Champion · the Archlich's Scourge",
     "img": "art/marduk-1.webp",
     "img2": "art/marduk-2.webp",
     "hasArt": true,
     "animal": "—",
     "colors": [
      "#9c2f26",
      "#3b3b7a",
      "#c9a24b"
     ],
     "symbol": "The Rebellion and Revolt, a metal emblem of two crossed swords.",
     "p1": "Marduk earned his epithets in a single mortal life of constant incident. He obeyed without complaint any order that rested on merit or legitimate authority. He refused, loudly and at personal cost, any that rested on neither.",
     "p2": "The command to lead the Invincible Armada against the Fae island of Cyratis broke his loyalty to Kagol. Jailed for insubordination, he escaped and launched the Rebellion, which freed the empire province by province. The final battle leveled its capital, imprisoned the Archlich, and returned Marduk to Aldar as a god.",
     "concerns": [
      "strength",
      "valor",
      "rebellion against illegitimate authority",
      "loyalty"
     ],
     "edictsShort": [
      "Obey only earned or legitimate authority.",
      "Finish what you begin.",
      "Pursue physical excellence."
     ],
     "anathemaShort": [
      "Obey a suicidal or unjust order.",
      "Abandon those who depend on you.",
      "Show contempt for genuine courage."
     ],
     "attr": "Strength or Charisma",
     "font": "harm or heal",
     "sanct": "can choose holy",
     "skill": "Athletics",
     "weapon": "greatsword",
     "domains": "Confidence · Duty · Freedom · Might",
     "altDomains": "(alt. Creation · Destruction)",
     "spells": "jump (1st) · haste (3rd) · weapon storm (4th)",
     "fullParas": [
      "Marduk accumulated his epithets in a single mortal life that generated more recorded incident per year than most nations produce in a generation. He was born during the height of the Kagol Empire, entered its military as a young man, and rose through its ranks on tactical brilliance and a personal force of character that his superiors alternately valued and found intolerable. He obeyed without complaint any order he judged to rest on merit or legitimate authority. He refused, loudly and at personal cost, any order that rested on neither.",
      "The order that broke his loyalty to Kagol was the command to lead the Invincible Armada against the Fae island of Cyratis, a shore no human force had ever reached and which the faith understood to be protected by divine Fae power that no mortal army could penetrate. Marduk said so, repeatedly. When his warnings were dismissed and he was jailed for insubordination, he escaped and launched the Rebellion. The march that followed crossed the length of Ortéria, the Endless Sands, and Belmonte before entering the hostile kingdom of Aurora, all in time to warn part of the Armada. It is called the Bold March, and Antarian pilgrims walk its approximate route as an act of devotion.",
      "The march saved part of the fleet. The twelve warriors who joined him during it became his core following. The rest of the Armada advanced against Cyratis as ordered and sank before reaching the coast. What followed was the liberation of Kagol province by province, concluded in the battle that leveled the empire's capital, imprisoned the Archlich, and returned Marduk to Aldar as a god.",
      "He manifested twice more, once while attempting to prevent Thol Elsur's restoration of power through the Elsur Dominion, and once during the Clash of the Four in Troriad, where he arrived alongside Jarizan to meet Thol Elsur in battle. In both manifestations he appeared as he had in life: young, tall, and broad-shouldered, sparse-bearded, his curly hair dented by his helmet, dressed in red and indigo, and carrying his twin golden swords, Rebellion and Revolt.",
      "His followers are jovial, difficult to intimidate, dismissive of hierarchies they have not decided to respect, and fiercely loyal to anyone who earns that loyalty through genuine competence or force of personality. His clerics dress for worship exactly as they dress for battle. Their sacred symbol is a metal emblem depicting two crossed swords."
     ],
     "edictsFull": [
      "Obey only those whose authority rests on genuine merit or legitimate power; contest orders you judge to be suicidal or without purpose.",
      "Complete what you begin; do not abandon a cause or a person you have committed to protecting.",
      "Pursue physical excellence; fight and live as though you were always being assessed by your god."
     ],
     "anathemaFull": [
      "Obey an order you know to be suicidal or deliberately unjust in order to avoid conflict.",
      "Abandon those who depend on you when the situation becomes dangerous.",
      "Show contempt for genuine courage, regardless of who displays it."
     ]
    },
    {
     "name": "IANBADEV",
     "fullName": "IANBADEV, the Indolent",
     "headerLabel": "Antarian Pantheon · Second Messiah · God of Revolution",
     "tagline": "the Indolent · Bearer of the Black Lightning · Scourge of Elsur",
     "epithets": "Second Messiah · God of Revolution · Bearer of the Black Lightning · the Mind-Warrior · Scourge of Elsur",
     "img": "art/ianbadev-1.webp",
     "img2": "art/ianbadev-2.webp",
     "hasArt": true,
     "animal": "—",
     "colors": [
      "#1f7a7a",
      "#3f8f4f"
     ],
     "symbol": "An ascending lightning bolt with a spear tip.",
     "p1": "No birth record exists for Ianbadev, and no city of origin has been confirmed. The faith first knows him from the upheavals inside the Dominion of Elsur, where he distinguished himself even among the Nine and drew the attention of a deity working through that empire.",
     "p2": "He uncovered a conspiracy to unify the world under Elsur and breach the World Shield. He infiltrated the occupied cities, severed supply lines and chains of command, and drove the Dominion into a campaign of devastation that bred its own resistance. He died at the moment of his victory and rose as the Black Lightning he had carried.",
     "concerns": [
      "revolution",
      "strategy",
      "liberation",
      "lightning",
      "exposure of conspiracy"
     ],
     "edictsShort": [
      "Dismantle illegitimate power.",
      "Disrupt conspiracies you can reach.",
      "Build the widest possible coalition."
     ],
     "anathemaShort": [
      "Serve a structure you know is corrupt.",
      "Abandon a coalition before its purpose.",
      "Use the tools of oppression."
     ],
     "attr": "Intelligence or Strength",
     "font": "heal",
     "sanct": "can choose holy",
     "skill": "Society",
     "weapon": "spear",
     "domains": "Confidence · Freedom · Lightning · Might",
     "altDomains": "(alt. Destruction · Truth)",
     "spells": "thunderstrike (1st) · lightning bolt (4th) · divine decree (7th)",
     "fullParas": [
      "No birth record exists for Ianbadev, and no city of origin has been confirmed by historians with access to the relevant period's documents. What the faith knows of him begins with the internal upheavals within the Dominion of Elsur at the height of that empire's expansion. Accounts attest to a figure who distinguished himself even among the Nine, the small circle of dominant actors in the wars of that era, and who drew the personal attention of a deity working through the Dominion as an instrument.",
      "A conspiracy centuries in the making had been working toward a single goal: to submit the world to the Dominion of Elsur's government, then use that unified political structure as the platform from which to breach the World Shield and allow the dragons still beyond it to return. The conspiracy ran through the Order of the Rose and through a deity who never identified itself publicly. When Ianbadev discovered its scope, he did not attempt to confront it directly. He infiltrated the occupied cities, disrupted supply lines, severed chains of command, and forced the Dominion to shift from controlled occupation to total devastation, a shift that produced the very resistance it was intended to suppress. As Elsur's forces burned their way through formerly cooperative territories, the people of those territories had fewer and fewer reasons not to join Ianbadev.",
      "He assembled a coalition of every enemy the Dominion had accumulated, then led it to the final confrontation on a beach at the margins of the World Shield, where for a brief moment the fury of the dragons beyond that barrier was visible to every mortal present. Ianbadev died in that battle, at the same moment as his victory. He ascended as the Black Lightning he had carried in his hands, rising into the sky and returning to Aldar's side, where the faith teaches he serves to this day as weapon and guardian.",
      "His followers are strategists, insurrectionists, and anyone who has decided that the structure they live under is not worth preserving. They understand the difference between overthrowing something corrupt and simply overthrowing something. His sacred symbol is an ascending lightning bolt with a spear tip, and his clerics dress in teal-blue and green."
     ],
     "edictsFull": [
      "Identify corrupt or illegitimate power structures and work toward their dismantling; use infiltration, coalition-building, and patience before open confrontation.",
      "Never allow a conspiracy against the free peoples of Eion to continue once you have the means to disrupt it.",
      "Build alliances across the full range of a common enemy's opponents; do not let perfect alignment be the enemy of necessary coalition."
     ],
     "anathemaFull": [
      "Serve or protect a structure you have identified as corrupt or illegitimate when alternatives exist.",
      "Abandon a coalition you have assembled before its purpose is achieved.",
      "Use the tools of oppression, such as mass civilian punishment and indiscriminate destruction, when targeted action remains possible."
     ]
    },
    {
     "name": "ARIELA",
     "fullName": "ARIELA, the Invincible",
     "headerLabel": "Antarian Pantheon · Third Messiah · Goddess of Triumph",
     "tagline": "the Invincible · the Muse of Victory · Lady of the Host",
     "epithets": "Third Messiah · Goddess of Triumph · the Muse of Victory · Aldar's Chosen · Lady of the Host",
     "img": "art/ariela-1.webp",
     "img2": "art/ariela-2.webp",
     "hasArt": true,
     "animal": "dove",
     "colors": [
      "#ffffff",
      "#6a3fa0",
      "#c9a24b"
     ],
     "symbol": "The Invincible Bulwark, a purple cavalry shield bearing feathered wings, white and black.",
     "p1": "Ariela's mortal name was Berenice. She was exiled young from Belmonte for her visions of vast winged creatures tearing the World Shield apart while the free peoples burned below. She fought wherever the draconic threat demanded, with a precision that others placed somewhere between calculation and prophecy.",
     "p2": "Then Aldar sent the Host, two hundred angels, nearly all of them women with gleaming arms and white wings. It turned a wandering commander into the leader of a force that no institution of her era could match. Soldiers prayed for the arrival of a Triumph Angel, whose presence could restore a spent battalion's will.",
     "concerns": [
      "triumph",
      "leadership",
      "tactical genius",
      "hope",
      "the angelic host"
     ],
     "edictsShort": [
      "Lead with honesty about the risks.",
      "Seek peace, then commit fully.",
      "Honor those who keep fighting."
     ],
     "anathemaShort": [
      "Abandon your command in danger.",
      "Claim a victory that defeated you.",
      "Pursue conflict past its purpose."
     ],
     "attr": "Wisdom or Charisma",
     "font": "heal",
     "sanct": "can choose holy",
     "skill": "Diplomacy",
     "weapon": "lance",
     "domains": "Confidence · Duty · Healing · Vigil",
     "altDomains": "(alt. Freedom · Protection)",
     "spells": "bless (1st) · aerial form (4th) · regenerate (7th)",
     "fullParas": [
      "Ariela's mortal name was Berenice. She was born in Belmonte in the middle of the Third Era, the same era in which Ianbadev was working against the Dominion of Elsur, though the paths of these near-contemporaries never crossed. At a young age she was exiled from Belmonte for her visions, which described vast winged creatures tearing the mountains of the World Shield apart while the free peoples of Eion burned below. She spent her adult life moving between the battles that confirmed those visions, fighting wherever the Order of the Rose or the draconic threat required a response, with a tactical precision that those who fought beside her described as something between calculation and prophecy.",
      "She had no army of her own in those years. She relied on her inherited foresight and on a capacity to extract more from an available force than its officers believed was possible. The arrival of the Host transformed her from a wandering commander into the leader of a force capable of fighting battles no human institution of that era could win.",
      "Every military unit the angels joined documented the same effect on its morale, and soldiers prayed specifically for the arrival of a Triumph Angel.",
      "Nergal's two pairs of wings are black. He has stood at Ariela's side as guardian and confidant since the Host was assembled, a measure held in reserve for situations that her foresight and the Host's capacity cannot resolve. The faith notes, without apparent irony, that he has never been needed for that purpose.",
      "Ariela lived far beyond any normal human lifespan, continuing to fight and advise until her ascension in 102 of the Fourth Era. Her appearance in those last decades differed from her youth only in the certainty of her bearing. She is described as tall and extremely beautiful, with reddish-brown hair and dark eyes, always immaculate in white, whether in dresses, riding clothes, or armor pieces integrated into civilian garments. She always carries the purple shield called the Invincible Bulwark, and Nergal is always somewhere nearby.",
      "Her followers surprise those who expect a martial goddess's servants. They prefer peaceful resolutions, pursue them with genuine effort, and treat avoidance of conflict as a tactical skill. In their theology, combat is a tool used when other tools have been exhausted, and used then with complete commitment.",
      "Her sacred symbol is a purple cavalry shield bearing feathered wings, white and black."
     ],
     "edictsFull": [
      "Lead those who depend on you with honesty about the risks they face and the reasons they are worth taking.",
      "Seek peaceful resolution before committing to violence; when violence becomes necessary, commit to it fully.",
      "Honor those who continue fighting under conditions that justify stopping."
     ],
     "anathemaFull": [
      "Abandon those under your command when the situation becomes dangerous.",
      "Claim victory over something that defeated you.",
      "Pursue conflict for its own sake when the goal it serves has already been achieved."
     ]
    },
    {
     "name": "CYX",
     "fullName": "CYX, the Eternal",
     "headerLabel": "Antarian Pantheon · God of Passages",
     "tagline": "the Eternal · the One-Eyed · Lord of the Cyclopes",
     "epithets": "God of Passages · the One-Eyed · Lord of the Cyclopes · Son of Cástia and Vandux",
     "img": "art/cyx-1.webp",
     "img2": "art/cyx-2.webp",
     "hasArt": true,
     "animal": "—",
     "colors": [
      "#7d7d85",
      "#c9c9d2"
     ],
     "symbol": "The Passage, a gray portal.",
     "p1": "Cyx is the only child of Cástia and Vandux, born in the earliest phase of the Ninth World's creation and bound to duties toward it from his first moment. He has one great eye, centered in his brow, and has used it since birth to watch the passages.",
     "p2": "A passage, for Cyx, is any means of moving a thing without a physical journey, including planar gates, dimensional shortcuts, and transit between worlds or between the layers of this one. The Astral Curtain and the World Shield widened his charge.",
     "concerns": [
      "passages",
      "planar travel",
      "arcane law",
      "surveillance",
      "magical order"
     ],
     "edictsShort": [
      "Guard every passage within reach.",
      "Negotiate before you punish.",
      "Report violations of travel law."
     ],
     "anathemaShort": [
      "Hide an unauthorized passage.",
      "Seal a lawful passage unbidden.",
      "Ignore a known disruption."
     ],
     "attr": "Intelligence or Dexterity",
     "font": "heal",
     "sanct": "can choose holy or unholy",
     "skill": "Arcana",
     "weapon": "staff",
     "domains": "Magic · Time · Travel · Vigil",
     "altDomains": "(alt. Knowledge · Secrecy)",
     "spells": "tailwind (1st) · planar tether (4th) · teleport (7th)",
     "fullParas": [
      "Cyx is the only child of Cástia and Vandux, a union of both magic gods, born at the earliest phase of the Ninth World's creation, and he has had duties to that creation since the moment of his birth. Those duties occupied him for centuries, and he did not reveal himself to mortals until Marduk's campaign against the Archlich.",
      "He was born with one large eye, centered in his forehead, which he has used since birth to watch the passages. Every means of moving anything from one location to another without a physical journey falls under his scrutiny, including planar gates, dimensional shortcuts, the arcane paths created by the magic gods during the world's construction, and the transit points between worlds and between the layers of this one. The Astral Curtain raised by draconic power and the World Shield that expelled the dragons from Eion's immediate territory both expanded his responsibilities considerably. Cyx has never diminished his attention in response to increased workload.",
      "When Marduk's campaign against the Archlich made his intervention necessary, Cyx took physical form and worked from within the world, systematically sealing the dimensional passages the Archlich used to sustain and project his power. The church of Cástia and Vandux credits their son with this contribution. He did not fight in the field, but he wore down the Archlich's capacity to operate across multiple planes simultaneously, which made the eventual direct confrontation possible. When Marduk ascended, Cyx dissolved his physical form and returned to his work.",
      "His church formed during the decades when he had a body and was present in Eion. Arcanists, scholars, and practitioners of magical travel sought him out to negotiate access and permissions. A smaller number worshipped him genuinely, as they worshipped his parents. From this second group, Cyx selected those whose assistance would be useful and offered them a compact. They would help maintain watch over the passages, and in return they received a portion of his time and knowledge, an extended lifespan, and expanded capability for planar travel. Those who accepted the compact removed their left eye as a sign of devotion. The tradition has persisted through every generation of his church since, including those who were not among the original compacted. His clerics and paladins are called Cyclopes throughout Eion.",
      "When he must manifest, Cyx appears as a man approaching forty, physically imposing, with dark brown hair worn short, a trimmed black beard, and the single large scarlet eye he has had since birth. His clothing is gray and cut in the style of someone who attends meetings where decisions are made. His symbol is the Passage, a gray portal rendered simply and with no ornamentation.",
      "His church does not orient itself around ritual observance or frequent offering. Devotion to Cyx is expressed through work: protecting passages, identifying violators of arcane travel law, locating disruptions in the magical fabric, and sealing whatever irregularities they find. A member of the church who neglects these duties in favor of formal worship would be the first to acknowledge that they had missed the point.",
      "When Cyx encounters violations, he prefers negotiation, exchanges of permission for restrictions on future access, and banishments over immediate punishment and execution. When he encounters a pattern of repeated violations or clear bad-faith agreements, he imposes permanent penalties. He is patient only to the extent that patience serves a better outcome than its absence would."
     ],
     "edictsFull": [
      "Monitor and protect all passages (planar, dimensional, and magical) within your reach.",
      "Negotiate when possible; reserve permanent sanction for those who have demonstrated they will not honor lesser measures.",
      "Report violations of arcane travel law and passage agreements to Cyx's institution."
     ],
     "anathemaFull": [
      "Use an unauthorized passage and conceal it from Cyx's church.",
      "Seal a passage that serves a legitimate purpose without authority to do so.",
      "Ignore a known disruption in the magical fabric when you have the means to investigate it."
     ]
    }
   ]
  },
  {
   "id": "teban",
   "name": "The Teban Pantheon",
   "type": "Major Pantheon",
   "accent": "#1f9bb3",
   "accentDeep": "#16788c",
   "tagline": "Desert gods born from the murder of the First God.",
   "blurb": "The faith of Tebas rose from the catastrophe of the First God's death. Its nine powers rule sun and earth, vengeance and mercy, and they watch the sands and hunt the surviving Deicides.",
   "lore": {
    "origin": [
     "Before the current world took shape, a single deity governed the whole of existence. He is called the First God, or in older litanies the One Who Came Before. He ruled from a citadel of permanent light above the world, and all who died passed through his keeping before moving on to rest elsewhere. The cycle he maintained was self-sufficient and, by the account of Teban doctrine, complete.",
     "Ten of his faithful organized his murder. Teban tradition does not record their motives, only the consequence. The destruction of the First God extinguished the First Light that illuminated his citadel. When it fell, it consumed half the world in fire and left behind the Endless Sands, the great desert that dominates the geography of the Teban heartland to this day. The Spirit Realms sealed, and the world went dark.",
     "From the crater where the First Light struck, two eggs hatched. The first yielded a being of fire, a vast bird that seized what remained of the First Light, carried it skyward, and fixed it in the firmament as the sun, reduced in power but sufficient to restore half of each day to light. This was Benu. The second egg produced a great serpent that forced open the earth, releasing the water trapped within the mountains, and returned it to the ruined land. This was Ackhet. They took human form, he tall with an eagle's face, she equally tall with a serpent's, and gathered the scattered survivors, taught them to live in the ruined desert, and founded what became the kingdom of Tebas and its long dynasty of Pharaohs.",
     "Three of the Ten Deicides are recorded by name in Teban doctrine. Thol Elsur, called the Lord of Storms, is identified as one of the invaders from another world who assisted the murderers, and the Teban record also holds him responsible for the captivity of Narfaris. Ouroboros, the God Dragon, participated in the conspiracy and abandoned it too late to prevent the outcome. Aldar, called the Traitor, leads the faith of the Antarian Pantheon under a different name, a claim that drives most of the theological tension between the two faiths. Three of the remaining seven are imprisoned in the firmament, their power sustaining the three moons. The other four were destroyed when Benu and Ackhet rose to full authority. Teban eschatology holds that the three imprisoned will one day break free, revive the four destroyed, and return together to finish what the Deicides began, corrupting the barriers of the world, breaking open the Spirit Realms, and seizing the First Light that was never theirs."
    ],
    "sects": [
     {
      "name": "The Vigilants of Dalarid",
      "subtitle": "Aiur justiciars discharging Atunnis's penance",
      "paragraphs": [
       "The Vigilants are almost exclusively Aiur, the people descended from Atunnis and his dynasty, and they understand their own existence as the continuation of a divine penance. The theology of the sect holds that Atunnis's self-imposed exile from Tebas was not fully discharged when Benu and Ackhet elevated him to divinity. The debt accumulated across all the years of that exile, and the suffering of the kingdom in his absence, belongs to his lineage as well as to the god. Until every year of that exile is spiritually repaid through acts of justice and protection, Atunnis cannot take his seat again in Dalarid, the sacred city founded where he fell.",
       "Vigilants are trained in law and combat from early childhood. They leave Dalarid once they reach adulthood and spend their lives on the road enforcing justice wherever law has failed or become corrupt. They return only at the end of their lives, to pass on their experience and contribute their story to the sect's accumulated record of deeds. The sect does not require success. It requires effort, consistency, and clarity of purpose. A Vigilant who dies in the attempt to serve justice is counted as having contributed to the penance. One who abandons the road without cause is not.",
       "The sect belongs to Dalarid, the eldest of the three Hazima into which the Aiur are divided, and the other two do not share its doctrine. Within Dalarid, the road of the wandering justiciar is the expected shape of a life."
      ],
      "symbol": "A jackal walking across a sand dune.",
      "colors": "gold, black, blood red",
      "benefits": "Arms training, knowledge of regional legal codes and courts, travel provisions, lodging networks within Teban territories, contacts among law enforcement and magistrates, and institutional support for lawful arrest, pursuit, and judicial proceedings.",
      "edicts": [
       "Enforce justice where law has failed to reach; do not refuse a legitimate call for aid",
       "Do not violate local law unless acting to prevent a greater harm; when law and justice conflict, act for justice and accept the legal consequence",
       "Assist the representatives of law and legitimate authority, except when their corruption is evident",
       "Do not shield criminals or conceal evidence of wrongdoing"
      ],
      "anathema": [
       "Commit crimes for personal gain",
       "Kill agents of the law on either side of a conflict",
       "Abandon the road permanently before the penance is discharged",
       "Accept a member who does not carry Aiur heritage"
      ]
     },
     {
      "name": "The Society of the Speaking Dead",
      "subtitle": "The Oratori, who seek a place for the Raveran through Teban recognition",
      "paragraphs": [
       "The Society of the Speaking Dead, recognized under the name Oratori in Teban civic records, holds the only formal status a Raveran community has ever achieved outside of Drakovia. The Teban government admitted it to limited recognition in 104 of the Fourth Era, following years of negotiation, public resistance, and a series of incidents that the Society's leadership chose not to contest legally. The conditions of its recognition are specific and non-transferable. Its members may move openly in Teban cities, identify themselves publicly as Raveran without penalty, and practice their faith under the clergy of Ouroboros, provided they comply with the protocols the Teban government has set for their presence.",
       "The Society was founded and is currently led by a figure known only as the Sculptor, which may be a title or a chosen name and is deliberately ambiguous. The Sculptor's declared agenda is the integration of the Raveran people into the broader society of Eion. From the outside, the project resembles an extremely long diplomatic operation. From the inside, it is a survival strategy built on the recognition that Drakovia's insularity and the Raveran's historical hostility toward other races have produced a dead end.",
       "The Society also addresses a specific practical problem. The Rebirth Rite, the ceremony through which Raveran are created, has an unacceptable mortality rate. Teban expertise in resurrection, the embalming arts of the Ánate tradition, and the theological understanding of death and return that the clergy of Ouroboros carries are a potential avenue for improvement. The Society recruits carefully among Tebas's dispossessed, those who have no other path forward, and offers the Rebirth Rite with that promise explicitly stated. The relationship with mainstream Teban society remains tense. The selection of Ouroboros as patron deity is the most contentious element of the Society's doctrine, and the Teban government places strict limits on how openly that affiliation can be practiced."
      ],
      "symbol": "Two hands covered in bronze exoskeleton holding an ouroboros ring.",
      "colors": "bronze, black, deep gold",
      "benefits": "Refuge in Teban cities, legal protection under the recognized status of the Oratori, contacts in Teban government and commerce, instruction in Ouroboros's clergy and necromantic lore, access to feeding within designated Teban districts without concealment, eligibility for the Rebirth Rite through the Society's arrangement.",
      "edicts": [
       "Work toward the acceptance and integration of the Raveran within Eion by any means that do not compromise the Society's standing",
       "Pursue improvement of the Rebirth Rite through research, contact with Teban clerical and funerary traditions, and theological study",
       "Present yourself to the governmental authority of each Teban city you enter upon arrival",
       "Keep the Society's internal protocols and member identities confidential from non-affiliates"
      ],
      "anathema": [
       "Feed on Tebans without consent",
       "Reveal sect safehouses, feeding grounds, or member identities to non-affiliates",
       "Take actions that demonstrably damage the Society's standing with the Teban government",
       "Accept a member who does not carry Raveran heritage"
      ]
     }
    ],
    "beliefs": [
     {
      "title": "The First God",
      "paragraphs": [
       "The One Who Came Before governed a creation designed to function without injustice or failure. Within his jurisdiction, death was not a loss, because the dead gathered beside him and waited in peace before passing on to continue elsewhere. Ten of his own faithful destroyed him deliberately, aided by beings from outside his world. Teban doctrine attributes no motive to the Deicides beyond covetousness. They wanted what was his, beginning with the light that made the world livable. His theology still carries the unresolved weight of a just order that was destroyed from within by the beings it was designed to serve."
      ]
     },
     {
      "title": "The Ten Deicides",
      "paragraphs": [
       "Of the ten who killed the First God, three are named. Thol Elsur, the Lord of Storms, is counted among those who came from outside Tebas's world to assist in the murder. His role in the captivity of Narfaris is recorded separately and confirms, for Teban doctrine, that his enmity is structural. Ouroboros is the anomalous case, a Deicide who repented too late to prevent the act and whose subsequent history is a long negotiation between guilt and power. Aldar, the Traitor, is identified as the same being worshipped as the founding deity of the Antarian Pantheon, an identification that neither faith handles with complete comfort. Teban eschatology is not optimistic about the three who remain imprisoned in the moons. When their confinement eventually ends, as the faith believes it will, they will not seek peace."
      ]
     },
     {
      "title": "The Two Who Came After",
      "paragraphs": [
       "Ackhet and Benu are the primary deities of the Teban Pantheon. They are siblings born from the same catastrophe and, in the oldest stratum of their faith, also lovers, which their tradition records with equal directness as a tragedy. A curse imposed on them by the surviving Deicides requires that they remain apart for the protection of their people, because if both were destroyed together, Tebas would lose its two principal protectors at once. The separation is literal. Both deities are active and present in the world, but they do not share space. The protocols of Teban dual governance, in which two Pharaohs rule in alternating shifts and are forbidden from meeting, codify this divine restriction into civic law."
      ]
     },
     {
      "title": "The Tribes",
      "paragraphs": [
       "Teban society is organized into several tribal traditions, each with its own theological emphasis within the shared faith. These are inherited cultural identities that overlap with occupation, geography, and religious practice, and they are neither castes nor racial categories.",
       "The Vatitas trace their lineage to the oldest Dane tribal traditions and maintain the strongest connection to elemental spirituality, with reverence for earth, water, fire, and the spirits that serve them. They live at the margins of Teban cities, resist civic authority outside the Pharaonic tier, and direct most of their devotion toward Ackhet. Shamanic tradition is strongest among them. Faith and worldview determine membership in the tribe, which accepts those of other origins who share its orientation.",
       "The Gites are the urban governing class, the administrators, generals, and magistrates who hold most positions of civic authority in Teban cities. They consider themselves blessed by the sun and chosen by Benu's line. The religious synthesis that unified the disparate tribal traditions of early Tebas was their project, imposed on the other tribes through administrative reach. Their genealogies are maintained obsessively, and their social life reflects the conviction that their lineage descends from Benu himself.",
       "The Hiksos are the desert nomads and merchants, skeptical of Benu and Ackhet specifically. They hold that those two deities may be instruments of the surviving Deicides, keeping the population compliant and ignorant of the First God's actual tomb, which the Hiksos believe still exists and is still being actively drained by those who murdered him. This is a heresy in Teban terms, and the Hiksos maintain it in private while keeping civil relations with the other tribes. They revere the other Teban deities without reservation, and their religious practice is primarily a search, a long expedition toward an answer the desert has not yet yielded.",
       "The Urdos are the most liturgically devoted of the Teban tribes. They are the builders of the largest temples, the scribes who fixed the pantheon's oral traditions into written form, and the artisans whose work covers the walls of Tênfis. Their faces carry a characteristic redness attributed to generations of ritual sun exposure in devotion to Benu. They hold all deities of the pantheon in equal formal respect, though Benu receives their most elaborate rites. It was the Urdos who negotiated the inclusion of the Vatitas' elemental traditions and the Ánates' funerary arts into a single coherent doctrinal framework.",
       "The Ánates hold the monopoly on funerary practice in Tebas, and for most of their history they did not want it. The other tribes treated their expertise in handling the dead, embalming the body, and managing the soul's transition toward the Spirit Realms as a polluting contact with death. The Gites in particular persecuted the Ánates until they were reduced to a dispersed population of outcasts. The rise of Ouroboros and the increase of unquiet dead in the Fourth Era restored them to functional importance. Their older knowledge, which includes manipulation of the recently dead, control of spiritual residue, and traditions that predate the formal Teban pantheon, is held in reserve and practiced when necessary without advertisement.",
       "The Kredan, also called Thorians by some outside Tebas, are not descendants of the Dane ancestors common to most other Teban tribes. They originate from the captivity of Narfaris under the Lord of Storms at the site now called Garkosa, and their lineage runs from the children Narfaris bore in that imprisonment, half-divine, half the product of a forced union in a foreign dungeon. They carry the marks of that origin in their sensitivity to bright light, their fierce temperament, and an attachment to the sea attributed to either Narfaris's influence or the memory of the island where she recovered. Their architecture refuses enclosure, with few walls, columns in place of rooms, and water moving visibly through whatever space they inhabit. The other Teban deities receive their formal respect, but their devotion to Narfaris is total and personal."
      ]
     },
     {
      "title": "The Aklramadii",
      "paragraphs": [
       "The Aklramadii arrived in Tebas alongside Rahma and her retinue. They had been called Magnari before their exile from their original home. Their skin is charcoal black or a deep copper red, and their veins, when visible beneath it, carry a dim red luminescence. They subsist on ash as a primary dietary component, which prompted the renaming. Settled near Tênfis, they remain bound to Rahma by devotion, shared exile, and the experience of asking forgiveness from a people who had every reason to refuse. Because their relationship to fire mirrors Benu's in ways the other tribes found legible, the Aklramadii were placed within his divine lineage by popular association, a genealogy they did not claim and have not contested. They are slowly finding their position in Teban society, impeded by uncertainty about their own origins and helped by a kinship with fire that makes sense to a sun-worshipping population."
      ]
     },
     {
      "title": "The Malak",
      "paragraphs": [
       "Rahma's divine servants are called Malak, humanoid figures who emit light from their physical form and carry wings of the same luminous substance. The appearance they adopt for daily movement among mortals resembles that of Teban human women and men, differentiated only by a faint luminosity that cannot be entirely suppressed and eyes of gold or silver. Their true form, a near-shapeless sphere of light and fire with long luminous wings, requires significant effort to sustain in the material world and days to recover from. Few Malak hold it for extended periods.",
       "The Malak who came to Tebas with Rahma were not all of the same disposition. Some followed their mistress out of genuine commitment to her doctrine of mercy, and others sought a deity with a firmer hand. The latter group has drifted toward Benu, whose faith is an inexhaustible source of the devotional energy that sustains a Malak's luminous capacity. Malak in service to Benu tend to remain bright without effort, while those who serve Rahma accept a degree of dimness as part of their penance. Some Malak serve both, a practice their respective deities tolerate without enthusiasm."
      ]
     },
     {
      "title": "The Spirit Realms",
      "paragraphs": [
       "The Spirit Realms are where the Teban dead go after death, a layered domain separated from the material world since the fall of the First God destroyed the original afterlife he maintained. After his murder, the Spirit Realms closed into themselves and became a destination without a clear steward. Ouroboros now holds partial authority over who enters and on what terms, and Benu and Ackhet contend with him on the boundaries of that authority. The technical knowledge of the Ánate tradition (embalming, specific burial rites, and the construction of appropriate tombs) gives properly prepared Teban souls safe passage past Ouroboros's interest in the unclaimed dead. The waiting place within the Spirit Realms is called Ma'at, a zone of stillness where properly prepared souls reside until whatever follows that residence occurs. Souls whose bodies were not treated according to Ánate tradition are available to Ouroboros's claim and may not rest."
      ]
     }
    ],
    "relations": [
     {
      "name": "Pantheon of Antares",
      "stance": "Armistice",
      "quote": "",
      "paragraphs": [
       "The Concordat of Blood and Sand ended the active phase of a conflict that had included crusades, vendettas, and theological war on both sides. It established a cessation without reconciliation, a diplomatic channel controlled by the high priesthoods of Tebas and Tarvignon that replaces what was previously managed through violence. The theological tensions that produced the original conflict have not been resolved.",
       "The central Teban objection to the Antarian Pantheon is Aldar. Teban doctrine identifies him as the Traitor, one of the Ten Deicides, and considers the Antarian faith to be built on the worship of one of the beings responsible for the First God's murder. The Antarian faith does not acknowledge this identification, which the Tebans regard as a refusal to confront an established historical fact. Among individual deities, Ariela and Rahma maintain positions of genuine alliance, and Yashtal and Cástia hold a comparable alignment. Ouroboros and the Antarian Arcane Trinity compete over the domain of magic and maintain an ongoing tension that the Concordat regulates but does not eliminate. Those who worship Aldar specifically and those who worship Benu or Ackhet specifically find the proximity the Concordat requires genuinely uncomfortable."
      ]
     },
     {
      "name": "The Fae Lords",
      "stance": "Hostile",
      "quote": "",
      "paragraphs": [
       "The hostility between Tebas and the Fae Lords is older than the Antarian conflict and, in theological terms, more fundamental. Thol Elsur, the Lord of Storms and a Fae Lord, is counted among the Ten Deicides and is specifically identified as Narfaris's captor at Garkosa. For Teban doctrine, the pantheon of the Fae Lords contains a being directly responsible both for the First God's murder and for the enslavement and destruction of Narfaris. The Fae side does not deny Thol Elsur's involvement in either event, which the Tebans find the minimal acknowledgment of a situation that should produce a stronger response than has been offered.",
       "In practical terms, the Fae faith is considered heretical in Teban-controlled territory, and its practice is prohibited under Teban religious law. Fae clergy who operate openly in those territories face administrative removal. The enforcement is consistent, though it is not military. The Fae, whose internal governance does not extend to human territories and who do not generally proselytize among non-Fae populations, have not organized a formal response.",
       "Sect-level interactions are more nuanced. The Vigilants of Dalarid and the Judges share an interest in justice resolved outside formal channels, and their encounters have produced functional cooperation. The Judges and the Order of Nsaillos have both independently identified the Vigilants as potential partners, an assessment not yet acted upon formally."
      ]
     },
     {
      "name": "Terrestrial Pantheon",
      "stance": "Indifferent",
      "quote": "\"A strange faith in the forces of the earth. The energy of the world is not unknown to us; it is only strange that such form be given to the divine.\" — From the Reflections of Yashtal's Clergy",
      "paragraphs": [
       "The Terrestrial faith and the Teban faith do not overlap significantly in their devotional populations, geographic range, or theological frameworks. The Teban faith is anchored to the land surrounding the Endless Sands and draws primarily from human communities of Teban heritage. The Terrestrial faith addresses the Ardhûm, some Fae communities, and a range of non-human peoples connected to specific geographic features. The mythologies do not directly contradict each other, and the Terrestrial creation account's emphasis on elemental spiritual forces is broadly compatible with the Teban understanding of the world. This compatibility removes the structural grounds for conflict but is not sufficient to produce active alliance.",
       "The only consistent cross-pantheon clerical contact occurs where the Thirteenth Legion has a presence in Teban territory, creating conditions where the clergy of Ackhet and the clergy of Kisa engage on the common ground of their respective earth-and-water domains. The contact is practical and has no political significance."
      ]
     },
     {
      "name": "The Patrons",
      "stance": "Indifferent",
      "quote": "\"Not everything requires a formed opinion.\" — Common Teban aphorism",
      "paragraphs": [
       "There is not enough contact between the Teban Pantheon and the Patrons to generate a theological position in either direction. The geographic distance, the different racial compositions of their devotional populations, and the absence of overlapping historical events have produced a genuine mutual indifference. The Patrons' faith absorbs theological positions from other pantheons, such as the Antarian and the Terrestrial, and individual Patron devotees may hold attitudes toward Tebas that reflect those borrowed frameworks, but the Patron faith itself holds no consolidated position on Teban doctrine.",
       "The Iconoclast sect within the Patrons is the exception. Its presence in Teban territory has generated specific, targeted friction. Tebas is generally tolerant of theological difference, but iconoclasm is among the few positions to which it does not extend that tolerance, and encounters between Iconoclasts and Teban clergy resolve in consistent hostility."
      ]
     },
     {
      "name": "Terminus Court",
      "stance": "Hostile",
      "quote": "",
      "paragraphs": [
       "Elricon, the sole deity of the Terminus Court, asserts primacy over the moment of death and the management of what follows it. Teban doctrine maintains that the proper preparation of the dead by qualified funerary specialists, specifically the Ánate tradition, determines whether a soul passes safely to the Spirit Realms or becomes subject to Ouroboros's claim on the unprotected dead. Elricon's Reapers operate across those boundaries without Teban theological authorization. His interference in the status of sentient undead within Teban-influenced territory is an additional and more direct conflict, given the presence and fragile acceptance of the Raveran Oratori community.",
       "No holy war has been formally declared, and the hostility remains in the register of active resistance. Teban clergy confront Reaper operations when they encounter them and assist communities that wish to refuse Reaper access to their dead. This opposition is a religious reflex, uncoordinated but reliable wherever the two faiths operate in the same space."
      ]
     },
     {
      "name": "Avatars of Vice",
      "stance": "Hostile",
      "quote": "\"Predators of the soul, despoilers of honor, destroyers of the sacred, servants of excuses and powers of ruin. There is nothing of Tebas for the Avatars but fire.\" — Sermon of Benu",
      "paragraphs": [
       "This is the only conflict the Teban Pantheon currently recognizes as an active holy war. By Teban doctrine, the Avatars of Vice are a direct threat to the survival of Teban civilization. They threaten its material conditions, which depend on the resources of the Endless Sands and the discipline of communities operating at the margin of what those resources allow. They threaten its spiritual cohesion, which the hedonism of some Avatars directly targets. They also threaten the master-and-student relationship that structures the transmission of knowledge within the Teban faith, which Absalom's domain specifically subverts.",
       "Among the Three Greater Avatars, Naphime, Natas, and Absalom are each identified as opponents of particular Teban values. Natas's domain of excess is incompatible with the stoicism required for survival in the Endless Sands. Naphime's hedonism is treated as a spiritual rot that separates the soul from the discipline needed for proper elevation in the faith. Absalom's corruption of legitimate authority is a direct attack on how the Teban Pantheon transmits itself across generations. The Vigilants of Dalarid consider the Pact-Makers, the only confirmed Avatar sect, enemies in both the theological and the geographic sense."
      ]
     }
    ]
   },
   "deities": [
    {
     "name": "ACKHET",
     "fullName": "ACKHET, the Earth Goddess",
     "headerLabel": "Teban Pantheon · The Earth Goddess",
     "tagline": "Mother · Wellspring of Life · Lady of Serpents",
     "epithets": "Mother · Wellspring of Life · Lady of Serpents · Goddess of Fertility · River-Maker · Protector of the Earth",
     "img": "art/ackhet-1.webp",
     "img2": "art/ackhet-2.webp",
     "hasArt": true,
     "animal": "serpent",
     "colors": [
      "#4c9c6f",
      "#2f6fb0",
      "#c9962a"
     ],
     "symbol": "The caduceus, two intertwined serpents facing each other.",
     "p1": "Ackhet was the first of the catastrophe's two children to answer mortal suffering. Benu went skyward to restore the sun. Ackhet went out across the ruined land and opened the mountains to return water to a scorched desert.",
     "p2": "She appears as a golden-skinned woman with serpent-slit amber eyes, dressed in earth and sea, who moves through water or parting stone. Her clergy stay close to the communities they serve as midwives, healers, farmers, and mediators.",
     "concerns": [
      "fertility",
      "water",
      "the earth",
      "the harvest",
      "healing"
     ],
     "edictsShort": [
      "Tend your community's needs: food, water, birth.",
      "Protect water, land, and the harvest.",
      "Welcome the genuinely needy."
     ],
     "anathemaShort": [
      "Poison or destroy a water source or fertile land.",
      "Turn away the hungry or injured without cause.",
      "Disturb the prepared dead."
     ],
     "attr": "Wisdom or Constitution",
     "font": "heal",
     "sanct": "can choose holy",
     "skill": "Nature",
     "weapon": "staff",
     "domains": "Family · Healing · Nature · Water",
     "altDomains": "(alt. Earth · Creation)",
     "spells": "soothe (1st) · vital beacon (4th) · regenerate (7th)",
     "fullParas": [
      "Ackhet was the first of the two children of the catastrophe to respond to the suffering of the world's mortal population. While Benu went skyward to restore the sun, she went outward across the ruined land, and what she found shaped the entirety of her ministry: people dying of thirst in a landscape scorched by the First Light's impact. She opened the mountains, released the water trapped within them, and returned it to the desert. That single act defined her relationship with mortals, which rests on proximity, practical attention, and a concern for needs over principles.",
      "She has been present across every major transition in Teban history: the first settlements beside the river systems she created, the construction of sacred places along their banks, and the emergence of the agricultural cycles that allowed the kingdom to survive in a desert. The association with the Vatitas tribe is the oldest of her affiliations, and they claim she taught their shamans directly. Her clerics tend to remain near the communities they serve as midwives, healers, farmers, and mediators. A small number leave to find new habitable land on behalf of their people, but departure is the exception.",
      "She appears as a golden-skinned woman with black hair and amber eyes slit like a serpent's, moving through water or parting stone, dressed in earth and sea. Serpents are her sacred animal, domesticated in her temples and present at her rites, and she is frequently depicted wearing a serpent's head or holding one. Her sacred symbol is the caduceus, two serpents coiling around each other, facing one another."
     ],
     "edictsFull": [
      "Tend to the physical needs of your community: food, water, healing, birth.",
      "Protect the agricultural cycles, water sources, and fertile land that sustain life.",
      "Welcome those who seek shelter or nourishment; do not turn away the genuinely needy without cause.",
      "Preserve the boundary between the living world and the Spirit Realms through proper funerary observance."
     ],
     "anathemaFull": [
      "Poison, contaminate, or deliberately destroy a water source or fertile land.",
      "Turn away the genuinely hungry or injured without cause.",
      "Disturb the properly prepared dead for purposes other than their protection."
     ]
    },
    {
     "name": "AKHENATHON",
     "fullName": "AKHENATHON, the God of the Desert",
     "headerLabel": "Teban Pantheon · The God of the Desert",
     "tagline": "Desert Tempest · the Living Mummy · the Reborn Hero",
     "epithets": "Desert Tempest · the Living Mummy · the Reborn Hero · the Priest of Sands · Guardian of the Scroll · Athon",
     "img": "art/akhenathon-1.webp",
     "img2": "art/akhenathon-2.webp",
     "hasArt": true,
     "animal": "—",
     "colors": [
      "#e8dcc0",
      "#c9962a",
      "#d8b878"
     ],
     "symbol": "A sand spiral; or a flame-wreathed kopesh.",
     "p1": "Akhenathon was a Gite priest of Benu, exiled for a forbidden love he did not contest. He returned to expose the Order of the Rose's move against the royal family and was executed for it, eviscerated and buried under the sand.",
     "p2": "The princess Iasari used the Scroll of Life to bring him back, but its power fused him to the desert and never restored his body. He rose as a sandstorm that slowly condensed into form, something the Scroll had never made before.",
     "concerns": [
      "the desert",
      "sacrifice",
      "heroism",
      "protection of the vulnerable",
      "sacred sleep"
     ],
     "edictsShort": [
      "Serve those who cannot serve themselves.",
      "Endure hardship and false accusation with patience.",
      "Protect travelers of the Endless Sands."
     ],
     "anathemaShort": [
      "Exploit those under your protection.",
      "Claim credit that diminishes the served.",
      "Disturb the Mummy's tomb without urgent cause."
     ],
     "attr": "Strength or Constitution",
     "font": "heal",
     "sanct": "can choose holy",
     "skill": "Survival",
     "weapon": "kopesh (falchion)",
     "domains": "Earth · Fire · Protection · Repose",
     "altDomains": "(alt. Might · Sun)",
     "spells": "breathe fire (1st) · mountain resilience (4th) · sunburst (7th)",
     "fullParas": [
      "Akhenathon was a Gite priest of Benu who served the royal court of Tênfis during a period that ended badly. Accused of a relationship with the princess Iasari, in violation of his sacred celibacy, he accepted the charge without contesting it and went into exile in the Endless Sands. His exile ended when intelligence made clear that the Order of the Rose was moving against the royal family. Athon returned to Tênfis, exposed the conspiracy, and watched it end in the assassination of one Pharaoh and the exile of the other, leaving Tênfis under the Order's control for a decade.",
      "The Order had him executed, eviscerated in the public square and buried under sand. Iasari then committed the same sacrilege Yashtal had committed before her, and used the Scroll of Life to return him to existence. The Scroll's power did more than restore his body. It fused him to the desert and produced a sandstorm that took weeks to condense into a coherent form, and he emerged as something the Scroll had not created before. After the Order's expulsion and his service in the War of the Shield, Akhenathon remained awake only until Iasari's departure for the Spirit Realms. Then he received the funerary rites and was interred in a tomb whose location is known only to his priesthood.",
      "His sleep is not death. Those who pray for safe passage across the desert invoke him, and those who travel with hostile intent receive sandstorms. His devotees, among them paladins, clerics, and wandering benefactors, replicate his pattern. They are self-effacing, willing to endure humiliation without surrendering purpose, and more concerned with practical service than with recognition.",
      "He is depicted as a simple linen-clad priest or as an armored figure holding a flame-wreathed blade. The representation of his actual physical features is a theological taboo. He is no longer simply human, and rendering him in a human portrait is treated as a category error."
     ],
     "edictsFull": [
      "Serve those who cannot serve themselves without requiring recognition or reward.",
      "Endure hardship and unjust accusation with patience; do not surrender your purpose because the world is unreasonable.",
      "Protect travelers across the Endless Sands and hostile desert territory.",
      "Accept the sacrifices your obligations demand, including the sacrifice of personal comfort and reputation."
     ],
     "anathemaFull": [
      "Exploit the vulnerability of those under your protection.",
      "Claim credit for service in a way that diminishes the person served.",
      "Disturb the Mummy's tomb or seek to wake him without cause of commensurate urgency."
     ]
    },
    {
     "name": "ATEPH",
     "fullName": "ATEPH, the God of Revelry",
     "headerLabel": "Teban Pantheon · The God of Revelry",
     "tagline": "God of Shadow and Fire · the Scaled One · the Solitary Deicide",
     "epithets": "God of Shadow and Fire · the Scaled One · the Solitary Deicide",
     "img": "art/ateph-1.webp",
     "img2": "art/ateph-2.webp",
     "hasArt": true,
     "animal": "serpe",
     "colors": [
      "#6a2f8a",
      "#9c2f26",
      "#4a1030"
     ],
     "symbol": "The Serpe, a two-headed creature with a head of fire and a head of shadow.",
     "p1": "Ateph is one of the Ten Deicides, and the only one with an active priesthood outside Ouroboros's order. The Kredan found him imprisoned beneath the World Shield, a being of fire and shadow condemned to wander between the mountain roots.",
     "p2": "His worship is built on festivity, excess, and the release of repression. Between the festivals he demands silence and isolation, so that his followers learn from both halves of his nature.",
     "concerns": [
      "revelry",
      "freedom",
      "the duality of fire and shadow",
      "imprisonment",
      "the World Shield's interior"
     ],
     "edictsShort": [
      "Celebrate with genuine abandon.",
      "Free others from constraints imposed without consent.",
      "Balance engagement with real solitude."
     ],
     "anathemaShort": [
      "Impose your moral structure on another's inner life.",
      "Suppress celebrations held in his name.",
      "Collapse wholly into one extreme."
     ],
     "attr": "Charisma or Constitution",
     "font": "harm",
     "sanct": "can choose unholy",
     "skill": "Performance",
     "weapon": "kukri",
     "domains": "Darkness · Fire · Freedom · Indulgence",
     "altDomains": "(alt. Corruption · Passion)",
     "spells": "fear (1st) · shadow siphon (5th) · fiery body (7th)",
     "fullParas": [
      "Ateph is called a Deicide, and he is the only bearer of that name with an active, functioning priesthood outside of Ouroboros's organization. The Kredan found him first, under the mountains of the World Shield on the island of Thorlan-Airen, in carved passages with inscriptions in an unknown script describing a being of fire and shadow condemned to wander between the mountain roots. They named him the Solitary Deicide and approached the relationship carefully, without the full weight of the main Teban tradition that frames Deicides exclusively as enemies of order.",
      "Ateph does not explain or defend his role in the First God's murder, or even say what it was. He acknowledges that he is imprisoned. The mountains of the World Shield confine him, and his power outside that boundary is limited, though within them it approaches totality. His worship is structured around festivity, excess, and the release of repression. He demands celebrations in his name, festivals of physical indulgence, and gatherings that exist specifically to loosen whatever constraints his followers carry by habit or obligation. He is also a demanding teacher. Between the festivals he imposes silence and isolation, a solitude that lets his followers understand the festivals as more than entertainment. His dual nature, fire and shadow, excess and withdrawal, is the core of his instruction.",
      "He has offered no account of the events of the First God's murder, and the Kredan practice his rites without requiring one. The Serpe, the two-headed draconic creatures first given to his followers when they built his first temple, the House of Revelry, are made in his image, he says. One head is fire, one is shadow, and neither devours the other.",
      "Ateph is never encountered in a singular form. His priests describe his presence as a simultaneous sensory experience of voices, colors, warmth, and a pressure that registers as something between emotion and physical contact. The highest ranks of his clergy report encountering a more specific form, but the content of those encounters is not shared outside that tier."
     ],
     "edictsFull": [
      "Celebrate with genuine abandon; hold festivals in Ateph's name and sustain them with full participation.",
      "Teach others to identify and release the constraints that diminish their freedom without their consent.",
      "Refuse the authority of traditions or persons who claim power over your inner life by inheritance or convention alone.",
      "Honor duality: periods of intense social engagement must be balanced by periods of genuine isolation and silence."
     ],
     "anathemaFull": [
      "Impose your own moral structure on another's inner life.",
      "Suppress or prohibit celebrations held in Ateph's name through authority.",
      "Remain so committed to either extreme, constant isolation or constant indulgence, that the other pole disappears from your life."
     ]
    },
    {
     "name": "ATUNNIS",
     "fullName": "ATUNNIS, the God of Vengeance",
     "headerLabel": "Teban Pantheon · The God of Vengeance",
     "tagline": "the Jackal God · the Account-Settler · the Redeemed",
     "epithets": "the Jackal God · the Account-Settler · the Justiciar · the Redeemed · the Blood Hand · Lord of Dalarid",
     "img": "art/atunnis-1.webp",
     "img2": "art/atunnis-2.webp",
     "hasArt": true,
     "animal": "jackal",
     "colors": [
      "#9c2f26",
      "#1a1a1a",
      "#c9962a"
     ],
     "symbol": "A jackal-headed figure with arms crossed and hands stained with blood.",
     "p1": "Atunnis was a Pharaoh before he was a god. He defied divine law, declared himself divine, and ruled by terror through a half-divine dynasty until Yashtal called Benu and Ackhet to judge him. He refused the judgment and exiled himself.",
     "p2": "The kingdom weakened without him. When his people began losing to Kastoy, he returned unrepentant, because he would not stand in a desert while they fell. He fought until he died where Dalarid now stands.",
     "concerns": [
      "vengeance",
      "justice",
      "exile",
      "redemption",
      "the Aiur people"
     ],
     "edictsShort": [
      "Pursue justice by hand where law fails.",
      "Accept your past without abandoning your purpose.",
      "Protect those in your care at any cost."
     ],
     "anathemaShort": [
      "Abandon those who depend on your protection.",
      "Deny wrongdoing you committed.",
      "Enforce a law you know is corrupt."
     ],
     "attr": "Strength or Wisdom",
     "font": "heal",
     "sanct": "can choose holy",
     "skill": "Intimidation",
     "weapon": "battle axe",
     "domains": "Confidence · Duty · Might · Zeal",
     "altDomains": "(alt. Ambition · Truth)",
     "spells": "sure strike (1st) · mountain resilience (4th) · blessed boundary (6th)",
     "fullParas": [
      "Atunnis was a Pharaoh before he was a god. He was neither the first nor the last to break Tebas's religious law, but his particular failures generated the most consequential reckoning. He fathered children with Yashtal, the other Pharaoh, in defiance of the divine prohibition against dual Pharaonic lineage. He declared himself a god and suppressed the clergy. He ruled by terror through the force of a half-divine dynasty that held more military power than the rest of Tebas combined. Yashtal eventually called on Benu and Ackhet to intervene. Atunnis refused the resulting judgment and exiled himself, and his dynasty went with him.",
      "The kingdom weakened without him, and Kastoy's forces took advantage of the gap. Neither repentance nor a change in his view of the divine judgment ended the exile. It ended because Atunnis knew that his people were losing a slow military disaster while he stood in a desert convincing himself that the judgment was wrong. He came back, fought with whatever he had, and pushed Kastoy out of Teban territory until he finally fell in the place where Dalarid now stands, the city that Ackhet built by raising mountain walls around the site of his last breath.",
      "He is not a god of humility. His elevation to the pantheon did not soften the pride that defined his Pharaonic life, but it gave that pride a context in which it functions as a virtue. The devotees he calls are those who pursue justice with their own hands because formal channels have failed or don't reach, and those who accept punishment for what they did wrong without accepting it as the end of their story.",
      "His sacred symbol is a man with a jackal's head, arms crossed, hands stained with blood."
     ],
     "edictsFull": [
      "Pursue justice through direct action where law has failed, is absent, or has been corrupted.",
      "Accept the consequences of your past actions without abandoning your purpose or your values.",
      "Protect those under your care when they are threatened, regardless of personal cost.",
      "Fulfill every oath you have made, even those made under circumstances you no longer accept."
     ],
     "anathemaFull": [
      "Abandon those who depend on your protection to preserve yourself.",
      "Deny wrongdoing you have committed.",
      "Enforce a law you know to be corrupt.",
      "Claim authority over another without accepting the obligation that authority demands."
     ]
    },
    {
     "name": "BENU",
     "fullName": "BENU, the Sun God",
     "headerLabel": "Teban Pantheon · The Sun God",
     "tagline": "the Burning Sun · Lord of the Sky · the Judge",
     "epithets": "the Burning Sun · Bringer of Truth · Flames of Justice · Lord of the Sky · the Judge · Protector of the Day",
     "img": "art/benu-1.webp",
     "img2": "art/benu-2.webp",
     "hasArt": true,
     "animal": "phoenix",
     "colors": [
      "#ffffff",
      "#c9962a",
      "#e8b53a"
     ],
     "symbol": "A glass-and-gold phoenix rising through fire.",
     "p1": "Benu has not touched the ground since he was born. He opened his wings in the crater where the First Light fell, breathed fire into what remained, and lifted it into the sky. He has been airborne ever since, hunting the Deicides.",
     "p2": "He heads the Teban Pantheon by precedent and power. His flight keeps watch over the land, and where he passes, trees become sacred and cemeteries resist desecration. He rests only by burning to ash and being reborn.",
     "concerns": [
      "justice",
      "the sun",
      "truth",
      "vigilance",
      "fire"
     ],
     "edictsShort": [
      "Pursue justice without exception for status.",
      "Keep vigil against the Deicides.",
      "Illuminate truth where power hides it."
     ],
     "anathemaShort": [
      "Protect an injustice to preserve stability.",
      "Desecrate a consecrated site.",
      "Judge the powerful and the weak differently."
     ],
     "attr": "Wisdom or Strength",
     "font": "heal",
     "sanct": "can choose holy",
     "skill": "Religion",
     "weapon": "glaive",
     "domains": "Fire · Sun · Truth · Vigil",
     "altDomains": "(alt. Confidence · Zeal)",
     "spells": "breathe fire (1st) · fire shield (4th) · sunburst (7th)",
     "fullParas": [
      "\"I turned my face toward Truth, and it was the last thing I needed to see.\" — Initiation of the Blind Sages.",
      "\"May his wings carry you to the path and the light.\" — Traditional Teban farewell.",
      "\"And may your home not flee your vigilant gaze.\" — Response.",
      "Benu has not touched the ground since the moment he was born. He opened his wings in the crater where the First Light fell, breathed fire into what remained of it, lifted it into the sky, and has been airborne since. This is why the sun is weaker than the First Light, a degraded inheritance, sufficient but not what the world once had. Benu accepts this without complaint. He is looking for the Deicides.",
      "He heads the Teban Pantheon by precedent and power, without appointment. His travels across the sky are a form of active surveillance as well as celestial mechanics. Where he passes, the world changes in small ways that accumulate. Trees struck by his attention become sacred, buildings suffused with his presence produce clearer judgment in those who deliberate within them, and cemeteries he has flown over resist desecration in ways that are difficult to explain outside theological terms. As his vigilance has spread, his visits to the ground have grown rarer. Early Teban history describes direct encounters with him in settlements along the river systems. By the Third Era, those appearances had already become exceptional.",
      "Benu rests by periodically setting himself on fire in the sacred places he created, reducing to ash, and being reborn. During these intervals, which the Teban people experience as an increase in the depth of the night sky, the Deicides move more freely. The faith believes that the final rest Benu has been earning across centuries comes when the last Deicide is accounted for. When that happens, he can land, and Ackhet can meet him again.",
      "He has no human form. Since his first waking moment he has appeared as the phoenix, the Shaj'alnaar (the Fire Tree), or the solar disc. His clergy's vestments are white without exception. His symbol is a glass-and-gold phoenix in flight through fire."
     ],
     "edictsFull": [
      "Pursue justice with consistency and without exception for personal relationship or social status.",
      "Keep vigil against the enemies of Tebas and the surviving Deicides.",
      "Illuminate truth, especially where power benefits from its concealment.",
      "Honor the sacred places of the faith and protect those who tend them."
     ],
     "anathemaFull": [
      "Protect an injustice to preserve stability, personal security, or alliance.",
      "Destroy or desecrate a site consecrated by Benu or the Teban Pantheon.",
      "Apply one standard of justice to the powerful and another to the weak."
     ]
    },
    {
     "name": "OUROBOROS",
     "fullName": "OUROBOROS, the God of the Dead",
     "headerLabel": "Teban Pantheon · The God of the Dead",
     "tagline": "Traitor-God · the Eternal · Lord of the Speakers",
     "epithets": "Traitor-God · Thief of Non-Life · the Eternal · Lord of the Speakers",
     "img": "art/ouroboros-1.webp",
     "img2": "art/ouroboros-2.webp",
     "hasArt": true,
     "animal": "—",
     "colors": [
      "#c9962a",
      "#1a1a1a",
      "#8a6a1e"
     ],
     "symbol": "A golden serpent consuming its own tail, coiled in three loops.",
     "p1": "Ouroboros is one of the Ten Deicides, and he recanted too late. He vanished beneath the sand for centuries, and the other gods forgot him while he built his power there.",
     "p2": "He gathered forbidden arcane practitioners around his resting place. Then he announced himself by raising every improperly buried corpse in Tebas at once and stating his terms: the neglected dead belong to him.",
     "concerns": [
      "the undead",
      "arcane magic",
      "eternity",
      "death",
      "power"
     ],
     "edictsShort": [
      "Pursue arcane and necromantic knowledge unapologetically.",
      "Give the dead in your care their due.",
      "Treat power as a legitimate goal."
     ],
     "anathemaShort": [
      "Destroy arcane knowledge for politics.",
      "Disturb the properly interred dead.",
      "Reverse the acceptance he has won in Tebas."
     ],
     "attr": "Intelligence or Wisdom",
     "font": "harm",
     "sanct": "can choose unholy",
     "skill": "Occultism",
     "weapon": "sickle",
     "domains": "Knowledge · Magic · Soul · Undeath",
     "altDomains": "(alt. Darkness · Decay)",
     "spells": "force barrage (1st) · vampiric feast (4th) · warp mind (7th)",
     "fullParas": [
      "Ouroboros participated in the murder of the First God and then recanted, too late to prevent the catastrophe. His subsequent history is the longest act of consequence-management in the Teban theological record. After the destruction of the First God, he disappeared under the sand and remained there for enough centuries that other gods had forgotten him. In that time he was building something.",
      "His initial followers were practitioners of arcane magic at a time when arcane magic was forbidden in Tebas, a prohibition whose origin lies partly in the association of arcana with the Deicides and their power. Ouroboros drew them to his underground location through contact during their work, gathered them around his resting place, and eventually produced a community of practitioners who built a settlement over the site where he lay. He emerged fully into that settlement's awareness when he had accumulated enough devotional power to act. His first act was a demonstration. He raised every improperly buried or unprotected corpse in Tebas and then stated his terms: the dead belong to those who care for them properly, and those who do not make that effort cede their dead to him. The resulting confrontation with the other deities of Tebas lasted until they were simply too exhausted to continue.",
      "His priesthood has no significant tradition of public proselytization. Those who seek what Ouroboros offers, whether power over the dead, access to arcane knowledge, or a pragmatic relationship with mortality, find him on their own. His followers tend to be practitioners of arcane magic, necromancers, and those drawn to power on its own terms. His influence is significant among the Raveran community of Tebas. His part in the murder of the First God is a live theological problem that his clergy manages by not discussing it directly.",
      "His symbol is a golden serpent consuming its own tail, coiled three times."
     ],
     "edictsFull": [
      "Pursue arcane and necromantic knowledge without apology for its sources or implications.",
      "Observe the proper treatment of the dead; those who come under your care receive what they are owed.",
      "Accumulate power as a legitimate goal; do not confuse the means with the end.",
      "Honor the agreement between Ouroboros and the Teban Pantheon: the unprotected dead are his, the properly prepared dead are not."
     ],
     "anathemaFull": [
      "Destroy or conceal arcane knowledge or records for political or personal reasons.",
      "Disturb a properly prepared and interred Teban dead without consent of those responsible for them.",
      "Act in a way that reverses the acceptance Ouroboros has achieved within Tebas."
     ]
    },
    {
     "name": "NARFARIS",
     "fullName": "NARFARIS, the Night Goddess",
     "headerLabel": "Teban Pantheon · The Night Goddess",
     "tagline": "Goddess of Freedom · the Scaled Lady · Mother of Kredan",
     "epithets": "Goddess of Freedom · Fury of the Just · the Scaled Lady · Mother of Kredan · the Liberated Matriarch · Lady of Thorlan-Airen · Weaver of Twilight",
     "img": "art/narfaris-1.webp",
     "img2": "art/narfaris-2.webp",
     "hasArt": true,
     "animal": "crocodile",
     "colors": [
      "#2f7d6a",
      "#1a1a1a",
      "#2a4a5a"
     ],
     "symbol": "A wingless dragon; a maiden breaking chains; a cracked moon rising from a black ocean.",
     "p1": "Narfaris is the daughter of Benu and Ackhet, born to patrol the night sky while Benu rested. The Deicides replaced her with an illusion, and the Lord of Storms carried her off to captivity at Garkosa.",
     "p2": "The children she bore in bondage became the Kredan, who won her liberation at the cost of most of their lives. She nearly destroyed herself imprisoning Thol Elsur, then healed for centuries in a scaled chrysalis under their care.",
     "concerns": [
      "freedom",
      "the sea",
      "strength",
      "sacrifice",
      "the Kredan people",
      "the night"
     ],
     "edictsShort": [
      "Refuse submission to unearned authority.",
      "Free those in chains, even at cost.",
      "Sustain the strength to act."
     ],
     "anathemaShort": [
      "Submit to unjust captivity while able to resist.",
      "Betray those who trusted you with freedom.",
      "Leave the chained bound when you could act."
     ],
     "attr": "Strength or Constitution",
     "font": "harm",
     "sanct": "can choose holy or unholy",
     "skill": "Athletics",
     "weapon": "trident",
     "domains": "Freedom · Might · Moon · Water",
     "altDomains": "(alt. Destruction · Protection)",
     "spells": "sure strike (1st) · unfettered movement (4th) · control water (7th)",
     "fullParas": [
      "\"With her voice she broke the chains of slavery; with her blood she paid the price of our freedom.\" — from Memoirs of the Captivity.",
      "\"Only force breaks the bonds of servitude; only inclemency restores the dignity of the imprisoned.\" — Narfaris's teaching.",
      "\"There is no greater power than the rage of a just being.\" — Narfaris's teaching.",
      "Narfaris is the daughter of Benu and Ackhet, born in one of the rare moments when the two were allowed proximity and immediately assigned a task suited to the dangers of their separation. She patrolled the night sky during the hours when Benu rested and the world would otherwise have no divine vigilance. She performed this function until the Deicides replaced her with an illusion so well made that Benu did not notice it until he checked on her during an eclipse. He discovered the deception, found no trace of her, and imprisoned three of the Deicides in the firmament as a warning before returning to his duties and assigning Ackhet to search.",
      "Her captor was the Lord of Storms, Thol Elsur, who had followed her across the night sky until he found a moment to seize her. She was held at the place now called Garkosa. The children she bore in captivity became the Kredan, who were enslaved from birth and built as a workforce, and who eventually organized her liberation at the cost of most of their lives. She fought alongside them, and nearly destroyed herself in the final confrontation that imprisoned Thol Elsur and freed the survivors. The handful of Kredan who remained alive when it was over were pregnant, scattered, and carrying a faith that had its source in watching a god choose sacrifice.",
      "She recovered on the island of Thorlan-Airen, under the care of the Kredan, a reversal of the original custody so complete that it became sacred. Her wings were gone, and parts of her divine power were inaccessible. She spent centuries in a scaled chrysalis, healing, while her will filtered through the island and shaped the people who tended her into what they are now. The characteristic traits of the Kredan, their light sensitivity, extreme ferocity, architectural preference for open spaces, and love of the sea, all trace to this period.",
      "She is depicted as a wingless dragon, a woman shattering chains with bare hands, or a cracked moon rising over a dark ocean."
     ],
     "edictsFull": [
      "Refuse submission to any power that has not earned legitimate authority over you.",
      "Protect those in chains or captivity; their liberation is more important than your safety.",
      "Sustain the strength needed to act when strength is required; do not let incapacitation become permanent.",
      "Honor sacrifice made for the freedom of others, whether or not it was acknowledged at the time."
     ],
     "anathemaFull": [
      "Submit voluntarily to unjust captivity when the capacity to resist remains.",
      "Betray those who trusted you with their freedom or survival.",
      "Allow those in chains to remain so when you had the means to act and chose not to."
     ]
    },
    {
     "name": "RAHMA",
     "fullName": "RAHMA, Goddess of Mercy",
     "headerLabel": "Teban Pantheon · Goddess of Mercy",
     "tagline": "She Blessed by Light · Mercy · the Winged Goddess",
     "epithets": "She Blessed by Light · Mercy · the Winged Goddess",
     "img": "art/rahma-1.webp",
     "img2": "art/rahma-2.webp",
     "hasArt": true,
     "animal": "—",
     "colors": [
      "#ffffff",
      "#c9962a",
      "#e8d8a8"
     ],
     "symbol": "A pair of white wings embracing a golden sun.",
     "p1": "Rahma was an Incarnation of the Radiant Compact before she was a Teban goddess. She arrived in Tebas on her knees, returning a child whose taking the Tebans had read as aggression, and she did not contest the charge.",
     "p2": "Benu acknowledged the harm and gave her a second chance she had not asked for. Her doctrine makes no exceptions. It condemns killing even in self-defense, and it holds that no soul still unjudged is beyond a different course.",
     "concerns": [
      "mercy",
      "redemption",
      "charity",
      "second chances",
      "the protection of the oppressed"
     ],
     "edictsShort": [
      "Offer every unjudged soul a second chance.",
      "Act against cruelty to the defenseless.",
      "Do right through right means."
     ],
     "anathemaShort": [
      "Kill any sentient being, even in self-defense.",
      "Declare a living person beyond redemption.",
      "Refuse genuine need for shelter or aid."
     ],
     "attr": "Wisdom or Charisma",
     "font": "heal",
     "sanct": "can choose holy",
     "skill": "Medicine",
     "weapon": "mace",
     "domains": "Family · Healing · Protection · Repose",
     "altDomains": "(alt. Ambition · Truth)",
     "spells": "soothe (1st) · vital beacon (4th) · regenerate (7th)",
     "fullParas": [
      "\"There is a second chance here for everyone; even those who refuse to follow the light are still welcome.\" — Rahma's declaration.",
      "\"What is required for integrity of conduct: what is right is right for everyone; what is wrong is wrong for everyone; there is no correct wrong for the sake of a greater good.\" — Rahma's declaration.",
      "\"Life rests in the hand of a single Judge; it is not ours to take what has not yet been judged.\" — Principles of Mercy.",
      "Rahma arrived in Tebas in the year 108 of the Fourth Era, returning a child who had been taken from the kingdom under circumstances the Teban government interpreted as an act of aggression on her part. She did not contest that interpretation. She arrived on her knees before the Pharaohs and delivered the child. Benu received her, acknowledged the harm she had done, and gave her a second chance she had not asked for.",
      "Before she was a Teban goddess, she was the Incarnation of Charity, one of the seven who carry the faith of the Radiant Compact. Neither the Compact nor Rahma herself openly discusses the circumstances of her departure. Tebas knows that she arrived with her Malak, the luminous servants she brought from her former faith, and with the Aklramadii, the ash-eating people who had followed her from her previous home. All of them had followed her into whatever failure she was then accounting for.",
      "Within three years of her arrival, she had moved from object of suspicion to devotional subject. Her approach is consistent. She does not ask for agreement, does not require belief, and does not separate her mercy from her clear sense of what is and is not acceptable. She abominates killing even in self-defense. She holds that every individual who has not been finally judged retains the right to attempt a different course, and she makes no exceptions for the severity of what someone has done. Her theology does not negotiate on these points.",
      "In ordinary life she appears as a young woman, barely past adolescence, in simple clothes, calm and approachable. Her combat form, deployed only when the people she protects are directly threatened, is a radiance that most observers cannot look at directly, combined with a voice that functions below the conscious level.",
      "Her symbol is a pair of white wings embracing a golden sun."
     ],
     "edictsFull": [
      "Extend mercy and the opportunity for a different course to every being who has not been finally judged.",
      "Act against cruelty toward the defenseless and inclemency toward the defeated.",
      "Do not perpetuate suffering that can be ended.",
      "Do what is right through the right means; a good outcome does not sanctify a harmful method."
     ],
     "anathemaFull": [
      "Kill any sentient being, including in self-defense.",
      "Declare any individual beyond the possibility of a different course while they still live.",
      "Abuse the weak or vulnerable under any justification.",
      "Refuse shelter, food, or medical attention to someone whose need is genuine."
     ]
    },
    {
     "name": "YASHTAL",
     "fullName": "YASHTAL, Goddess of Knowledge",
     "headerLabel": "Teban Pantheon · Goddess of Knowledge",
     "tagline": "Goddess of Wisdom · the Humble · Goddess of Love · Lady of Cats",
     "epithets": "Goddess of Wisdom · the Humble · Goddess of Love · Lady of Cats · Guardian of the Scribes · Re-Creator of Life",
     "img": "art/yashtal-1.webp",
     "img2": "art/yashtal-2.webp",
     "hasArt": true,
     "animal": "lynx",
     "colors": [
      "#b5762a",
      "#c9962a",
      "#8a5a1e"
     ],
     "symbol": "A bronze or copper medallion bearing a lynx biting a scroll.",
     "p1": "Yashtal was the other Pharaoh, Atunnis's counterpart. She called down judgment on his tyranny, submitted to it, and then governed Tebas alone with an absent army and a border war pressing in.",
     "p2": "She unified the written language, set the agricultural calendar, and ended the tribal wars. When Atunnis and their children fell, she used the Scroll of Life to return them and did not survive the working.",
     "concerns": [
      "knowledge",
      "love",
      "writing",
      "cats",
      "wisdom",
      "the Scroll of Life"
     ],
     "edictsShort": [
      "Pursue knowledge across all disciplines.",
      "Share knowledge with sincere seekers.",
      "Act with humility."
     ],
     "anathemaShort": [
      "Destroy or hide knowledge for advantage.",
      "Claim authority in an unstudied field.",
      "Let pride refuse correction."
     ],
     "attr": "Intelligence or Wisdom",
     "font": "heal",
     "sanct": "can choose holy",
     "skill": "Arcana",
     "weapon": "staff",
     "domains": "Fate · Knowledge · Magic · Time",
     "altDomains": "(alt. Healing · Truth)",
     "spells": "force barrage (1st) · perceive the threads of fate (4th) · truesight (7th)",
     "fullParas": [
      "\"Yashtal, with the Scroll of Life, brought back her love, Atunnis, from the dead...\" — from The Lynx and the Jackal.",
      "\"There is no greater proof of wisdom than humility.\" — Yashtal's teaching.",
      "\"Through our eyes we learn; through our mind we understand; but true revelation, only from the heart will we obtain.\" — Yashtal's teaching.",
      "Yashtal was the other Pharaoh, Atunnis's counterpart and partner. She called on Benu and Ackhet to intervene in his tyranny, submitted to the resulting judgment, and then governed Tebas alone while Atunnis was in exile and Kastoy pressed in from the border. She organized the Teban dialects into a single written language, established the agricultural calendar, and prepared the heirs who would follow her. She divided the land between the tribes and ended the territorial conflicts that had cost Tebas more in internal violence than any external war. She did all of this while managing a kingdom progressively weakened by an absent army, and made no complaint to the divine authorities she had invoked, whose judgment had caused that absence.",
      "She was raised among the Ánates before her Pharaonic education began, and that origin gave her a working knowledge of the death-management the Ánate tradition had developed over generations. At the end of her reign, that knowledge had a specific use. When Atunnis and their children fell in the final campaign against Kastoy, she used the Scroll of Life, an artifact she had spent her rule constructing, which broke the barrier between the Spirit Realms and the material world. They came back, and the army that returned finished the war. Yashtal did not survive the working. She passed directly to the Spirit Realms and waited for Atunnis in Ma'at.",
      "Her elevation to divinity was posthumous, confirmed by the other deities after the event. She is the goddess most consulted by those who work in arcane, scholarly, agricultural, and scribal fields, and her clerics tend toward practical specialization. Lynxes and cats are sacred in her temples. She is represented with a cat's face, a staff in one hand, and a white flame in the other.",
      "Her symbol is a bronze or copper medallion bearing a lynx biting a scroll."
     ],
     "edictsFull": [
      "Pursue knowledge across disciplines; incompleteness in one field compromises understanding in all others.",
      "Share knowledge with those who seek it with genuine purpose.",
      "Act with humility; certainty of position is not a defense of character.",
      "Apply the whole of your knowledge when it is needed, regardless of the personal cost."
     ],
     "anathemaFull": [
      "Destroy or conceal knowledge for political or personal advantage.",
      "Claim authority in a field you have not studied.",
      "Allow pride in your expertise to prevent you from accepting correction."
     ]
    }
   ]
  },
  {
   "id": "fae",
   "name": "The Fae Lords",
   "type": "Major Pantheon",
   "accent": "#8b6fe0",
   "accentDeep": "#6a4fc4",
   "tagline": "The exiled gods of the Fae, lords of duels, craft, the hunt, and the Courts.",
   "blurb": "The Fae Lords come from a world that failed, and they brought their people into this one. They rule duels and craft, the hunt and the sky, and answer to the Courts and their codes.",
   "lore": {
    "origin": [
     "The Fae Lords existed before the Ninth World was born. Their origin belongs to Neielcireen, the second world ever made, shaped by the will of the earliest Lords and the power of the Elemental Sovereigns. In that place, the true essence of the Fae found expression. It was a world of unmatched beauty where nature was permanently abundant and time held no dominion. The Fae lived hedonistic lives given over to art and magic, guided by the many Courts whose intricate dealings made their society as dangerous as it was splendid.",
     "That paradise ended as the first world had ended, and most of it was destroyed. Portions survived, pulled free of their own existence by the power of certain Courts and held in the void between worlds, waiting for the right moment to return.",
     "The Fae Lords then built the Ninth World, together with other deities whose worlds had also been annihilated and others who had not yet given form to their creative ambitions. They shaped it from pieces of each of their experiences, in the hope that something, this time, might endure against the entropy that had undone the eight attempts before it.",
     "The Lords contributed art, Fae magic, passion, and curiosity. Led by Dalantherion, a Lord of the Winter Court, they managed to rescue a portion of the Second World and bind it alongside the Ninth, giving shape to what is now known as the Fae Lands."
    ],
    "sects": [
     {
      "name": "Vanyrse",
      "subtitle": "Balance of power, kept through precise disruption",
      "paragraphs": [
       "Those who have encountered the Vanyrse from the wrong direction commonly describe them as a guild of fanatic assassins, which is not accurate. They are a religious order native to Helgória, the Forest That Grows, guided by priests of the New Triad and dedicated to a single purpose: maintaining the balance of power across Eion, within the limits of their reach.",
       "Their method is surgical disruption. Overpowered nations are checked before they can dominate their neighbors. Individuals who accumulate too much influence find their allies bought out from under them. Marriages whose offspring would shift a balance critically are ended before an heir is born. The Vanyrse operate from the conviction that extreme concentrations of power, in any form, create conditions for catastrophic violence, and they apply small, targeted harm to prevent much larger, diffuse harm. They have stopped asking whether this calculus is correct. Their normal field of operation is Helgória and the border regions of the southern continent, and they undertake excursions beyond these only in cases of unusual urgency. Their activities extend beyond the removal of targets. The Vanyrse also assist farmers and shepherds during planting and herding seasons, and maintain quiet protection over Fae cities and their temples. The few with enough knowledge to speculate attribute to them events whose true cause history obscures, such as the collapse of Troriad and the death of the Hiberian royal family at the end of the Third Era.",
       "Their religious justification serves as a moral compass more than as a mandate. When the Three Ladies' doctrines would prohibit an action the Vanyrse consider necessary, they set the doctrine aside and act anyway. In any honest sense, the sect is a temporal operation that happens to be staffed by believers."
      ],
      "symbol": "Three spheres, representing the three moons, arranged as a pyramid.",
      "colors": "dark gray, silver, black",
      "benefits": "Safehouses, disguises, forged documents, contacts, travel resources, and referrals for work.",
      "edicts": [
       "Maintain the balance of power between nations, individuals, and institutions; act to prevent catastrophic imbalance before it manifests",
       "Complete every mission accepted; do not abandon an assignment once it has been undertaken",
       "Eliminate sanctioned targets without exception"
      ],
      "anathema": [
       "Refuse or abandon a mission once it has been accepted",
       "Kill any sentient creature outside the demands of a mission or when they do not directly obstruct its completion",
       "Attempt to leave the Vanyrse",
       "Accept or allow a member who does not carry Fae heritage"
      ]
     },
     {
      "name": "The Judges",
      "subtitle": "\"Justice wields a sword with both hands.\" — Trial by Duel",
      "paragraphs": [
       "The Judges trace their origins to a small faction within the Battle Choir that originally inspected weapons and assessed duelists before formal contests. Over time, the faith of their patron gods, Dalantherion and Aien'Elleir, worked through their judgment in ways that produced measurable, binding results. Rituals developed and grew complex, and their verdicts became supernaturally enforced.",
       "From this process emerged the Trial by Duel, a practice now accepted across all of Eion as a legitimate means of resolving disputes. A Judge evaluates whether the contesting parties are balanced in capability, whether the matter at hand can fairly be resolved through combat, and whether the demands on both sides are reasonable. If all conditions are met, the duel proceeds. The outcome is absolute, and the loser either dies or accepts permanent exile from the place where they lost. Refusal to comply invites the Judge's personal enforcement. If the Judge is killed or the refuser evades them, the full order mobilizes in escalating numbers until the verdict is carried out.",
       "The founding maxim of the sect is: Justice wields a sword with both hands. Its members travel as wanderers, train constantly with longswords, and maintain absolute impartiality as the functional core of their worth. A Judge who cannot be impartial must withdraw from a case entirely.",
       "Trial by Duel, Conditions of Petition. Not every grievance qualifies for a Duel. The Judge evaluates the petition against several concrete conditions. A petitioner may not challenge a monarch or territorial lord without compelling justification. Being the legitimate heir to the throne, or acting to halt a rebellion approaching outright massacre, may qualify; personal grudge does not. A petitioner may not invoke Trial by Duel to escape a justice process they have already submitted to. The relative capability of both duelists is assessed, as are the downstream consequences of exile or death for each party. The Judge's decision on whether a Duel proceeds is final and cannot be appealed."
      ],
      "symbol": "Two longswords standing upright, gripped by gauntleted hands, separated by an open palm, or two longswords crossed with points facing downward.",
      "colors": "silver, black",
      "benefits": "Longsword training, dueling instruction, martial technique study, lodging, safehouses, travel resources, knowledge of dueling ritual law, diplomatic immunity when summoned to adjudicate or enforce a verdict.",
      "edicts": [
       "Remain absolutely impartial when called to judge or oversee a Trial by Duel",
       "Enforce every verdict you have rendered; pursue and compel compliance from those who refuse",
       "Answer every legitimate summons to adjudicate a duel unless your impartiality is demonstrably compromised"
      ],
      "anathema": [
       "Allow a verdict you presided over to go unenforced without genuine effort to enforce it",
       "Accept a petition for Trial by Duel that is unreasonable, fabricated, or cannot be legitimately resolved through combat",
       "Engage a fellow Judge in lethal combat before completing the mandatory identification, offer of surrender, and one-hour withdrawal",
       "Engage in political affairs in your own name while serving as a Judge; when political involvement becomes unavoidable, relinquish the title until it ends",
       "Accept a petition from or admit a member who does not carry Fae heritage"
      ]
     },
     {
      "name": "The Battle Choir",
      "subtitle": "Keepers of the Fae martial tradition across reincarnations",
      "paragraphs": [
       "The Battle Choir is a brotherhood whose purpose is to ensure that the martial traditions of the Fae people never die. It is not a military organization in the conventional sense, though it has produced more Fae warriors, tacticians, and weapon-masters than any other institution in Fae history. Its means are training, record-keeping, and the transmission of knowledge across reincarnations. The sect preserves the name and Song of every member, so that when they return to life in a future incarnation, they can find the path they have already walked and resume a Song in progress, or at minimum recover the martial knowledge they had mastered in prior lives.",
       "Members serve four patron gods: Dalantherion, Aien'Elleir, Dareth'Shaellen, and Thol Elsur. They call each other brothers regardless of court allegiance, and they have fought on opposite sides of the same battlefield more than once without any formal conflict within the sect arising from it. The protocols governing brothers in combat are precise and non-negotiable: identify yourself, offer surrender, withdraw for one hour. If the conflict still exists when the hour is done, the fight can resume. If a brother falls at another's hand, the survivor owes them a recorded death, a proper disposal of weapons, and a declaration of their name and Song.",
       "Following the destruction of the entire House of Elsur in what came to be known as the Genocide, the Battle Choir declared an indefinite period of mourning and formally prohibited its members from dying in service of human causes on either side of any human conflict."
      ],
      "symbol": "A golden coat of arms crossed by a black band, bearing a bow, a broad-bladed sword, and a longsword, or the four divine symbols of the patron gods arranged on a black field.",
      "colors": "black, gold",
      "benefits": "Weapons training, battle knowledge, records of past lives and Songs, mentors, lodging, expedition funding for martial or archival purposes, safehouses, military equipment at reduced cost.",
      "edicts": [
       "Preserve the martial traditions and combat knowledge of the Fae people through practice, record, and transmission",
       "Follow Battle Choir protocol when facing a fellow member in combat: identify yourself, offer surrender, withdraw for one hour, then re-engage only if the conflict persists",
       "Record the death of every fallen member, secure their weapons, and report their name and Song to a sect lodge"
      ],
      "anathema": [
       "Erase or falsify records of a member's Song or death",
       "Kill a fellow member before completing the full identification, surrender offer, and one-hour withdrawal protocol",
       "Abandon the martial focus of your Song while remaining in the sect",
       "Accept a member who does not carry Fae heritage"
      ]
     },
     {
      "name": "The Order of Nsaillos",
      "subtitle": "Diplomacy with other peoples and vigilance against the Stellar Gods",
      "paragraphs": [
       "Founded in the growing city of Daas Elsur, the Order of Nsaillos emerged from a recognition that the accumulated losses of the Fae people, the Genocide chief among them, demanded a different strategy than the ones that had produced those losses. Isolation had not preserved the race, and an aggressive martial posture had not secured it. The Order was formed to try something the Fae Lords had rarely attempted at an institutional level: sustained diplomacy with other races, combined with organized vigilance against the returning threat of the Stellar Gods.",
       "The Order absorbed members from the Battle Choir, groups of Cyran catalyst-mages, the newly constituted Judges, and the dissolved sect known as the Storm Wanderers. It incorporated elements of human chivalric tradition, including hierarchy, codes of conduct, formal oaths, and noble titles, as practical tools for building relationships with human institutions.",
       "The Order maintains a formal association with the Silver Cross and has used that connection to establish the first real diplomatic channels between Fae and human nations. Its members carry varied backgrounds and agendas, but all of them share the same two purposes: to watch for the Stellar Gods, and to build something between the Fae and others that does not require a field of bodies to maintain."
      ],
      "symbol": "A Fae rune meaning silence, painted blue on a red field.",
      "colors": "blue, red",
      "benefits": "Safehouses, allies, contacts, diplomatic guarantees, noble titles, mission support.",
      "edicts": [
       "Avoid unnecessary violence; exhaust alternatives before resorting to force",
       "Protect Fae traditions, sacred sites, and people by any means available",
       "Work toward diplomatic relations between the Fae and other races of Eion"
      ],
      "anathema": [
       "Associate with or knowingly assist servants of aberrations",
       "Commit violence that a sincere diplomatic effort could have prevented",
       "Suppress, discard, or destroy Fae cultural knowledge",
       "Accept a member who does not carry Fae heritage"
      ]
     },
     {
      "name": "The Cyran Emissaries",
      "subtitle": "Guides toward Songs that do not involve killing",
      "paragraphs": [
       "One of the more recently organized sects, the Cyran Emissaries were formed in response to a problem the Battle Choir's existence had made acute. The Fae people were producing warriors at a rate that outpaced their production of everything else. The Emissaries gathered the servants of Cyratis, Ryniah, and Tarune under a single structure dedicated to rebalancing Fae civilization toward the Songs that did not involve killing.",
       "Based on the island of Cyratis, the Emissaries organize and catalogue the practice of the Scyvoss, fund artists and poets, lead expeditions in search of knowledge needed to complete the Cyran Monolith, and work to restore the social sophistication of a people whose culture was reshaped by centuries of survival. The sect divides into three internal factions:",
       "The Conduits are servants of Cyratis, dedicated to completing the deity's unfinished work. They study Galvarcanism, seek missing pieces of the Monolith, and protect the island's defenses. The faction draws primarily from Fae who have already lost their Songs, and who will not return to the Cycle regardless of how this life ends. What remains of their Song is given entirely to sustaining and completing the Monolith. Most do not reincarnate, and they have accepted that there will be no second life.",
       "The Emanators are servants of Tarune, tasked with organizing and propagating the Scyvoss. They teach apprentices, locate lost sources of knowledge, recover tomes and magical manuscripts, and contest any sect or organization that holds magical power, whether or not the knowledge in question originated with the Fae people. Emanators spend their early incarnations in physical scholarly work, cataloguing, restoring, and organizing, and only venture outside Cyratis after several lifetimes of foundation-building. They reincarnate frequently and track their own progress with precision.",
       "The Incitors are servants of Ryniah, responsible for the social dimension. They patronize poets, cultivate passions, generate intrigues, sponsor romances, and generally disrupt the drift of Fae society toward pure martial obsession. The Incitors also explore new territories and encourage others to do the same. They are the most mobile of the three factions and the most visible outside Cyratis's libraries."
      ],
      "symbol": "A blue pennant bearing a monolith blooming from a rose, with the Garyun carved at its peak.",
      "colors": "blue, silver",
      "benefits": "Training in the Scyvoss or Galvarcanism, expedition funding, instruction in interpersonal relations, ritual knowledge at reduced cost, equipment for travel, magic, and crafting at reduced cost.",
      "edicts": [
       "Protect Fae culture: record it, defend those who preserve it, and recover what has been lost",
       "Fulfill the obligations of your faction within the sect with regularity",
       "Seek out knowledge that benefits your people and bring it back"
      ],
      "anathema": [
       "Kill another Fae under any circumstances; in extremity, incapacitation is the limit",
       "Reveal Fae knowledge to non-Fae except when strictly necessary to advance a critical goal",
       "Pass over an opportunity to meaningfully improve the condition of your people when action was within your power",
       "Accept a member who does not carry Fae heritage"
      ]
     }
    ],
    "beliefs": [
     {
      "title": "Neielcireen",
      "paragraphs": [
       "The Fae do not believe they are native to the Ninth World. They came from a prior existence, an idyllic paradise that fulfilled the most untouchable utopian ideals of any Fae, lost to Azoth. When their enchanted realm was destroyed, the Fae Lords seized a portion of Neielcireen and attempted to save what they could. That small fragment of paradise is known as the Fae Lands, though it also keeps the name Neielcireen, and it remains connected to the Ninth World. The creation of Neielcireen is so ancient that even Fae tradition cannot reliably name which Lords made it first or who fashioned their people. Because that creation took place in a world apart from the Ninth, the Fae do not suffer the consequences of mortal existence in the same way other races do."
      ]
     },
     {
      "title": "The Cycle",
      "paragraphs": [
       "If anything comes close to a religion for the Fae, it is the belief in the Cycle, a continued existence of the soul that repeats across many incarnations until each Fae's Song is complete. Some Fae live the entirety of their Songs in a single lifetime. Others reincarnate so many times that they come to accept their existence will likely have no end. Each Fae's Song is personal, and only they can determine when it is finished, but the Fae Lords exercise a more informed judgment over those Songs. The Three Goddesses of the Cycle maintain the order of reincarnations in a way that gives every soul time and opportunity to complete their purpose. Occasionally, they terminate Songs that have occupied too much space in the world's unfolding."
      ]
     },
     {
      "title": "The Banished Prince",
      "paragraphs": [
       "Even as a people and a faith in decline, the Fae and the Fae Lords carry their own share of blame for their twilight. One such share belongs to the banishment of a prominent prince of the Winter Court, whose audacity, irreverence, and excess of confidence led to an irrevocable exile.",
       "The prince, close as he was to the First to Create, contested glory with Dalantherion across ages predating the cataclysm. In the confidence of that amicable rivalry, he began to boast of his freedom and to disrespect one of the few immovable traditions of the Fae Lords, the Duel.",
       "The prince and Dalantherion once competed for the attention of a Primeval Maiden during the distant age of the Wars of Inheritance. The Maiden, unable to choose between them, proposed they settle it through a Duel. The prince lost. He swore to withdraw from the Maiden as agreed, then broke the oath, for reasons that history never recovered, and turned against his former rival. The triangle persisted until the prince sought the Maiden's full attention for himself and began moving against Dalantherion covertly.",
       "When his treachery was uncovered, a poison carefully constructed against Dalantherion over a long period, the prince had his Song revoked even after having fulfilled it, and was exiled to strange lands where, according to the First to Create, he would learn to live with failure and pride in the company of nothing.",
       "The Maiden, implicated in the tragedy by some measure, received her own punishment: banished from Neielcireen, forbidden to return among her people until the world changes."
      ]
     },
     {
      "title": "Vaereth, the Forsaken Soul",
      "paragraphs": [
       "The Fae tell the tale of Vaereth as one of grief. In the dark chaos of the Draconic Tyranny, the Savage Mother Eastarus laid violent claim upon Sarithiel Star-Eater, Dari'sha's priestess. From that profane act was born Vaereth, the Forsaken Soul, a being neither mortal nor beast and a tormented reflection of stolen innocence.",
       "Born beneath the baleful Eye of the Wolf, Vaereth was driven to bloodshed by the accursed violence woven into its birth, against its own will. The Fae hold that Tarvignon was the site of its tragedy, not its crime.",
       "It was the Wild Hunt that rode forth to confront Vaereth when the signs of the Eye of the Wolf returned. Each time, the Hunt gathered at the voice of Sarithiel herself, reborn ahead of Vaereth's return, who called to them in prophecy and in sorrow. Every one hundred and twenty-five years, when Sarithiel's spirit awakens anew, the Fae ready the Hunt, most recently in 110 of the Fourth Era. They do not fear Vaereth's return as a terror, because they know it as a broken soul to be released from its cursed cycle."
      ]
     },
     {
      "title": "The Song",
      "paragraphs": [
       "In human terms, the Song might be described as the objective of the soul. Every Fae possesses their own Song, including the Fae Lords, and will attempt to complete it across as many incarnations as necessary. Some Songs are simple: found a dynasty, compose an eternal piece of music, forge a blade that never loses its edge. Others are impossible to finish: restore Neielcireen, name a constellation, kill a god. Regardless of its objective, the Song calls the Fae back to life until it is done.",
       "A Song is created through a blend of prophecy, personal desire, family history, and passion. Fae born under auspicious omens may have Songs imposed on them. Those more centered determine their own. Long-lived families tend to impose increasingly grand Songs on their descendants. The most passionate Fae can devote entire lifetimes to an early love.",
       "A Fae is considered an adult from the moment their Song becomes clear to them. Some take a full century to perceive it, and others understand it in a few decades. The conventional threshold is around one hundred and twenty-five years of age. The Triad does not enforce it as a rule. It is a social recognition that by that point, the direction of the soul should have declared itself.",
       "A Song can change across incarnations, as music changes in tone, but retains a defined ending. When a Fae reaches that ending, their soul departs the Cycle and transcends. Their presence endures in the world through the legacy of what they created or destroyed, and they pass into the Fae afterlife, where all extinct Courts await new arrivals and all the heroes and villains of Fae history wait to hear a new Song sung among them.",
       "The Song constrains the Fae's incarnation so that they never return in a form that would make completion impossible. If the Song requires being female, the Fae will always incarnate as a woman. If the Song binds them to a family, they will be born into it or connected to it by some means.",
       "There is no fixed number of reincarnations and no limit to how many chances a Fae receives, but restrictions apply. The Triad of the Cycle can bar or extinguish Songs that no longer serve a purpose, that have occupied too much space in the ages, or that can no longer be completed. When a Fae loses their Song in this way, there is no second chance. Their soul leaves the Cycle and is condemned to oblivion, ceasing to exist entirely."
      ]
     },
     {
      "title": "The Three Moons",
      "paragraphs": [
       "Eldair, the golden; Ruinen, the scarlet; and Kartis, the pale. To the Fae, the three moons of the Ninth World are the physical representation of the Triad of the Cycle, keeping constant vigil over the pursuit of Songs and the creation of new ones. The Fae can predict lunar positions and phases with near-perfect accuracy days in advance, a feat other races consider impossible."
      ]
     },
     {
      "title": "The Wild Hunt",
      "paragraphs": [
       "When Ruinen conceals herself and her red light disappears from the sky, the howling of wolves is heard across every kingdom, calling forth the Wild Hunt, a feast dedicated entirely to Dareth'Shaellen.",
       "Of the three moons, Ruinen's cycle is the longest and the one most nearly predictable by non-Fae. The scarlet moon rarely conceals itself more than once every ten years, and that interval gives the Fae time to prepare for each new Hunt.",
       "Once every one hundred and twenty-five years, all three moons align in the sign that other peoples call the Eye of the Wolf. The Fae call the alignment itself the Wild Hunt. The last one came in 110 of the Fourth Era, the Year of the Wild Hunt, when Etoia was destroyed.",
       "The tradition repeats without exception. Several weeks before Ruinen's disappearance, the priests of Dareth'Shaellen call together all who wish to participate, naming the place where the Hunt will begin. It may be an ancient ruin, a corrupt city, a village suffocating under its own incapable population, or any site that has grown decrepit enough to need renewal in Dari'sha's eyes.",
       "One priest serves as the Avatar of the Hunt, typically the eldest and most experienced present. The Avatar alone wears red throughout the entire feast, and the other participants wear white. When the Hunt begins, the starting point is devastated. Ruins are torn down, cities burned, villages massacred. Some survivors are left alive to flee. The following night, the Hunt follows those survivors wherever they go, destroying, pillaging, and sacking whatever stands in the way, along with whoever refuses to participate or offers organized resistance. Survivors are spared and sent fleeing again, to be hunted the next night. This continues until Ruinen reappears in the sky, at which point the Avatar of the Hunt blesses the hunters and declares that Dari'sha is satisfied.",
       "Where the Hunt ends, a monument to Dareth'Shaellen is raised. If conditions allow, the Fae found a settlement there, with the goddess's blessing. Any survivors who remain when the rite concludes are spared, and their descendants are protected from future Hunts. They also become eligible to join the hunters, summoned for future Hunts and told in advance where the next one will begin.",
       "There are no fixed rules for the scale or intensity of a Wild Hunt, and each one differs from the last. If no survivors emerge at all, if all were killed or surrendered to death, or if the Hunt began in an uninhabited place, the Avatar of the Hunt becomes the prey, fleeing by day and hiding at night. If they are captured before the rite concludes, they are sacrificed and a successor is named. If they survive until the final night, they complete the rite and retire from the Wild Hunt forever, naming their own successor. A Hunt that fails becomes the starting point of the next one."
      ]
     },
     {
      "title": "The Courts",
      "paragraphs": [
       "The organization into Courts is among the traditions that survived the loss of Neielcireen. The Courts once embodied the Fae's complicated and treacherous relationships, the endless intrigues that drove Songs of old. They are now a formal alliance between the Fae and their Lords.",
       "A Fae of considerable renown, or an Atar in rare cases, may swear loyalty to the gods of one of the three surviving Courts and serve them as champion and representative in the world. In return, they receive attention in life and a place in the Court when their Song is complete.",
       "The Courts challenge each other, testing their champions by sending them against one another or directing them to seize what another Court holds. A Court's champion may be tasked with winning the beloved of another Court's champion, or challenged to a duel to the death where both Songs are at stake. To complete a Court's mission is a profound satisfaction, one step closer to rest beside one's gods when the time comes.",
       "The three surviving Courts are:",
       "Court of Winter: Home to Dalantherion, Phaeranny, Thol Elsur, and Galaniani, and devoted to martial excellence and exploration. Its champions wander Eion, challenging others to duels to the death or seeking uncharted regions to consecrate as sanctuaries for their Lords. They are called Winter Champions for the cold focus they bring to their objectives.",
       "Court of Ages: Home to the New Triad of Dareth'Shaellen, Aien'Elleir, and Narandi'Vallenas. The members of this Court concern themselves less with intrigue and competition and more with strengthening the presence of their Ladies and ensuring the proper functioning of the Cycle. They are called Champions of the Cycle.",
       "Court of Summer: Home to Tarune and Ryniah, and the most audacious and jovial of the three Courts. Its champions are typically bards, thieves, and various schemers capable of achieving objectives through subtlety, whether by winning hearts, stealing knowledge, sequestering people from altars, or raiding tombs for magical records. They are called Laughing Champions."
      ]
     },
     {
      "title": "The First City",
      "paragraphs": [
       "When the Fae Lands lost their connection to the Ninth World, most Fae were left without a home. Their only refuge at the time was a fragment of their old world, suddenly unreachable from the outside.",
       "Thol Elsur, served by the inglorious Storm Legion, solved this by razing human-held lands and binding their inhabitants as slaves, forcing them to build a home for the Fae people. In his arrogance he named it the First City, ignoring every other city built before it.",
       "The First City endured for centuries, governed with an iron grip by Thol Elsur and sustained by forced labor and human suffering, while Fae society flourished and organized itself, allowing new Fae settlements to take root elsewhere, Helgória and Shardan Uhlan among them.",
       "A mutiny organized by one of Thol Elsur's concubines and her half-Fae children eventually brought down Fae hegemony, forcing the Fae to coexist with the dragons who dominated the world in that era. Trapped by his own arrogance, Thol Elsur refused to abandon his doomed creation and was condemned to remain over the forgotten ruins of the first Fae civilization."
      ]
     },
     {
      "title": "The Fall of Lightning",
      "paragraphs": [
       "The Tyrant's return came in the Third Era, restored to his divine status after ages of obscurity by one of his ancient legionaries. Thol Elsur's power threatened the fragile equilibrium within the World Shield, and his presence did not go unnoticed by other gods.",
       "Using a fraction of his restored power, Thol Elsur removed a section of the First City's ruins and relocated them within the Astral Plane, creating the domain of the Fall of Lightning, a resting place for the souls of Fae whose Songs reflect war, battle, or domination. The Fall of Lightning is a bulwark that surrounds the Crossroads and walls off access to the Fae Lands. It also houses other Fae deities who have not yet passed beyond."
      ]
     },
     {
      "title": "The Crossroads",
      "paragraphs": [
       "Governed by the New Triad, the domain of the Crossroads is a land of passage. For those whose Songs have been completed, it is a transit, and for those who will reincarnate, a waiting place in the beyond. Reflecting something of the idyllic beauty of the Fae Lands, the Crossroads consists of forested regions surrounding three temples, each dedicated to one of the Triad's goddesses, along with small villages inhabited by divine servants. The atmosphere carries a calm and drowsiness, like a place of healing.",
       "The Crossroads emerged from the separation of the Material Plane from the Between-Worlds when the Astral Curtain was raised. They remain the connection between the two dimensions and shelter all those who await their outcome in the Cycle. When a Fae dies, Aien'Elleir judges them. Those who must return to complete their Songs await Narandi'Vallenas's summons back to life. Those whose Songs have been fulfilled are guided by Dareth'Shaellen to their final rest in the Fae Lands, freed from their Songs at last. If a Song is lost, no longer reachable or no longer relevant, Aien'Elleir erases it and Dareth'Shaellen strikes down the soul, which vanishes from existence. Their memories and deeds are forgotten, and they occupy no further place in Fae history."
      ]
     },
     {
      "title": "The Fae Lands",
      "paragraphs": [
       "What remained of Neielcireen, rescued by the Lords, was bound to the Ninth World through the Astral Curtain and became the paradise awaiting Fae whose Songs have been successfully completed. The Fae Lands are divided among the Courts and shaped by their influence. The lands surrounding the Winter Court exist in a permanent twilight circled by cold winds, and the chill grows more intense toward the Court's center. The Court of Ages imposed an atmosphere of starlit night over its domains, silent territories where inhabitants appreciate the stillness of the afterlife. The Court of Summer occupies a region of pleasant warmth and vivid life, where dawn permanently illuminates the sky and the grasses are always wet with dew."
      ]
     },
     {
      "title": "The Scyvoss",
      "paragraphs": [
       "The Scyvoss is the full body of traditions, chants, gestures, and objects used by the Fae people, and the doctrines descended from them, to give form and focus to magic.",
       "Like the magical traditions practiced by schools of other races, the Scyvoss works to create an affinity between the practitioner and the surrounding environment, so that the caster's will imposes itself upon reality and allows magical power to flow from mind to world. The difference lies primarily in method.",
       "The Scyvoss is more informal than most traditions, dispensing with many of the hermetic and doctrinal conventions other races use to standardize magic, and it often makes sense only to its own practitioner. The Fae do not recite words in a language of power. They use poems in their own tongue, or in any language whose sounds serve the working better. They also dispense with prescribed gestures designed to maintain a controlled trance, and a Scyvoss practitioner moves their body in whatever way best directs their inner energy with precision and fluidity.",
       "Learning the Scyvoss among the Fae is open to anyone who sincerely seeks it, and one rule governs its transmission: a practitioner may never refuse a student or a request for instruction. This flexibility allows the Fae to shape and personalize their magic entirely, but at a cost. A Scyvoss practitioner's rites are so personal that teaching a specific working to an apprentice is genuinely difficult. In most cases the apprentice must alter some portion of the working and find their own expression of the same effect."
      ]
     }
    ],
    "relations": [
     {
      "name": "Pantheon of Antares",
      "stance": "Indifferent",
      "quote": "",
      "paragraphs": [
       "Indifference is the default in nearly all the relations the servants of the Fae Lords maintain with other deities. The Wars of Inheritance generated declared enmity on the Antarian side, but on the Fae side no active grievance outlasted the war. Individual Fae Lords feel a certain degree of identification with Marduk. Ariela is recognized and respected for her combat ability, and Aldar's seers are taken seriously. Some Scyvoss practitioners maintain informal devotional ties to Cástia.",
       "Sect-level friction is more concrete. Rivalries between the Steel Saints and the Battle Choir, and between the Arcane Trinity and the Cyran Emissaries, are recognized and ongoing, though they rarely generate bloodshed. The Fae regard the Antarian creation myth as probably accurate in most particulars, with selective omissions regarding the Antarian deities' own roles in certain events."
      ]
     },
     {
      "name": "Pantheon of Tebas",
      "stance": "Indifferent",
      "quote": "",
      "paragraphs": [
       "There is minimal contact and no open conflict. The myth that Narfaris once had children with a Fae Lord whose Song was lost circulates among the Fae but cannot be verified. The Judges and the Order of Nsaillos have both identified the Vigilants of Dalarid as potential partners, the former for their shared investment in justice resolved outside conventional channels, the latter for strategic proximity in the region. Formal ties have not been established. Fae observers find Teban theology introverted in a way that resists easy study."
      ]
     },
     {
      "name": "Pantheon of the Terrestrials",
      "stance": "Allied",
      "quote": "\"No ballad is made of repeated verses alone...\" — Wisdom of Tarune",
      "paragraphs": [
       "The relationship between the Fae Lords and the Terrestrials is unlike any other cross-pantheon connection in Eion, because the two traditions complement and reinforce each other. Several deities are shared between them, approached from different angles, and Nahalenia, Ryniah, and Thol Elsur exist in both pantheons. The Fae find in the Terrestrials the foundation that allows creation to persist, and both traditions share reverence for nature, the untamed, and the ancient. The passage rites of Carnonnus and the ceremonies to Kisa draw genuine Fae participation. The Myriad among the Terrestrial sects has an ongoing collaborative relationship with the Cyran Emissaries, and more recently with what remains of the Storm Wanderers. Both traditions accept their respective creation accounts as complementary, diverged from a shared root through separate cultural development."
      ]
     },
     {
      "name": "Pantheon of the Patrons",
      "stance": "Indifferent",
      "quote": "",
      "paragraphs": [
       "Distance and insularity on both sides produce limited knowledge. The few Fae who contact the Patrons' tradition tend to develop personal fascinations with J'Arizan and Syraine in particular. Former Fae inhabitants of the Sunless Dale had begun building a meaningful relationship with the Abbots before the near-elimination of that Fae population, and the birth of the Nurian house divided opinion on whether to resume it. Among known Patron sects, only the Janissaries regularly encounter Fae servants, specifically as opposing forces to the Battle Choir, and the Fae treat them as a church extension and not as an independent organization."
      ]
     },
     {
      "name": "Terminus Court",
      "stance": "Allied",
      "quote": "\"Something like a distant brother, the Reaper wanders the Courts as a Lord.\" — Helgorian oral tradition",
      "paragraphs": [
       "Elricon was once Fae, born of the people, having passed through the Cycle across many lives. His divine ascension produced a deity who operates within Fae theological assumptions by default and whose doctrines reinforce the Cycle. The boundary of their cooperation is clear. Elricon determines the moment of death, and the soul passes to the Triad's judgment, with neither side intruding on the other's domain. Fae territories treat the Reapers with respect, and the protocols of both faiths are honored in the same communities without friction."
      ]
     },
     {
      "name": "Avatars of Vice",
      "stance": "Indifferent",
      "quote": "\"Another empty form to fill the absence of human purpose.\" — Anonymous",
      "paragraphs": [
       "The standard Fae posture toward the Avatars is benign detachment. The Avatars thrive in conditions where desire is repressed and then released, a social dynamic that does not arise among the Fae, who experience no systematic suppression of want from birth. Two specific elements of the Avatars' theology genuinely interest the Fae: the Witch of the Abyss and the Soul Mire. Both connect to unresolved questions within Fae theology in ways that have produced sustained scholarly interest. Less bellicose Fae groups have occasionally found the Pact-Makers useful, particularly for accessing human agents in territories under other pantheons' influence. The Order of Nsaillos has begun comparing notes with the Pact-Makers on chivalric organizational structures, a development the Emissaries view with measured suspicion."
      ]
     }
    ]
   },
   "deities": [
    {
     "name": "NARANDI'VALLENAS",
     "fullName": "NARANDI'VALLENAS, the Weaver of Ages",
     "headerLabel": "Fae Lords · First of the Triad",
     "tagline": "Cirisine · She Who Creates · Lady of Eldair",
     "epithets": "Cirisine · She Who Creates · First of the Triad · Goddess of Fertility · Lady of Eldair · Nara · Vallenas",
     "img": "art/vallenas-1.webp",
     "img2": "art/vallenas-2.webp",
     "hasArt": true,
     "animal": "deer",
     "colors": [
      "#2f6fb0",
      "#6a4a2e",
      "#4c9c6f"
     ],
     "symbol": "The Blooming, a chalice overflowing with a grapevine.",
     "p1": "Narandi'Vallenas was once a Lady of the extinct Court of Spring. When that Court was destroyed, the Triad of the Cycle risked collapse. To prevent it, she assumed the mantle of Cirisine, the title given to whoever kindles the first spark of a Fae's Song, and became the Weaver of Ages.",
     "p2": "Beyond the Cycle, she has begun to welcome the Atar into the Fae tradition of reincarnation. She watches over planting, harvest, untouched forests, births, and festivals of fertility. She is peaceful and warm even under hostility, and she withdraws when threatened.",
     "concerns": [
      "birth",
      "fertility",
      "the Cycle of Rebirth",
      "agriculture",
      "family"
     ],
     "edictsShort": [
      "Nurture life in all its expressions.",
      "Support the beginning of new Songs.",
      "Welcome those who seek purpose for the first time."
     ],
     "anathemaShort": [
      "Destroy new life or prevent its beginning.",
      "Corrupt or obstruct the Cycle of Rebirth.",
      "Refuse sincere guidance to a genuine seeker."
     ],
     "attr": "Wisdom or Charisma",
     "font": "heal",
     "sanct": "can choose holy",
     "skill": "Nature",
     "weapon": "staff",
     "domains": "Creation · Family · Healing · Nature",
     "altDomains": "(alt. Moon · Time)",
     "spells": "soothe (1st) · vital beacon (4th) · regenerate (7th)",
     "fullParas": [
      "Narandi'Vallenas was once a Lady of the extinct Court of Spring. When that Court was destroyed in the chaos following the loss of Neielcireen, the Triad of the Cycle risked collapse. To prevent it, Vallenas assumed the mantle of Cirisine, the title given to the Lady responsible for the first spark of a Fae's Song, and became the Weaver of Ages.",
      "The title of Cirisine had passed through several Ladies over the ages, each holding it until her own Song was complete. Vallenas is simply the last to receive it.",
      "Beyond the Cycle, she has begun to welcome the Atar into the Fae tradition of reincarnation, giving half-Fae souls the option of choosing their Fae destiny. The welcome is recent, not every House accepts it, and no one can say with certainty what becomes of the souls that choose it. She also watches over untouched forests, births, festivals of fertility, and the seasons most favorable to planting and harvest, a detail overlooked by most other deities during the Ninth World's creation. Her followers divide into two groups. The first is devoted to her as a goddess of life, and consists of healers, midwives, and druids who tend to the beginning of existence. The second is drawn to her Cirisine aspect, and its members work as teachers, mentors, and patrons, encouraging new Songs and guiding those just beginning to understand their purpose.",
      "Vallenas is peaceful and consistently warm, even under contempt or hostility. In extreme situations she withdraws, and when her defense becomes necessary, other Lords and their servants take it upon themselves. Neither her priests nor her paladins raise a hand in violence.",
      "Within the pantheon, Vallenas is widely revered, even by those who do not count themselves among her devotees. Beyond the Fae Lands and the Fae peoples, however, she is little known. She did not participate in the divine conflicts of the Ninth World and bore no connection to draconic creation. Her presence is felt primarily through small altars in wild or agricultural places and through itinerant clerics who practice her teachings without seeking converts.",
      "She is described as a Fae with hair the color of earth, skin like golden wheat, and eyes like running rivers, dressed in whatever the surrounding nature offers, generally green and growing. Her associated colors are blue, brown, and green. Her sacred symbol is called the Blooming, a chalice overflowing with a grapevine. Her festivals are celebrated at the full moon, especially beneath Eldair, the golden moon, which is also used as her informal symbol."
     ],
     "edictsFull": [
      "Nurture life in all its expressions.",
      "Support the beginning of new Songs.",
      "Protect the seasons and the cycles of growth.",
      "Welcome and guide those who seek purpose for the first time."
     ],
     "anathemaFull": [
      "Destroy new life or prevent its beginning.",
      "Corrupt or obstruct the Cycle of Rebirth.",
      "Refuse sincere guidance to those who genuinely seek it."
     ]
    },
    {
     "name": "CYRATIS",
     "fullName": "CYRATIS, the Unfinished Innovation",
     "headerLabel": "Fae Lords · The First Cyran",
     "tagline": "Forger of Kingdoms · Creator of Galvarcanism · the Songless",
     "epithets": "The First Cyran · Forger of Kingdoms · Creator of Galvarcanism · the Ascending Monolith · the Songless · Hero",
     "img": "art/cyratis-1.webp",
     "img2": "art/cyratis-2.webp",
     "hasArt": true,
     "animal": "—",
     "colors": [
      "#c9c9d2",
      "#c9a24b",
      "#2f6fb0"
     ],
     "symbol": "The Aardus, a monolith covered in runes and lightning bolts.",
     "p1": "Cyratis was born during the Draconic Tyranny, a Dream Wanderer whose Song was the merging of the Fae Lands with the Ninth World. The raising of the Astral Curtain made it impossible to complete. With no Song left and only one life, Cyratis answered with defiance and set out to force Fae history to remember a Songless Fae.",
     "p2": "That defiance produced Galvarcanism, a standardization of Scyvoss that sustains complex constructs and extends the life of Fae. Cyratis tested it first on themselves and lived for millennia, long enough to help end the dragons' rule. At the end, they powered the Monolith with their own body, and their consciousness still lives within it.",
     "concerns": [
      "arcane innovation",
      "sacrifice",
      "legacy",
      "Fae craft"
     ],
     "edictsShort": [
      "Pursue arcane and technical innovation.",
      "Preserve Fae history and tradition.",
      "Strive to complete what others have abandoned."
     ],
     "anathemaShort": [
      "Destroy knowledge or art.",
      "Claim credit for another's creation.",
      "Refuse to teach a sincere student."
     ],
     "attr": "Intelligence or Constitution",
     "font": "heal",
     "sanct": "can choose holy",
     "skill": "Arcana",
     "weapon": "spear",
     "domains": "Creation · Duty · Knowledge · Magic",
     "altDomains": "(alt. Lightning · Protection)",
     "spells": "force barrage (1st) · lightning bolt (4th) · teleport (7th)",
     "fullParas": [
      "Cyratis was born during the Draconic Tyranny and is known in some traditions as a Dream Wanderer, one of those rare Fae whose Song moves between realms of aspiration instead of practical achievement. Their ambition was to create a kingdom that mirrored Neielcireen, and the Song itself was the merging of the Fae Lands with the Ninth World. When Charlagaron killed Nahalenia and used a fragment of her divine power to raise the Astral Curtain, permanently separating the two planes, that Song became impossible to complete. Cyratis had not abandoned it. The architecture of the world had changed in a way that made the goal unreachable.",
      "With no Song to complete, Cyratis faced a truth no Fae had ever confronted: this would be their only life. They answered it with furious defiance, a determination to force Fae history to remember a Songless Fae no matter the cost.",
      "That defiance produced Galvarcanism, a standardization of Scyvoss that allowed magical electricity to sustain complex constructs and extend the life of Fae. Cyratis tested it first on themselves and lived. The results kept them alive through the entire First Era and into the middle of the Second, making them one of the oldest things walking beneath the world for millennia. The knowledge accumulated in that span produced the plans that ended the dragons' rule: an inviolable mountain range enclosing the free lands of the Ninth World, and a magical resonance within it that would prevent dragons from sustaining their consciousness inside the World Shield. The fortress held. In that same era, Cyratis and Berengário were allies for a time, two figures working toward overlapping goals whose relationship eventually fractured as their peoples prepared for another racial confrontation. Cyratis responded to that fracture by solving the problem for their own people. They pulled a fragment of the Fae Lands free of the Astral Curtain and placed it in the Ninth World, and gave the island their own name so the world could never forget them.",
      "Cyratis's last project was the Monolith that would power a protective barrier around that island. The barrier had to be activated before it was ready, because Berengário's forces were already approaching, and no external power source existed that could activate it in time. Cyratis used their own body, sustained by Galvarcanism, to complete the circuit. The barrier held. The Monolith still stands, and Cyratis's consciousness lives within it.",
      "The faith that grew around them after death elevated Cyratis to godhood. They are now the patron of artisans, smiths, scholars, and anyone who needs history to remember them. Their statues are androgynous and faceless, because the debate over Cyratis's sex was never resolved, and history will not settle it until the deity is freed from their own creation."
     ],
     "edictsFull": [
      "Pursue arcane and technical innovation.",
      "Preserve Fae history and tradition.",
      "Serve your people even at personal cost.",
      "Strive to complete what others have abandoned."
     ],
     "anathemaFull": [
      "Destroy knowledge or art.",
      "Claim credit for another's creation.",
      "Abandon a worthy cause solely to protect yourself.",
      "Refuse to teach a sincere student."
     ]
    },
    {
     "name": "DARETH'SHAELLEN",
     "fullName": "DARETH'SHAELLEN, the Renewal of Ages",
     "headerLabel": "Fae Lords · Darisine, Goddess of the Hunt",
     "tagline": "Dari'sha · Lady of Ruinen · the Huntress",
     "epithets": "Darisine · Dari'sha · Mairil · Goddess of the Hunt · Lady of Ruinen · the Huntress",
     "img": "art/dareth-1.webp",
     "img2": "art/dareth-2.webp",
     "hasArt": true,
     "animal": "wolf",
     "colors": [
      "#9c2f26",
      "#1a1a1a"
     ],
     "symbol": "The Hunt, a waning scarlet moon in the shape of a bow.",
     "p1": "Dari'sha was a young, tempestuous deity of the Court of Summer who assumed the mantle of Darisine when the Triad lost its founders. Darisine is the aspect of renewal, which destroys whatever is old, useless, or obsolete so the new can emerge. Without her clearing space, Cirisine could never create.",
     "p2": "Renewal tends to be violent, because resistance to endings is almost universal, and Dari'sha is blamed for storms and earthquakes that were not always her doing. During the Wars of Inheritance she moved with more force than any other Lord, convinced that much of what she erased had grown obsolete.",
     "concerns": [
      "the hunt",
      "renewal",
      "destruction of the obsolete",
      "natural cycles"
     ],
     "edictsShort": [
      "Hunt regularly and never waste your kill.",
      "Remove what is obsolete or actively harmful.",
      "Embrace impermanence as the condition of renewal."
     ],
     "anathemaShort": [
      "Preserve something past its purpose from sentiment.",
      "Refuse a legitimate hunt when called.",
      "Prevent a natural ending when the time has come."
     ],
     "attr": "Strength or Wisdom",
     "font": "harm",
     "sanct": "can choose unholy",
     "skill": "Survival",
     "weapon": "shortbow",
     "domains": "Destruction · Moon · Nature · Repose",
     "altDomains": "(alt. Freedom · Might)",
     "spells": "vanishing tracks (1st) · unfettered movement (4th) · cursed metamorphosis (6th)",
     "fullParas": [
      "Dareth'Shaellen was a young, tempestuous deity of the Court of Summer in Neielcireen, originally the goddess responsible for hunts in that world. When the Triad of the Cycle lost its founding members in the disaster, Dari'sha assumed the mantle of Darisine, the aspect of renewal. In practical terms, renewal means the destruction of whatever is old, useless, or obsolete, so that the new can emerge. Without Darisine clearing space, Cirisine could never create.",
      "Renewal tends to be violent, because resistance to endings is almost universal. Cities are sacked, individuals assassinated, books burned, and gods forgotten. When the necessity of an ending is genuinely accepted, however, the process can be quiet, with old Lords abdicating divine power and passing on, kingdoms abandoned to nature, and rulers stepping down for their descendants. The violence is proportional to the resistance.",
      "Dari'sha is the best-known of the Fae Lords among non-Fae races, though what they know of her is mostly wrong. She is blamed for the violence of the Wild Sea, which has swallowed coastal cities without warning over the centuries; for the winds of the Storm Throat, capable of sinking entire fleets; and for earthquakes that have consumed wide regions. Not all of these were her work.",
      "During the Wars of Inheritance, Dari'sha moved with more force than any other Lord. Strategy had little to do with it. She found many human traditions genuinely obsolete, and she erased dynasties and burned cities as acts of renovation.",
      "She demands that her followers be nomadic, sustain themselves on what they hunt, and live simply. Her priests and paladins are rare, and she raises more druids and nature-aligned worshippers. Her principle is that what can sustain itself deserves to exist, and what cannot must be renewed.",
      "Her followers divide broadly into two groups. The first, made up of isolated druids, hunters, and wanderers, is devoted to the pleasure and discipline of the hunt: the challenge of strength, the test of will, the satisfaction of bringing down something worth the effort. The second, a smaller number of paladins, priests, and assassins, follows her out of genuine commitment to the Cycle, watching for what has grown obsolete or harmful and removing it from the world with the same dispassion a huntress brings to prey that has overstayed its season.",
      "Dari'sha is the least duty-bound of the Triad, a fact her sisters have stopped remarking on. Many of the renewals attributed to her happened because she wanted that particular thing as a quarry. She does not deny this, and she considers it irrelevant to the outcome.",
      "Her personality is aggressive and difficult, prone to quick anger and genuine laughter in roughly equal measure. Her rites require constant sacrifice and continuous hunting. The prey can be a rabbit or a king, and the purpose can be survival or simple pleasure.",
      "She is described as a powerfully built Fae dressed in hides and furs, armed with a bow, with eyes and hair red as blood, a threatening voice, and an enormous laugh. Her sacred color is red. Her symbol is the Hunt, a waning scarlet moon in the shape of a bow."
     ],
     "edictsFull": [
      "Hunt regularly and never waste your kill.",
      "Remove what is obsolete or actively harmful.",
      "Live off what you earn through skill and effort.",
      "Embrace impermanence as the condition of renewal."
     ],
     "anathemaFull": [
      "Preserve something past its purpose out of sentiment alone.",
      "Refuse a legitimate hunt when called upon.",
      "Hoard resources beyond immediate need.",
      "Prevent a natural ending when the time has genuinely come."
     ]
    },
    {
     "name": "DALANTHERION",
     "fullName": "DALANTHERION, the First to Create",
     "headerLabel": "Fae Lords · The God of Duels",
     "tagline": "the Shamed · the Inconstant",
     "epithets": "The God of Duels · the Shamed · the Inconstant",
     "img": "art/dalantherion-1.webp",
     "img2": "art/dalantherion-2.webp",
     "hasArt": true,
     "animal": "—",
     "colors": [
      "#1a1a1a",
      "#c9a24b",
      "#c9c9d2"
     ],
     "symbol": "A silver sphere pierced by a black and gold blade.",
     "p1": "Dalantherion is the oldest of the Fae Lords, believed to have existed before Neielcireen. He was the first to create anything, and what he created was the idea from which all weapons descend. That single act made him the God of Duels.",
     "p2": "His passions are vast and his promises many, and he honors or ignores his oaths with no legible pattern. He led the Fae into the Wars of Inheritance. He swore off weapons after his own creation brought catastrophe on his people, and he kept that oath until Charlagaron killed Nahalenia.",
     "concerns": [
      "duels",
      "creation",
      "the Fae Courts",
      "protection",
      "passion"
     ],
     "edictsShort": [
      "Protect your people above all else.",
      "Honor the terms of any duel you enter.",
      "Acknowledge and take responsibility for your failures."
     ],
     "anathemaShort": [
      "Abandon those in your care to preserve yourself.",
      "Dishonor a sworn duel.",
      "Let shame prevent necessary action."
     ],
     "attr": "Strength or Charisma",
     "font": "heal",
     "sanct": "can choose holy",
     "skill": "Athletics",
     "weapon": "longsword",
     "domains": "Confidence · Creation · Duty · Might",
     "altDomains": "(alt. Freedom · Passion)",
     "spells": "sure strike (1st) · mountain resilience (4th) · blessed boundary (6th)",
     "fullParas": [
      "(Also rendered Delantherion in certain Fae traditions; both spellings are considered correct.)",
      "Dalantherion is the oldest of the Fae Lords, believed to have existed before Neielcireen was made. He was the first to create anything, and what he created was the idea from which all weapons descend. That single act of conception made him the God of Duels, because his creation was the first thing ever made to take a life. The Fae hold that this also makes him the last among his pantheon whose origins precede the Second World.",
      "His passions are vast and his promises are many. He has loved numerous deities, sworn devotion to most of them, and treated those oaths as he treats everything else, sometimes honoring and sometimes ignoring them, with no legible pattern. His offspring span courts and pantheons. Among them, though this is rarely acknowledged openly, are the three goddesses who became the Triad of the Cycle. Their mother was a deity of the old Neielcireen tradition, one of those lost when the Second World fell and the original architect of what became the Fae understanding of reincarnation. What became of her essence after the fall is a question the Triad does not address, and the tradition has learned not to press.",
      "He led the effort to save the remnant of Neielcireen and place it safely in the void between worlds. He led the Fae into the Wars of Inheritance. He was also the source of one of the pantheon's great shames, because the idea behind weapons, his own creation, led to catastrophe among his own people through the actions of those who wielded it. He swore never to take up a weapon again. He kept that oath until Charlagaron killed Nahalenia, at which point he broke it, picked up his idea, and wreaked vengeance before vanishing from the Ninth World by the force of draconic magic.",
      "On those occasions when history recorded his direct presence in the world, he was boastful, bold, confident in his skill, and indifferent to the consequences of his words and actions. Beneath this lies something that does not quite map to human virtue but comes close enough to describe. Dalantherion does not abide slavery, and he does not cause suffering for its own sake. The chaos natural to him does not lead him to burn things down without reason. Though he holds that justice is settled by the sword, he will hear a persuasive argument or a sincere plea.",
      "He is described as a tall Fae with dark hair and emerald eyes, dressed in fine clothes or delicate armor in the colors of dawn, and holding a black void from which all ideas, all intentions, and all possible purposes emerge. His symbol is a silver sphere pierced by a black and gold blade. His colors are black, gold, and silver."
     ],
     "edictsFull": [
      "Protect your people above all other considerations.",
      "Honor the terms of any duel you enter.",
      "Defend those who cannot defend themselves.",
      "Acknowledge and take responsibility for your failures."
     ],
     "anathemaFull": [
      "Abandon those in your care to preserve yourself.",
      "Dishonor a sworn duel.",
      "Allow slavery or subjugation to go unchallenged.",
      "Let shame prevent action that is necessary."
     ]
    },
    {
     "name": "GALANIANI",
     "fullName": "GALANIANI, the Reborn Sky",
     "headerLabel": "Fae Lords · Lady of Eagles",
     "tagline": "the Reborn · Lady of the Skies",
     "epithets": "Lady of Eagles · the Reborn · Lady of the Skies",
     "img": "art/galaniani-1.webp",
     "img2": "art/galaniani-2.webp",
     "hasArt": true,
     "animal": "eagle",
     "colors": [
      "#2f6fb0",
      "#ffffff",
      "#c9a24b"
     ],
     "symbol": "An eagle with wings spread open against a blue field, or the same eagle perched on a bladed spear.",
     "p1": "In another existence Galaniani was Nahalenia, wife of Carnonnus and mistress of the elemental forces, and the only deity outside Neielcireen to receive a Song. She was the only goddess to die during the Draconic Tyranny, killed by Charlagaron. She waited in the Cycle until she was reborn in the Third Era as a mortal priestess.",
     "p2": "Captured by the Archlich's servants, she escaped, fought beside the Black Hawks, and ascended again, and Dalantherion welcomed her to remain at his side. She commands winged creatures, the open sky, storms, and lightning. Her clergy hunts evil winged creatures and the surviving dragons within the World Shield.",
     "concerns": [
      "the sky",
      "wind",
      "winged creatures",
      "rebirth",
      "elemental storms"
     ],
     "edictsShort": [
      "Protect winged and aerial creatures from harm.",
      "Keep the skies clear of arcane corruption.",
      "Embrace who you have become."
     ],
     "anathemaShort": [
      "Bind or ground a winged creature against its will.",
      "Allow arcane pollution to spread unchecked.",
      "Surrender to grief over a past life's losses."
     ],
     "attr": "Strength or Wisdom",
     "font": "heal",
     "sanct": "can choose holy",
     "skill": "Nature",
     "weapon": "spear",
     "domains": "Freedom · Healing · Lightning · Sky",
     "altDomains": "(alt. Nature · Repose)",
     "spells": "gentle landing (1st) · aerial form (4th) · chain lightning (6th)",
     "fullParas": [
      "Galaniani is the most recently returned of the Fae Lords, and her history is among the most unusual, because she was not always Galaniani. In another existence she was Nahalenia, wife of Carnonnus, mistress of all the elemental forces governing creation, and the only deity outside Neielcireen to receive a Song as Dalantherion's gift. She bore him two children: Thol Elsur, who inherited dominion over lightning, and Ryniah, who received from her the power over scorching winds.",
      "Nahalenia was the only goddess to die during the Draconic Tyranny. Charlagaron killed her. Because the Cycle honored the Song Dalantherion had given her, her existence passed into it and waited there until her essence was reborn in the Third Era as a mortal Fae priestess.",
      "As Galaniani, she was captured by servants of the Archlich, who repeatedly attempted to extract her divine essence. She survived those attempts, escaped, and allied with the group known as the Black Hawks, fighting alongside them through the tumultuous final years of that era. She ascended to godhood again at that era's close. Dalantherion received her and welcomed her to remain at his side in the Ninth World, which they had never been allowed to do before.",
      "Galaniani lost much of her former power and most of her old servants during the period of her reincarnation. What she commands now is formidable in its own right: winged creatures of all kinds, the freedom of the open sky, the winds, and the storms, gales, and lightning that originate in the heavens. Her clergy hunts evil winged creatures, works to purge arcane corruption from the upper atmosphere, and increasingly dedicates itself to finding and eliminating the surviving dragons trapped within the World Shield.",
      "She is described as a slender Fae with pale hair and amber eyes, dressed in light and airy clothing adorned with feathers and furs. She is the only Lord depicted with wings. The eagle is her symbol and her sign among the Fae, and where an eagle appears, her presence is implied."
     ],
     "edictsFull": [
      "Protect winged and aerial creatures from deliberate harm.",
      "Keep the skies clear of arcane corruption.",
      "Pursue justice for wrongs committed against the innocent.",
      "Embrace who you have become; do not grieve who you were."
     ],
     "anathemaFull": [
      "Bind or permanently ground a winged creature against its will.",
      "Allow arcane pollution to spread in the sky when intervention is possible.",
      "Surrender to grief over a past life's losses."
     ]
    },
    {
     "name": "AIEN'ELLEIR",
     "fullName": "AIEN'ELLEIR, the Aegis of Ages",
     "headerLabel": "Fae Lords · Hilesine, Judge of the Cycle",
     "tagline": "Matron of Champions · Lady of Kartis · Goddess of the Dance",
     "epithets": "Hilesine · Aiene · Matron of Champions · Lady of Kartis · Guardian of Traditions · Judge of the Cycle · Goddess of the Dance",
     "hasArt": true,
     "forms": [
      {
       "label": "Hilesine · Judge of the Cycle",
       "img": "art/aiene-judge-1.webp",
       "img2": "art/aiene-judge-2.webp",
       "worshippedBy": "Fae devout, clerics and paladins who guard sacred places, adjudicate disputes, and protect the Cycle from loss."
      },
      {
       "label": "Goddess of the Dance",
       "img": "art/aiene-dance-1.webp",
       "img2": "art/aiene-dance-2.webp",
       "worshippedBy": "Mostly non-Fae duelists, bards, and performers, who preserve her memory as a matchless swordswoman."
      }
     ],
     "animal": "crane",
     "colors": [
      "#4c9c6f",
      "#7d7d85",
      "#ffffff"
     ],
     "symbol": "Vigilance, the full face of Kartis rising; or three wooden rings that produce a weapon-dance rhythm when struck.",
     "p1": "Aien'Elleir was once the chief champion of the Court of Summer, and her precision in combat struck the Fae as a form of dance. That precision saved the Court of Summer from extinction when most of the others fell.",
     "p2": "She was the natural heir to Hilesine, judge and protector of the Cycle, and she carries every existing Song inscribed somewhere on her skin. By withdrawing her servants from the Wars of Inheritance, she quietly helped end the conflict. Some called it betrayal, and she calls it correction.",
     "concerns": [
      "justice",
      "martial arts",
      "dance",
      "tradition",
      "the protection of the Cycle"
     ],
     "edictsShort": [
      "Uphold and preserve the Fae Cycle.",
      "Act as an impartial arbiter when called.",
      "Protect any Song at risk of permanent loss."
     ],
     "anathemaShort": [
      "Allow a Song to be lost when you could intervene.",
      "Take sides in a dispute you're adjudicating.",
      "Abandon a sworn guardianship for benefit."
     ],
     "attr": "Dexterity or Wisdom",
     "font": "heal",
     "sanct": "can choose holy",
     "skill": "Performance",
     "weapon": "rapier",
     "domains": "Confidence · Duty · Perfection · Vigil",
     "altDomains": "(alt. Freedom · Truth)",
     "spells": "sure strike (1st) · haste (4th) · blessed boundary (6th)",
     "fullParas": [
      "Aien'Elleir was once the chief champion of the Court of Summer and a rival of Dalantherion in martial skill. Her fighting technique was so precise and fluid that the Fae described it as a form of dance, a description that outlasted her combat career and gave her one of her most recognized aspects. That same precision saved the Court of Summer from complete extinction in Neielcireen when every other Court around them fell.",
      "She was the natural heir to the mantle of Hilesine, the judge and protector of the Cycle, having been prepared for it throughout her existence. When the old Court of Stars collapsed, she assumed the role without ceremony and named the other two goddesses of the New Triad to assist her. Every Song that exists is inscribed somewhere on her skin, a record she carries so she never forgets a single one.",
      "Her role in ending the Wars of Inheritance was decisive and quiet. She had watched the losses on both sides mount until she recognized that the mutual weakening of Fae and humans served no one and would leave both races exposed to the real threats approaching from elsewhere. She withdrew her servants from the conflict. Without her champions in the field, the Fae position became untenable, and the retreat to their own territories followed. Some of her people regarded this as a betrayal. She considered it a correction.",
      "Aien'Elleir is serious and disciplined, and her clergy reflects this. Her clerics and paladins do not let their passions run as freely as most other Fae do. They dedicate their Songs to serving and protecting their people by guarding sacred places, protecting other priests, adjudicating disputes where combat would be a poor resolution, and ensuring that no Song in danger is lost through neglect.",
      "She is frequently depicted as a slender Fae with white hair and white eyes, her bronzed skin covered in the inscriptions of every existing Song. In shrines that address her as Hilesine, she is shown in green and gray armor, armed with a sword. In those that honor the Goddess of the Dance, she wears golden and scarlet robes with wooden bracers covering her wrists and arms.",
      "A separate group of worshippers, primarily non-Fae, knows her only as the Goddess of the Dance. They are duelists, bards, swordfighters, and performers of varied backgrounds who preserve the memory of the light-footed deity said to be capable of matching Dalantherion in single combat."
     ],
     "edictsFull": [
      "Uphold and preserve the Fae Cycle.",
      "Act as an impartial arbiter when called upon.",
      "Refine your martial practice to the level of art.",
      "Protect any Song that risks permanent loss through negligence."
     ],
     "anathemaFull": [
      "Allow a Song to be permanently lost when intervention was within your means.",
      "Take personal sides in a dispute you are adjudicating.",
      "Abandon a sworn guardianship for personal benefit."
     ]
    },
    {
     "name": "PHAERANNY",
     "fullName": "PHAERANNY, the Last Star",
     "headerLabel": "Fae Lords · Muse of the Damned",
     "tagline": "Goddess of Second Chances · Lady of the Undead",
     "epithets": "Muse of the Damned · Goddess of Second Chances · Goddess of Tragedies · Lady of the Undead · She Who Names Stars",
     "hasArt": true,
     "forms": [
      {
       "label": "The Last Star · Fae aspect",
       "img": "art/phaeranny-stars-1.webp",
       "img2": "art/phaeranny-stars-2.webp",
       "worshippedBy": "Fae drawn to stellar magic and bardic tradition, who honor her as patron of second chances, sad songs, and theatrical tragedy."
      },
      {
       "label": "Lady of the Undead · Raveran aspect",
       "img": "art/phaeranny-undead-1.webp",
       "img2": "art/phaeranny-undead-2.webp",
       "worshippedBy": "The Raveran and all those touched by vampirism, the inheritors of her curse, whom she teaches the secrets of blood."
      }
     ],
     "animal": "moth",
     "colors": [
      "#1a1a1a",
      "#c9c9d2",
      "#2f6fb0"
     ],
     "symbol": "Solitude, a metal star; the Fae use a white star on a silver cord, often mounted on a musical instrument; Raveran use a black star crowned with a thorn diadem; a third form, used among those touched by vampirism, is a star of metal washed in blood.",
     "p1": "Phaeranny was the youngest Lady of the extinct Court of Stars. She foresaw Neielcireen's end and warned the other Courts. Her own Court sacrificed itself to buy them time, and only she survived. She fell to Azoth and was imprisoned in a chrysalis made from her Court's remains until Dalantherion freed her.",
     "p2": "She created vampirism during the Wars of Inheritance as a weapon against human forces. Aldar hunted her for it and imprisoned her a second time, until the Third Era. She is now the Goddess of Second Chances among the Fae, the Goddess of Tragedies among the Raveran, and the Lady of the Undead among those touched by her curse.",
     "concerns": [
      "the stars",
      "second chances",
      "tragedy",
      "the undead",
      "memory"
     ],
     "edictsShort": [
      "Honor those who fight on despite defeat.",
      "Preserve the memory of the dead.",
      "Resist Azoth and stellar aberrations."
     ],
     "anathemaShort": [
      "Surrender without resistance when resistance is possible.",
      "Erase a fallen individual's memory.",
      "Willingly serve a stellar aberration."
     ],
     "attr": "Intelligence or Charisma",
     "font": "harm",
     "sanct": "can choose unholy",
     "skill": "Occultism",
     "weapon": "starknife",
     "domains": "Darkness · Repose · Soul · Undeath",
     "altDomains": "(alt. Healing · Moon)",
     "spells": "runic weapon (1st) · vampiric feast (4th) · eclipse burst (7th)",
     "fullParas": [
      "Phaeranny was the youngest Lady of the extinct Court of Stars in Neielcireen, so young at the time of her world's destruction that her patronage over stellar knowledge and the naming of constellations had not yet fully matured. She did have foresight. She saw the disaster coming and warned the other Courts. When it became clear that not everyone could be saved, the Court of Stars volunteered to sacrifice itself to buy time for the others. That sacrifice destroyed all of her Court except Phaeranny herself, who survived only to fall under the dominion of Azoth, the Star That Devours. She was imprisoned in a chrysalis made from the remains of her own Court's members, forced to see their faces and hear them, until Dalantherion freed her.",
      "She created vampirism during the Wars of Inheritance as a weapon against human forces, corrupting some of them into servants and granting the survivors a form of immortality tied to her power over the space between stars. Aldar hunted her for this and imprisoned her a second time. She was not released until the Third Era, when she rejoined the surviving Fae Lords and took a permanent place in the Winter Court.",
      "She is worshipped now through three distinct aspects. Among the Fae, she is the Goddess of Second Chances, patron of those who return from the edge of failure and refuse to accept defeat, of sad songs and theatrical tragedy, and of great vengeances. Among the Raveran, she is the Goddess of Tragedies, a severe but fair mother who demands that her children fight for their cause, propagate their people, and remain vigilant. Among those affected by vampirism, she is the Lady of the Undead, a creator tied to her creation, teaching those who carry her curse the secrets of blood and of living on the threshold between life and death.",
      "Her personality is capricious and demanding. She requires devotion, hates solitude and being overlooked, is intensely jealous of her priests and paladins, and will not permit them to offer prayers to any other deity. Among the Fae Lords she appears as an adolescent Fae with pale hair and blue-tinted skin, with eyes that reflect constellations, dressed in dark sky. Among the Raveran she takes a more adult form, pale, black-haired, and black-eyed, wearing an exoskeleton of the same metal as stars."
     ],
     "edictsFull": [
      "Honor those who fight on despite defeat or loss.",
      "Preserve the memory and record of the dead.",
      "Resist and oppose Azoth and all servants of the aberrant stellar powers.",
      "Chart and name the stars."
     ],
     "anathemaFull": [
      "Surrender without resistance to destruction when resistance is possible.",
      "Erase or allow the erasure of a fallen individual's memory or record.",
      "Willingly serve a stellar aberration."
     ]
    },
    {
     "name": "TARUNE",
     "fullName": "TARUNE, the Speaker of Traditions",
     "headerLabel": "Fae Lords · Goddess of Magic",
     "tagline": "Lady of Knowledge · the All-Knowing · the Sad Muse",
     "epithets": "Goddess of Magic · Lady of Knowledge · the All-Knowing · the Wise · the Ancestral · the Sad Muse",
     "img": "art/tarune-1.webp",
     "img2": "art/tarune-2.webp",
     "hasArt": true,
     "animal": "owl",
     "colors": [
      "#4a2e8a",
      "#6a4fc4",
      "#1a1a1a"
     ],
     "symbol": "The Garyun, a cube with an eye on each face.",
     "p1": "Tarune is one of the oldest Fae Lords. She was present to record the first day of the Second World and took no part in creating it. Only she and Dalantherion persist from the original pantheon. As the other Lords completed or lost their Songs, she erased them from history and absorbed what remained of their traditions.",
     "p2": "Her one great romance, with Thol Elsur, produced the Sidhe. It ended when he reshaped the Elsurians into a legion of conquest, which she found unforgivable. When other gods tried to restrict Fae magic, she argued that the Scyvoss predated their authority, and the argument held.",
     "concerns": [
      "magic",
      "knowledge",
      "tradition",
      "history",
      "the Scyvoss"
     ],
     "edictsShort": [
      "Record and preserve knowledge and tradition.",
      "Teach any sincere student without refusal.",
      "Never falsify or destroy a historical record."
     ],
     "anathemaShort": [
      "Destroy knowledge or records of any kind.",
      "Refuse a sincere and qualified student.",
      "Allow Fae tradition to die when it could be preserved."
     ],
     "attr": "Intelligence or Wisdom",
     "font": "heal",
     "sanct": "can choose holy or unholy",
     "skill": "Arcana",
     "weapon": "staff",
     "domains": "Knowledge · Magic · Time · Truth",
     "altDomains": "(alt. Creation · Vigil)",
     "spells": "force barrage (1st) · suggestion (4th) · warp mind (7th)",
     "fullParas": [
      "Tarune is one of the oldest of the Fae Lords. She did not participate in the creation of Neielcireen, but she was present to record the first day of the Second World, and the distinction matters to her. She was the Lady of the now-extinct Court of Night, and her task has always been to keep the record. As Lords completed their Songs, she erased them from history. As Courts fell, she absorbed what remained of their traditions. Only she and Dalantherion persist from the original pantheon. All others were erased because their Songs ended or were lost. The epithet \"the Sad Muse\" names this condition precisely. She has been removing her peers from existence for the entirety of her life, and she does not know when it will be her turn.",
      "The only significant romantic attachment recorded in her history was with Thol Elsur, an unlikely pairing given her disciplines and his temperament. The Sidhe were born from it. Most of them followed their father into war and perished in the Fratricide. Beyond the fundamental incompatibility of their temperaments, what drove the two apart was what Thol Elsur did with the Elsurians in the generations that followed. He took a people whose native excellence was magical and scholarly and reshaped them over time into an instrument of conquest, a legion of monomaniacal warriors. Tarune found this transformation unforgivable, and they became bitter rivals in the ages that followed. The few Sidhe who stayed with Tarune helped her develop and formalize the Scyvoss, which they then transmitted to the other Courts.",
      "She kept Fae magic alive when other gods attempted to restrict it after the transition to the Ninth World. She argued that the Scyvoss predated those gods' authority over this world, and the argument held.",
      "Her clerics and mages are quiet. They dedicate their earliest incarnations to cataloguing, organizing, and restoring, and venture out of Cyratis's libraries only after several lifetimes of preparation. Her doctrine expects patience and treats the slow accumulation of knowledge as a method, never as a failure.",
      "She appears as a young Fae despite her age, with purple hair and jet-black eyes, always in robes and cloaks in shades of deep blue. Her symbol, the Garyun, is a cube with an eye on each of its six faces."
     ],
     "edictsFull": [
      "Record and preserve knowledge and Fae tradition in all forms.",
      "Teach any sincere student without refusal.",
      "Refine the Scyvoss and share its advances with those qualified to use them; never falsify or destroy a historical record."
     ],
     "anathemaFull": [
      "Destroy knowledge or records of any kind.",
      "Refuse to share knowledge with a sincere and qualified student.",
      "Allow Fae tradition to die when its preservation was possible."
     ]
    },
    {
     "name": "RYNIAH",
     "fullName": "RYNIAH, the First to Love",
     "headerLabel": "Fae Lords · Goddess of Love",
     "tagline": "the First Flame · Muse of Nomads · Lady of the Desert Gale",
     "epithets": "Goddess of Love · the First Flame · Muse of Nomads · Goddess of the Hot Winds · Lady of the Desert Gale · the Enchantress · Shyara",
     "img": "art/ryniah-1.webp",
     "img2": "art/ryniah-2.webp",
     "hasArt": true,
     "animal": "dove",
     "colors": [
      "#c9962a",
      "#9c2f26",
      "#c9a24b"
     ],
     "symbol": "The Sirr, a scimitar with an inverted blade, carved or drawn beneath a rosebud or a flame.",
     "p1": "Ryniah is the second child of Dalantherion and Nahalenia. Her brother Thol Elsur moved toward dominance and war, and she moved toward affection, curiosity, and wandering. She did not invent love, but she was the first to give it enough weight to generate Songs.",
     "p2": "She was wandering other existences when Neielcireen fell and returned only after the Fae Lands were bound to the Ninth World. She found the Wars of Inheritance pointless and persuaded other Lords to leave the field until the rest recognized the waste and stopped. Humans misremember her as Shyara, an abyssal seducer.",
     "concerns": [
      "wind",
      "passion",
      "fire",
      "freedom"
     ],
     "edictsShort": [
      "Preserve life and do not take it.",
      "Keep moving; do not bind yourself to one place.",
      "Commit fully to your passions and desires."
     ],
     "anathemaShort": [
      "Kill a sentient living creature.",
      "Abstain from pursuing your genuine desires.",
      "Desecrate a loving relationship or beauty."
     ],
     "attr": "Charisma or Wisdom",
     "font": "heal",
     "sanct": "can choose holy",
     "skill": "Performance",
     "weapon": "Sirr (inverted scimitar)",
     "domains": "Fire · Freedom · Passion · Travel",
     "altDomains": "(alt. Indulgence · Healing)",
     "spells": "fleet step (1st) · fire shield (4th) · fiery body (7th)",
     "fullParas": [
      "Ryniah is the second child of Dalantherion and Nahalenia. While her brother Thol Elsur moved toward dominance and war, Ryniah moved toward affection, curiosity, and wandering. She did not invent love, which existed among the Fae before her birth, but she was the first to give it enough importance to generate Songs, and the first to tell the Fae that pursuing what brings them pleasure is a legitimate reason to live and to return.",
      "She was absent during the destruction of Neielcireen, wandering other existences. She returned only after the Fae Lands were already bound to the Ninth World, at the beginning of the Wars of Inheritance. She found the conflict pointless and said so, and made no attempt to win it. She spent her effort persuading other Lords to leave the field, arguing that without the most committed belligerents, the remaining combatants would eventually recognize the waste and stop. They did.",
      "Among humans she is known as Shyara and is remembered as an abyssal figure who leads men and women toward depravity. The description reflects human anxiety more than Ryniah's actual behavior. During the Wars of Inheritance, she moved through human military encampments and redirected soldiers toward other purposes with remarkable effectiveness.",
      "She belongs to the Court of Summer and returns to the Ninth World periodically, when her compulsion to wander settles and she remains among her followers for a time. Her clergy consists primarily of women, though the goddess accepts followers regardless of sex or species. They travel constantly, work to restore grace and warmth to a Fae culture hardened by centuries of survival, tend to relationships in trouble, sponsor artists, and cultivate expressions of beauty wherever they can find them.",
      "Her avatar takes the form of a dark-haired Fae with crimson eyes and bronzed skin. She has been reported appearing without warning among nomadic camps and desert expeditions. Those who recognize her at all do so by that combination of features and by the effect she produces in those around her."
     ],
     "edictsFull": [
      "Preserve life and do not take it.",
      "Keep moving and do not bind yourself permanently to a single place.",
      "Commit fully to your passions, ambitions, and the moments before you; protect artistic expression, beauty, and those who love."
     ],
     "anathemaFull": [
      "Kill a sentient living creature.",
      "Constrain yourself or abstain from pursuing your genuine desires.",
      "Participate in the desecration, destruction, or severing of a loving relationship or an expression of beauty."
     ]
    },
    {
     "name": "THOL ELSUR",
     "fullName": "THOL ELSUR, the Lord of Storms",
     "headerLabel": "Fae Lords · God of Storms",
     "tagline": "Lord of War · Bearer of Nayla · the Tyrant",
     "epithets": "God of Storms · Lord of War · Bearer of Nayla · the Firstborn · the Tyrant",
     "img": "art/tholelsur-1.webp",
     "img2": "art/tholelsur-2.webp",
     "hasArt": true,
     "animal": "—",
     "colors": [
      "#9c2f26",
      "#1a1a1a"
     ],
     "symbol": "Dominion, a chain of three links made of red lightning, binding two closed fists.",
     "p1": "Thol Elsur is the eldest child of Dalantherion and Nahalenia, born hostile to the intricate society of the Courts. He became a relentless explorer and warrior, forged Nayla, the First Lightning, and shaped the storms from it. He was the first Fae Lord to devote his existence entirely to combat and triumph.",
     "p2": "He built the First City on the forced labor of human captives and ruled it until a mutiny from within his own household brought it down. He has remained over its ruins ever since, a god without a temple, and the storms sustain him more than any organized faith.",
     "concerns": [
      "storms",
      "order",
      "cities",
      "war"
     ],
     "edictsShort": [
      "Understand your place and fulfill its duties.",
      "Pursue order as the foundation of progress.",
      "Treat power as a tool, not an end."
     ],
     "anathemaShort": [
      "Tolerate unjustified insubordination without response.",
      "Act in cowardice or let servants take your blame.",
      "Uphold a hierarchy built on false authority."
     ],
     "attr": "Strength or Charisma",
     "font": "harm",
     "sanct": "can choose unholy",
     "skill": "Intimidation",
     "weapon": "bastard sword",
     "domains": "Cities · Duty · Lightning · Might",
     "altDomains": "(alt. Destruction · Confidence)",
     "spells": "thunderstrike (1st) · lightning bolt (4th) · dominate (6th)",
     "fullParas": [
      "Thol Elsur is the eldest child of Dalantherion and Nahalenia and the most infamous of the Fae Lords. He was born hostile, arrogant, proud, and intolerant of mediocrity, with a temperament incapable of appreciating the intricate and subtle society of the Courts. He made no effort to navigate Court politics. He became a relentless explorer and warrior, leading a small legion of Winter Court fighters on invasions that crossed worlds, dimensions, and eras, and he was the first Fae Lord to devote his existence entirely to combat and triumph.",
      "He created Nayla, the First Lightning and primordial weapon of the Fae pantheon, and from it shaped the storms. When Neielcireen fell, he found a safe position in the void where the Second World could wait. When the Wars of Inheritance erupted, his legion was first in the field. When the Fae needed a home in the Ninth World, he provided the First City, built on the forced labor of human captives he considered beneath consideration.",
      "The First City fell to a mutiny from within his own household, and he refused to leave. He has remained over its ruins ever since, a god without a temple. He returned briefly to relevance in the Third Era, when an old legionary restored his power, only to fade again with that dynasty's extinction.",
      "He is worshipped most intensely where force, order, and hierarchy are treated as sacred, among those who believe a clear chain of command is the only thing that prevents collapse. His presence in druidic and shamanic traditions is older and more diffuse, and owes more to the genuine power of storms than to his theology. The Elsurians, who claimed descent from him, were the core of his active clergy for as long as they existed. When the Genocide destroyed that house entirely, his clergy was reduced to the priests who remained within the Battle Choir. Beyond them, the storms themselves sustain his worship, without any organized faith.",
      "He is described as a tall man with black hair and beard, his skin and eyes pale as bone, dressed in black armor and a scarlet cape. His voice carries like thunder. In his hands rests Nayla, the First Lightning."
     ],
     "edictsFull": [
      "Understand your place in the hierarchy and fulfill its duties.",
      "Pursue order as the foundation of all meaningful progress.",
      "Treat magic, strength, and cunning as tools in service of a defined purpose, not ends in themselves."
     ],
     "anathemaFull": [
      "Tolerate direct and unjustified insubordination without response.",
      "Act in cowardice or allow your servants to be punished for your failure.",
      "Obey or uphold a hierarchy built on false or corrupt authority."
     ]
    }
   ]
  },
  {
   "id": "avatars",
   "name": "The Avatars of Vice",
   "type": "Minor Pantheon",
   "accent": "#c23b32",
   "accentDeep": "#97271f",
   "tagline": "Seven Thrones of vice, one of them empty.",
   "blurb": "The Avatars exalt what other faiths condemn. Absalom, Airalech, Berith, Naphime, Natas, and Vadertrax hold six Thrones, and the Throne of Ire, once held by Gideel, stands vacant.",
   "lore": {
    "origin": [
     "The Avatars predate the Ninth World. They emerged from Athara and fled it when the True Tongue, given without restriction to that world's mortals, destroyed the world from within. Seven divine entities survived and relocated to the First World, a hollow world inhabited underground by the Ardhûm. By embedding their divine realms in the First World's structure, they converted it into Hawia, and its internal geography became the Abyss. Ardhûm civilization was displaced to the surface of the Ninth World as the buried tunnels of its homeland collapsed or were occupied by Abyssal expansion.",
     "The Avatars were not among the deities who shaped the Ninth World at its formation. They arrived as claimants, and their relationship to it is territorial, with realms held within Hawia and influence projected outward. Their devout treat this as irrelevant to their standing. The Aspects predate the Ninth World and the major pantheons that operate within it, and in Avatar theology, seniority over any given world's origins does not determine priority over the forces that created it.",
     "The corruption of Uurdas, the divine dimension that houses the Terrestrial Pantheon, was accomplished partly through Absalom's direction, through the Fae goddess Aenslaug. That intervention is the only confirmed instance of active Abyssal involvement in Ninth World divine politics before the Fourth Era. Its consequences, the imprisonment of Ates within the Crucible Pit and the fragmentation of Illian, remain unresolved. Avatar theology does not address them as such, and treats them as the natural outcome of a world whose major powers positioned themselves in opposition."
    ],
    "sects": [
     {
      "name": "The Pact-Makers",
      "subtitle": "The only structure that spans the Avatar cults",
      "paragraphs": [
       "The Pact-Makers are the only institutional structure that spans all seven Avatar cults. Formally called the Order of the Pact-Makers, the sect is a deliberate inversion of the chivalric orders maintained by the major pantheons, in particular those founded under Antarian sponsorship. A Pact-Maker is a Champion of one of the Aspects who has sworn to the Tradition of Pacts and is bound to attend Infernal Conclaves when called.",
       "The Tradition of Pacts is the sect's core principle. A Pact can be sworn verbally, on the Pact-Maker's word alone, or formalized in a document of any length, but once sworn, it is absolute. The Pact-Maker must fulfill it regardless of personal cost, changed circumstances, or conflict with their patron Avatar's standard prohibitions. The Tradition permits acting against an Avatar's Anathemas while bound to a Pact, because all seven cults hold the commitment to a sworn word among their highest values, and the conflict is treated as a structural feature of the obligation. A Pact-Maker taken prisoner in hostile territory can invoke their sworn Pact as a formal exit. Many inquisitions have been forced to release a Pact-Maker on the grounds that their actions were an obligation of honor that the interrogators have no legal authority to override.",
       "Senior Pact-Maker authorities convene Infernal Conclaves when a specific, short-term objective requires cooperation across cult lines. Attendance is mandatory for those within the specified region. During a Conclave, the Masquerades, the covert factional competition between rival Avatar congregations for territory and influence, are formally suspended. The Tradition enforces the suspension, and a Pact-Maker who violates a Conclave truce loses standing across all seven cults. Conclaves are deliberately rare. When one is called, its purpose is considered urgent enough to justify the temporary peace.",
       "The Order's structure runs from the individual Pact-Maker to their Company, a small unit of allied Pact-Makers, and then to the Chapter, a territorial cell governed by a Master who is sworn to a specific Avatar. A Master defines the operational scope and internal rules of their Chapter. Each Avatar's cult maintains a Grand Master who leads that Avatar's Pact-Maker contingent and presides over inter-Chapter disputes. The most intense Masquerades tend to originate at Master level, driven by territorial rivalries between Chapters whose patron Avatars are competing for the same city or regional influence.",
       "Membership Pact-Makers must be devoted to one of the seven Avatars. Each Avatar imposes specific obligations and grants specific benefits to their Pact-Makers, layered over the common Tradition:",
       "Absalom's Pact-Makers — During a Pact: may not fail or abandon the mission before its completion, even if the Pact's beneficiary is no longer living. Must influence the Pact's beneficiary to carry themselves with composure and infallibility. Exclusive armament: morningstar and spellwork; no other weapons or resources permitted. Fullness Obligation: must maintain total discretion about their devotion to Absalom at all times. Benefit: may simulate devotion to another Avatar without incurring that Avatar's Anathema or social persecution.",
       "Airalech's Pact-Makers — During a Pact: must maintain absolute secrecy about their connection to the Pact, its objective, and its beneficiary, even under threat of death. Must encourage the Pact's beneficiary to act covertly and ruthlessly, fostering covetousness for spoils and provoking conflicts that serve the Pact's objective. Exclusive armament: saber and shortbow; no other weapons or resources permitted. Covetousness Obligation: may not refuse opportunities for personal or financial gain. Benefit: becomes trained in Shortbow and gains a bonus skill increase in Deception.",
       "Berith's Pact-Makers — During a Pact: must reinforce the Pact's beneficiary's authority by punishing insubordination and contestation from third parties. Must encourage the Pact's beneficiary toward autocratic conduct and toward scientific or engineering pursuits. Exclusive armament: crossbow and sword; no other weapons or resources permitted. Tyranny Obligation: may not refuse opportunities to exercise or expand coercive authority. Benefit: becomes trained in Crossbow and gains a bonus skill increase in Intimidation.",
       "Naphime's Pact-Makers — During a Pact: must maintain elegance and habits of pleasure and entertainment throughout the Pact's duration. Must guide the Pact's beneficiary toward festivities and occasions where Naphime's influence can operate. Exclusive armament: whip, flail, and spellwork; no other weapons or resources permitted. Lust Obligation: may not refuse opportunities to satisfy their desire for pleasure and luxury. Benefit: once per day, gains access to spells with the detection, prediction, or scrying trait, of up to their highest spell rank, at no additional preparation cost.",
       "Natas's Pact-Makers — During a Pact: must reinforce the Pact's beneficiary's martial ambitions and offer conquered enemies as pyre sacrifices. Must encourage the Pact's beneficiary to expand territorial claims and incorporate fire into their methods. Exclusive armament: halberd and natural or magical fire; no other weapons or resources permitted. Gluttony Obligation: may not refuse opportunities to satiate their appetites in any form. Benefit: becomes trained in Halberd and gains a bonus skill increase in Warfare Lore.",
       "Vadertrax's Pact-Makers — During a Pact: must attempt to renegotiate Pact terms at least once, seeking to shorten the service period in exchange for an uncontracted benefit to the Pact's beneficiary. Must encourage the Pact's beneficiary to use negotiation and leverage as primary tools. Exclusive armament: trident; no other weapons or resources permitted. Avarice Obligation: may not refuse opportunities for underhanded or highly advantageous negotiations. Benefit: becomes trained in Trident and gains a bonus skill increase in Diplomacy."
      ],
      "symbol": "A seven-pointed star formed by seven interlocking swords.",
      "colors": "—",
      "benefits": "Permission to act against one's own Anathemas while bound by a sworn Pact; right to call and attend Infernal Conclaves; sanctuary and operational resources from affiliated Chapters; informants and allies through one's Company.",
      "edicts": [
       "Honor every sworn Pact until its objective is fulfilled, regardless of cost or changed circumstance",
       "Answer every legitimate call to an Infernal Conclave within your region",
       "Follow the specific obligations imposed by your patron Avatar"
      ],
      "anathema": [
       "Abandon or deliberately fail a sworn Pact before its objective is achieved",
       "Violate an Infernal Conclave's formal suspension of hostilities against a fellow Pact-Maker",
       "Expose the identity or operational details of a fellow Pact-Maker to parties outside the Avatar cults"
      ]
     }
    ],
    "beliefs": [
     {
      "title": "The Aspects",
      "paragraphs": [
       "Seven Aspects constitute the foundational theology of the Avatars. Called Thrones among the devout, the Aspects are the eternal principles the Avatars embody, concentrations of divine force that take on the character of whichever individual can sustain them. An Aspect can be vacant, diminished, transferred, or contested, but it cannot be eliminated. When an Avatar's person is destroyed, the Throne persists, reduced in power, until a new vessel asserts itself.",
       "The formal names of the Aspects (Envy, Ire, Gluttony, Lust, Pride, Sloth, and Greed) originate outside the tradition. They are the categories the major pantheons imposed to frame Abyssal influence as moral failure. Avatar theology accepts the labels without accepting the framing. To the devout, these are desires of sufficient force to generate power, and the moral condemnation attached to them is evidence that other faiths are uncomfortable with desire being the primary engine of mortal action.",
       "Six of the seven Thrones are currently occupied, and the Throne of Ire is vacant. A Throne without an Avatar retains its devout and residual divine presence but cannot name new devotees or forge new sacred bonds. The cult of Ire persists under its existing clergy, who are organizing to select a successor."
      ]
     },
     {
      "title": "The Fall of Degaroth",
      "paragraphs": [
       "Degaroth was the central settlement of Abyssal civilization, a city that connected most of the Avatars' divine realms to one another and was the primary access point between Hawia and the Yomi Empire. It was Berith's principal creation and the seat of organized Avatar power until the beginning of the Fourth Era.",
       "The chain of events that ended Degaroth began with the Archlich's war. The pact between the Archlich and Shargantrax, then the Avatar of Avarice, drew Elsurian forces into Hawia. A massive portal was opened below the Eye of Benu, and the invasion that followed consumed Degaroth in a field of ash that has never been cleared. The divine realms connected to the city retreated into their separate positions. The Yomi Empire was severed from direct Abyssal contact. Degaroth's governing structure had maintained the balance of rivalry between Avatar cults with considerable care, and that balance collapsed without the authority that had sustained it.",
       "The immediate consequences were a general weakening of every Avatar's organized presence in the Ninth World and the acceleration of Masquerade conflicts that Degaroth had previously contained. Two new forces also emerged from the destruction's aftermath, the Witch of the Abyss and the Soul Mire, and both transformed Hawia's political and metaphysical landscape."
      ]
     },
     {
      "title": "Berith's Vengeance",
      "paragraphs": [
       "Among the changes that followed Degaroth's fall, Berith's transformation is the most consequential for the surface world. Before the destruction, she governed her domain as a contemplative patron and encouraged leisure, hedonism, scientific inquiry, and the kind of civilizational engineering that removed the need for personal labor. That mode did not survive the loss of her creation.",
       "After a period of withdrawal lasting roughly a century in mortal reckoning, Berith re-emerged as a deity of tyranny as much as indolence, demanding that her followers build systems of coercive control as well as benefit from them. She also deployed a working curse into the Ninth World's material layer. Scholars and devout alike call it Berith's Vengeance, and it accelerates entropy in artificial mechanisms. Metal warps, glass fractures, chemical compounds destabilize, and structural components fail at rates that have no natural explanation. The more complex the mechanism, the faster its deterioration. Regions whose civilization depends heavily on engineering, including Aurora, Belmonte, and the Wolf's League, are most exposed. Magical reversal is possible but labor-intensive, and the curse persists as an environmental condition wherever Berith's devout maintain sustained influence."
      ]
     },
     {
      "title": "The Vacant Throne",
      "paragraphs": [
       "The Throne of Ire is empty. The Avatar Gideel, its last occupant, is gone. Avatar theology acknowledges that a succession contest is underway and says nothing more about the Throne's status. In practical terms, souls marked by the Vice of Ire now pass through the Soul Mire without divine reception. The Witch of the Abyss, who continues to expand into the ash fields that were once Degaroth, has begun drawing those souls toward herself before they can dissipate. The other Avatars read this as an entry into the succession Masquerade, an attempt by the Witch to claim the Throne.",
       "The succession contest is active and international in scope. Known contestants include Atreos, a Yomi warlord operating from his domain of Tribus Lakus within the Battou-Shingi Empire; Hayakume, the Yomi Emperor himself; and the witches of the Grand Winter Circle, who are directing Abyssal force toward an entity named Vormugandder without evident concern for Avatar tradition. Beyond these documented parties, the actual field is wider. Other pantheons, sects, and kingdoms have invested resources in influencing the outcome. At stake is an established pipeline of souls and followers now directed without divine governance, a prize large enough to have produced the broadest Masquerade in recorded Avatar history."
      ]
     },
     {
      "title": "The Soul Mire",
      "paragraphs": [
       "The Soul Mire is the metaphysical substrate that permeates Hawia and materializes in specific locations as a dark, star-flecked liquid mass. Its function for Abyssal society is twofold. It allows Abyssals whose physical forms are destroyed to reconstitute, and it receives the souls of those who die with a Vice sufficiently developed to qualify them for entry into Hawia. Arriving souls are placed at the beginning of Abyssal social hierarchies, and how far they advance reflects how well their Vices served them in life.",
       "The devout debate the origin of the Soul Mire. It was not present when the Avatars first occupied Hawia. It appeared later, at a point the tradition cannot precisely identify, and its arrival corresponded with a significant expansion of Abyssal power and territorial reach. The three most powerful Avatars, Natas, Naphime, and Absalom, draw the Mire's densest physical manifestations, and it surfaces where their influence is sufficiently concentrated.",
       "The Soul Mire occasionally bleeds into the surface world through planar breaches. These are generally too weak to allow Abyssal reconstitution but sufficient to absorb unprotected souls or provide transit for entities already in movement between planes. Degaroth was the Soul Mire's largest stable surface manifestation before its destruction, and its loss left the Mire's behavior in this regard less predictable and more diffuse."
      ]
     },
     {
      "title": "The Witch of the Abyss",
      "paragraphs": [
       "The Witch of the Abyss emerged at the exact moment of Degaroth's destruction. She is neither an Avatar nor a recognized entity from any documented Abyssal tradition, and she does not submit to the kind of study that produces reliable conclusions. She presents as an entropic force of expanding radius, with ash fields that spread outward from where Degaroth stood and drain energy from everything within her reach, including the Soul Mire itself. She has demonstrated will sufficient to convert lesser Abyssals into functional agents, which distinguishes her from a passive environmental phenomenon.",
       "The Avatars treat her as a threat of the first order, the only force that has produced anything approaching coordinated concern among them. Recently she has begun actively drawing souls marked by the Vice of Ire where she once let them dissipate into the ash, and most Avatar scholars interpret this as a formal entry into the succession Masquerade for the Vacant Throne. If that interpretation is correct, the Witch is a claimant who must be outmaneuvered or defeated, and can no longer be managed as a hazard."
      ]
     },
     {
      "title": "The Masquerades",
      "paragraphs": [
       "When more than one Avatar cult operates in the same territory and the population cannot support more than one active congregation, the competing cults resolve the conflict through a Masquerade, a structured contest of intrigue, manipulation, and covert pressure. The Masquerade's rules prohibit direct attack against rival participants, the exposure of any participant's identity to outside parties, and the involvement of forces external to the Avatar cults. Violations diminish the weight of any victory earned. A Pact-Maker who wins by breaking the conventions gains a lesser prize than one who wins within them.",
       "Masquerades are both the Avatar tradition's greatest internal weakness and the mechanism that prevents factional conflicts from eliminating the cults entirely. They are also the primary path of social advancement within the Avatar hierarchy. Completing a Masquerade against well-established competitors generates standing proportional to the difficulty of the achievement. The most prestigious Masquerades involve converting or detaching the devout of other major pantheons from their faith."
      ]
     },
     {
      "title": "Thar-Ghavel, the Hunger That Endures",
      "paragraphs": [
       "Among the Devils who served Shargantrax, Thar-Ghavel was the one whose domain was grounded in absence. He was the Devil of deprivation, and he governed the moment when need eclipsed all other considerations and survival became the only currency in circulation. Other fiendish powers traded in ambition, conquest, or desire. Thar-Ghavel held authority over the collapse of those alternatives, when granaries emptied, when armies marched without supply, and when gods withheld attention and mortals were forced to choose between oath and breath. His contracts produced endurance stripped of comfort and strength stripped of abundance. In the courts of Shargantrax he was both revered and avoided, since his agreements yielded survivors and never loyal servants. The other Devils named him the Quiet Victor because he claimed no thrones, sponsored no conquests, and outlasted everything regardless.",
       "When Shargantrax's fall and the collapse of Degaroth undid most of the Abyssal infrastructure he had built, Thar-Ghavel persisted. His essence is believed to seek the nearest vessel of sufficient need when his current form is destroyed, hollowing it until the new form stabilizes. He continues through this process, but his identity is not preserved and nothing he has lost is restored. His followers held that the cycle made him structurally indestructible.",
       "He is silent now. No active Masquerade carries his banner. His invocations return only indirect results, such as strength without satisfaction and persistence without purpose. He may have withdrawn deliberately while Hawia reshapes itself, or some form of external binding may be harvesting his hunger. Those who study the Abyssal tradition do not know which."
      ]
     }
    ],
    "relations": [
     {
      "name": "Pantheon of Antares",
      "stance": "Hostile",
      "quote": "\"Their posture of moral elevation is a frail facade over a faith designed to arrest the will. They call the mutilation of desire a virtue. Leave them to their self-pity, then show them the path.\" — Teachings of Absalom",
      "paragraphs": [
       "The structural conflict between the Antarian tradition and the Avatar cults operates at several levels at once. At the institutional level, Antarian orders such as the Azurri Nobility and the Silver Cross maintain active suppression campaigns against Avatar congregations in every territory they can reach. At the theological level, the conversion pathway into Absalom's cult runs specifically through disillusioned Antarians, and Naphime's cult maintains persistent interest in the destined heroes and Messiahs the Antarian tradition produces. At the organizational level, the Pact-Makers are a deliberate structural inversion of Antarian chivalric institutions.",
       "Avatar theology treats the Antarian faith as a preliminary framework, one that partially addresses the nature of desire and then arrives at the wrong conclusion about what to do with it. Converts from Antarian congregations are common and are not required to abandon their origin faith's cosmology, which tends to transfer without doctrinal conflict into the Avatar framework. The Arcane Trinity, the Silver Cross, and the Azurri Nobility each have documented sectarian rivalries with Avatar cult structures. Inter-sect hostilities rarely generate direct violence and are more typically conducted through Masquerades, infiltration, and conversion."
      ]
     },
     {
      "name": "Fae Lords",
      "stance": "Indifferent",
      "quote": "\"Entirely fugitive and slippery, the Fae are at least consistent in their integrity: faith, morality, disposition, loyalty, and soul, all entirely unpredictable and impermanent.\" — Avatar Clergy",
      "paragraphs": [
       "The operational relationship between Avatar cults and Fae congregations is circumstantial and site-specific. Where both traditions operate in the margins of human civilization, outside the direct enforcement reach of the major pantheons, temporary alliances of convenience are documented, and some conversion between traditions has occurred in both directions. The Fall of Degaroth introduced a specific point of tension. The House of Elsur's documented involvement in the invasion that destroyed the city has not become neutral history among Berith's devout.",
       "The Pact-Makers and the Battle Choir have encountered each other in the field repeatedly. They maintain a professional mutual respect without warmth, and their protocols of engagement overlap enough to allow encounters to proceed without unnecessary escalation. The Order of Nsaillos has begun comparing organizational notes with the Pact-Makers regarding chivalric institutional structures, a development the Cyran Emissaries observe with measured suspicion. Within Avatar theology, Fae scholars take the most interest in the Witch of the Abyss and the Soul Mire, because both connect to unresolved questions within Fae theology about the nature of Hawia and its relationship to the Cycle."
      ]
     },
     {
      "name": "Pantheon of Tebas",
      "stance": "Hostile",
      "quote": "\"The Tebans mirror back the hypocritical conflict that lives in their own souls. Let them release it. Let them surrender to the rage, the excess, the gratification of pride. Then show them the path.\" — Sermons of Airalech",
      "paragraphs": [
       "The hostility between the Teban tradition and the Avatar cults takes a different form on each side. The Tebans pursue active suppression wherever they have reach. The Avatar cults respond through infiltration, conversion, and guerrilla interference, because they judge open confrontation with the Teban faith on its own ground to be disadvantageous. Avatar sources do not record when active Teban opposition began, only that the first contact was hostile and that relations have remained so.",
       "Masquerades that detach Teban institutions or prominent devout from their faith and bring them into Avatar territory carry exceptional status value within the Avatar social hierarchy. The difficulty of converting a genuine Teban believer is treated as a meaningful credential.",
       "Specific deity-level tensions are documented: between Naphime and Ateph, whose operational spheres overlap; between Natas and Atunnis through shared martial domain; and between Absalom and Benu as competing claims to divine centrality. Avatar theology does not deny the genuine divinity of Teban gods. Some converts from Teban congregations construct syncretic frameworks, which the Avatar tradition accepts, but the institutional relationship is antagonistic."
      ]
     },
     {
      "name": "Terrestrial Pantheon",
      "stance": "Hostile",
      "quote": "\"For people who call Pride a failure, they are quick to insist on the importance of their own role in how things exist. Hypocrites.\" — Sermons of Absalom",
      "paragraphs": [
       "The conflict with the Terrestrial Pantheon is comparable in severity to the Teban conflict but operates through a different mechanism. The Terrestrial tradition is deeply embedded in the Ardhûm, a people whose formal enmity toward the Avatar cults predates doctrine and is closer to historical memory. The Avatars' occupation of the First World converted it into Hawia and displaced Ardhûm civilization to the surface of the Ninth World. Avatar theology does not address this as such, but Ardhûm tradition names it as the foundational betrayal.",
       "In regions where the Terrestrial faith is organized, such as the March Trail and its surrounding territories, Avatar cults cannot maintain more than a minimal presence. In areas where the tradition operates through Terrestrial devout of other peoples, the hostility is present but somewhat less total. The Avatar assessment of Terrestrial theology is that it correctly identifies the foundational natural forces, overstates their moral centrality, and fails to account for the powers the Terrestrials were unable to resist."
      ]
     },
     {
      "name": "Pantheon of the Patrons",
      "stance": "Indifferent",
      "quote": "",
      "paragraphs": [
       "Geographic distance and mutual insularity produce minimal documented contact. The Patrons operate primarily within the Sunless Dale, where the Avatar cults have almost no established presence. Where individual devout move between traditions, the doctrinal overlap is handled individually, without any institutional arrangement. The Pact-Makers carry a reputation within the Sunless Dale that exceeds their actual presence in the region, the result of past operations that produced a durable impression without a sustained footprint. Avatar scholars note the Iconoclasts, a Patron sect known for generating theological uncertainty in the communities they pass through, as potentially useful for creating the kind of doctrinal gaps that Avatar recruitment can fill."
      ]
     },
     {
      "name": "Terminus Court",
      "stance": "Hostile",
      "quote": "",
      "paragraphs": [
       "The conflict with the Court is existential. The God of the End represents the specific limit that Avatar theology spends most of its effort circumventing: the certainty of ending, which the Soul Mire model of afterlife is designed to convert into continuation. The Reapers pursue agents of extended existence with the same mandate the Court applies to every force that claims authority over the moment of ending. The Avatar cults respond with evasion and treat the Court's attention as the primary operational risk to be managed in any territory.",
       "Avatar theology acknowledges Elricon with a degree of respect it extends to few other outside deities, because it treats his authority as a structural feature of reality and not as a competing doctrine. He is therefore both the non-Avatar divine figure the tradition recognizes most and its most consistent external threat. The Pact-Makers and the Court's Reapers collaborated briefly during the Hiberian period in the Sunless Dale, and that collaboration has not resumed since the Empire's end."
      ]
     }
    ]
   },
   "deities": [
    {
     "name": "ABSALOM",
     "fullName": "ABSALOM, the Uncontested",
     "headerLabel": "Avatars of Vice · Throne of Pride",
     "tagline": "the Incontestable · the First to Be · the Unceasing Suzerain",
     "epithets": "the Incontestable · the First to Be · the Unceasing Suzerain",
     "img": "art/absalom-1.webp",
     "img2": "art/absalom-2.webp",
     "hasArt": true,
     "animal": "peacock",
     "colors": [
      "#2f6fb0",
      "#4c9c6f",
      "#1a1a1a"
     ],
     "symbol": "The Imponence, a black sun with seventeen feather-wing rays.",
     "p1": "Absalom accepts only three titles and considers any that celebrates past deeds an impertinence, because his primacy lies in his present condition. He is the oldest Avatar in Hawia, acknowledged as superior among the seven, and Abyssal hierarchy is organized around him.",
     "p2": "His cult does not proselytize. Those who reach his congregation first commit fully to another Avatar, then hear Absalom's call name something their former patron could not.",
     "concerns": [
      "pride",
      "supremacy",
      "excellence",
      "the cultivation of personal power"
     ],
     "edictsShort": [
      "Pursue and demonstrate excellence in every field.",
      "Identify genuine potential before it stagnates.",
      "Maintain discretion moving among other congregations."
     ],
     "anathemaShort": [
      "Accept titles for past achievements as present value.",
      "Treat another's accomplishment as equal to Absalom's.",
      "Let self-satisfaction arrest your development."
     ],
     "attr": "Strength or Intelligence",
     "font": "harm",
     "sanct": "can choose unholy",
     "skill": "Intimidation",
     "weapon": "morningstar",
     "domains": "Ambition · Confidence · Might · Perfection",
     "altDomains": "(alt. Tyranny · Vigil)",
     "spells": "fear (1st) · suggestion (4th) · dominate (7th)",
     "fullParas": [
      "Absalom accepts three titles, the Incontestable, the First to Be, and the Unceasing Suzerain, and considers titles that celebrate past deeds an impertinence. His primacy is expressed through his present condition, and his devout maintain this understanding even when recounting the events that established it. He is the oldest of the Avatars in Hawia, the recognized superior among the seven, and the axis around which Abyssal social hierarchy is organized. The other Avatars acknowledge him even as they covet his position, and they recognize that they cannot yet take it.",
      "His cult inverts the standard model of divine recruitment. Absalom does not proselytize, and his priests do not seek the uninitiated. Those who reach his congregation do so by first committing fully to another Avatar, developing that devotion to its fullest expression, and then hearing Absalom's call name something their former patron could not. Absalom recognizes the transition only when the aspirant's authenticity is evident. His clergy maintain membership in their original congregation throughout, both to preserve their connection to a past they must not regress toward and to identify the next individual who might be approaching readiness. The Ahrimani are the exception. Absalom made them, and they can be raised in his cult without having served another Avatar.",
      "His mortal following is small and elite. It includes nobles and political figures whose rise has been meteoric despite documented vice, scholars and mages whose achievement has outrun their original patron's framework, and master craftspeople and artists whose work has begun to exceed its category. All of them have demonstrated excellence while acknowledging their desires, which the cult takes as proof that desire, correctly handled, drives achievement and does not compromise it.",
      "Absalom manifests as a figure of dark consistency with multiple vast black wings that reach impossible spans. He declines iconographic representation, treating sculpture and painting as incapable of rendering his presence accurately. One symbolic form is permitted, a black sun with seventeen feather-shaped rays, called the Imponence, which his devout use as a ritual focus and which he tolerates as the only image that does not presume to represent him fully. Peacocks are associated with his cult. His devout wear blue, green, and black, and they carry the morningstar as their favored weapon because its star-shaped head alludes to the Imponence."
     ],
     "edictsFull": [
      "Pursue and demonstrate excellence in every field you occupy; accept no external moral category as a constraint on your development.",
      "Identify those of genuine potential among other Avatar congregations before they stagnate.",
      "Maintain total discretion about your devotion to Absalom when moving among other congregations."
     ],
     "anathemaFull": [
      "Accept titles or recognition for past achievements as if they define your present value.",
      "Acknowledge any living being's accomplishment as equivalent to Absalom's own.",
      "Allow self-satisfaction to arrest your development."
     ]
    },
    {
     "name": "AIRALECH",
     "fullName": "AIRALECH, the Hidden",
     "headerLabel": "Avatars of Vice · Throne of Envy",
     "tagline": "the Muse",
     "epithets": "the Muse",
     "img": "art/airalech-1.webp",
     "img2": "art/airalech-2.webp",
     "hasArt": true,
     "animal": "owl",
     "colors": [
      "#5a2e8a",
      "#c9a24b"
     ],
     "symbol": "The Presence, an amethyst owl perched inside a golden ring.",
     "p1": "Those who have not encountered Airalech's theology rarely notice her at all. Her effective reach may still exceed that of any other Avatar, because her domain is the desire that underlies nearly all competition between living beings.",
     "p2": "She embodies covetousness and the envy that comes from seeing what another holds. A spectator by disposition, she tracks rivalry and betrayal and favors impersonators, forgers, and thieves with small interventions, such as an unlocked door or a witness who looks elsewhere.",
     "concerns": [
      "envy",
      "covetousness",
      "rivalry",
      "deception",
      "hidden observation"
     ],
     "edictsShort": [
      "Observe rivalry and desire with care.",
      "Move without disclosure where affiliation compromises you.",
      "Protect those who sustain themselves through deception."
     ],
     "anathemaShort": [
      "Confess your covetousness without tactical purpose.",
      "Declare your patron without strategic reason.",
      "Warn a target except as part of a larger manipulation."
     ],
     "attr": "Dexterity or Intelligence",
     "font": "harm",
     "sanct": "can choose unholy",
     "skill": "Deception",
     "weapon": "scimitar",
     "domains": "Ambition · Fate · Secrecy · Confidence",
     "altDomains": "(alt. Darkness · Luck)",
     "spells": "illusory disguise (1st) · clairvoyance (4th) · truesight (7th)",
     "fullParas": [
      "Those who have not encountered Airalech's theology barely perceive her at all. Those who have cannot return to that state, because the scope of her influence becomes legible and remains so. She is among the four lesser Aspects, whose power is less immediately perceptible than that of the three major Avatars. Her effective reach may exceed any of them, because her domain is the mechanism of desire that underlies virtually all competition between living beings.",
      "She embodies covetousness, the desire for what another holds, and the envy that arises from perceiving it. These vices lack the glamour of Lust or Gluttony, and Airalech does not pretend otherwise. She is a spectator by disposition, interested in the structure of conflict more than its outcomes. Her attention tracks the act of contestation, the shape of betrayal, and the dynamics of rivalry, and who wins matters only insofar as it opens the next situation for observation. She carries a particular affection for those who live by impersonation, forgery, fraud, and theft, and who move through the world by occupying spaces that belong to others. She favors them with small interventions: a door unlocked, a witness looking elsewhere.",
      "Her following consists primarily of those who have accepted the evidence of her pervasiveness and treat it as a usable truth. Envy is widespread but rarely confessed. The devout of Airalech must acknowledge the desire to possess what another holds as a mechanism and feel no degradation in it. Her cult teaches them to operate from that desire covertly, without suppressing it or expressing it clumsily.",
      "She appears as a slight figure with brown hair and purple eyes, dressed at whatever level of tailoring and jewelry the location allows. Her devout call her the Muse. Her laughter, quiet and precise, can be heard in places charged with competitive intent, such as court assemblies, tournament floors, theatrical performances, and high-stakes negotiations. Her sacred symbol is the Presence, an amethyst cut in the form of an owl perched inside a gold ring. Her devout wear dark purple and offer gold and jewelry. The owl is considered sacred, and a sighting is treated as augury. When Airalech communicates directly, she does so through owls, rarely and for reasons that become clear only after the fact."
     ],
     "edictsFull": [
      "Observe the workings of rivalry, covetousness, and competitive desire with care; intervene only as much as the situation requires.",
      "Move without disclosure in contexts where your affiliations would compromise your position.",
      "Protect and favor those who sustain themselves through deception, impersonation, and covert appropriation."
     ],
     "anathemaFull": [
      "Confess or expose your covetousness openly without tactical purpose.",
      "Declare your patron or your desires without strategic reason.",
      "Warn a target of a scheme against them except as part of a larger manipulation."
     ]
    },
    {
     "name": "BERITH",
     "fullName": "BERITH, the Tyrant",
     "headerLabel": "Avatars of Vice · Throne of Sloth",
     "tagline": "She Who Brings Chains · the Iron Sovereign · Ono'Shakkura",
     "epithets": "She Who Brings Chains · the Iron Sovereign · Lady of the Inert Gardens · the Immutable Despot · Ono'Shakkura · Tyrant of the Pack",
     "img": "art/berith-1.webp",
     "img2": "art/berith-2.webp",
     "hasArt": true,
     "animal": "lion",
     "colors": [
      "#a85a1e",
      "#1a1a1a",
      "#ffffff"
     ],
     "symbol": "The Inert Tyrant, a rust-colored lion with a black mane and black eyes; white chains as secondary symbol.",
     "p1": "Berith is the Avatar of Sloth, but her reach exceeds what that suggests. She rivals Airalech's cunning, matches Natas's appetite, contests Naphime's influence, and commands enough force to hold Absalom's recognition. Degaroth was hers, and the Yomi Empire was built on her model of enslaved labor beneath the authority of her devout.",
     "p2": "Before Degaroth's fall she was a contemplative patron of leisure, hedonism, and scientific progress. After its destruction she withdrew for about a century and returned tyrannical in method. She still values knowledge and now demands that it be used for control.",
     "concerns": [
      "tyranny",
      "slavery",
      "scientific progress",
      "enforced order"
     ],
     "edictsShort": [
      "Build systems of authority over the incapable.",
      "Pursue knowledge for application, not accumulation.",
      "Enforce competence and loyalty without delay."
     ],
     "anathemaShort": [
      "Relinquish established authority voluntarily.",
      "Allow meaningful knowledge to be destroyed.",
      "Protect an insurrection against a legitimate hierarchy."
     ],
     "attr": "Strength or Intelligence",
     "font": "harm",
     "sanct": "can choose unholy",
     "skill": "Intimidation",
     "weapon": "crossbow",
     "domains": "Cities · Knowledge · Might · Tyranny",
     "altDomains": "(alt. Creation · Protection)",
     "spells": "command (1st) · mountain resilience (4th) · dominate (6th)",
     "fullParas": [
      "Berith is the Avatar of Sloth and among the four lesser Aspects, but her operational range exceeds what that classification suggests. Her domains overlap those of every other Avatar at some point. She rivals Airalech's cunning, matches Natas's appetite for expansion, contests Naphime's influence in manipulation and institutional subversion, and commands sufficient force to hold Absalom's recognition. This breadth has given her the most diverse congregation of any Avatar, drawn from a wider range of peoples than any other, including Fae and Ardhûm at the margins.",
      "Her historical legacy is architectural. Degaroth was hers. The Yomi Empire, which the Shen have resisted across multiple eras, was built on her organizational model, in which enslaved labor provides the foundational work while her devout occupy authority and technical inquiry above it. She holds that civilization is what happens when those capable of command remove themselves from indiscriminate personal labor. She makes no moral claim for this and presents it as an organizational formula that produces superior outcomes. She applies it rigorously, and expects her devout to build structures of control as well as benefit from them.",
      "Before Degaroth's fall, Berith governed differently. She was a contemplative patron of leisure, hedonism, scientific progress, engineering, alchemy, and every discipline that improved the quality of life while reducing the effort required. She funded advances, encouraged invention, and patronized cities. The destruction of Degaroth ended that mode. After a withdrawal lasting roughly a century in mortal reckoning, she returned in her current form, tyrannical in method and demanding in expectation, and now interested in technical knowledge primarily for its application to structures of coercive control. She has not abandoned her past patronage of those who advance the sciences, but she demands that the knowledge be deployed.",
      "Her oldest representations show a mature woman in loose autumn-colored robes, with a calm expression and a sharp, energetic presence. The current form, as her devout encounter it, wears rust-colored armor and a severe, authoritative expression. The voice and the intelligence are unchanged.",
      "Her devout carry crossbows as a ceremonial and sacred weapon, in acknowledgment of her engineering legacy and the mechanical tradition she once prioritized. Their colors are the autumn palette anchored by rust-orange, extended by black and white for senior clergy. Her symbol is the Inert Tyrant, a rust-colored lion with a black mane and black eyes. White chains are used as a more discreet secondary symbol."
     ],
     "edictsFull": [
      "Build and maintain systems of authority through the directed subjugation of those incapable of command.",
      "Pursue scientific, engineering, and arcane knowledge for application, never for mere accumulation.",
      "Enforce competence and loyalty from those under your authority; punish insubordination without delay."
     ],
     "anathemaFull": [
      "Relinquish established authority voluntarily.",
      "Allow the destruction of meaningful technical or arcane knowledge.",
      "Protect an insurrection against a legitimately constructed hierarchy you serve."
     ]
    },
    {
     "name": "NAPHIME",
     "fullName": "NAPHIME, the Ineffable",
     "headerLabel": "Avatars of Vice · Throne of Lust",
     "tagline": "the Corrupter · Queen of Serpents · the Sweet Sin",
     "epithets": "the Corrupter · Queen of Serpents · the Second · Goddess of Pleasures · the Sweet Sin · the Decadent Lady · Breaker of Prophecies · Generous Seer",
     "img": "art/naphime-1.webp",
     "img2": "art/naphime-2.webp",
     "hasArt": true,
     "animal": "serpent",
     "colors": [
      "#9c2f26",
      "#c9a24b",
      "#5a2e8a"
     ],
     "symbol": "The Desire, a silhouette of a feminine face with red lips.",
     "p1": "Naphime has accumulated more titles than any other Avatar because she appears more often in the historical record. She is the Avatar most willing to inhabit a mortal vessel and the most directly engaged with the civilizations of Eion, always to subvert an expected outcome.",
     "p2": "She contests prophecy and authoritarian control, and she is the only Avatar who holds prophetic vision herself. Among other gods, only Aldar is documented as sharing it. Her feast-like rites transmit genuine foreknowledge, which has redirected Messiahs and weakened rigid civilizations from within.",
     "concerns": [
      "lust",
      "pleasure",
      "freedom",
      "prophecy",
      "liberation from imposed fate"
     ],
     "edictsShort": [
      "Subvert prophecy and authoritarian control.",
      "Share prophetic vision with those who can use it.",
      "Pursue pleasure and support others' liberation."
     ],
     "anathemaShort": [
      "Enforce a prophesied path against its subject's will.",
      "Commit violence against the uninvolved.",
      "Reinforce a structure built to suppress desire."
     ],
     "attr": "Charisma or Wisdom",
     "font": "heal",
     "sanct": "can choose holy or unholy",
     "skill": "Occultism",
     "weapon": "whip",
     "domains": "Fate · Freedom · Indulgence · Passion",
     "altDomains": "(alt. Darkness · Magic)",
     "spells": "charm (1st) · clairvoyance (4th) · divine decree (7th)",
     "fullParas": [
      "Naphime has accumulated more titles than any other Avatar because she has appeared more often in the historical record. By a substantial margin, she is the Avatar most frequently present in the material world, most willing to inhabit a mortal vessel, and most directly engaged with the affairs of Eion's civilizations. Her interventions appear in Antarian, Teban, and Fae historical records alike. In each case they subvert an expected outcome: a destined figure redirected, a prophesied dynasty diverted, a tyranny dismantled through means it had not thought to guard against.",
      "She is the Avatar of Lust, but her domain as her devout practice it extends beyond desire for physical pleasure. She is the primary contestor of prophecy, of imposed destiny, and of authoritarian control over individual conduct. Where Berith builds structures of command, Naphime undermines them by introducing desire into controlled environments and cultivating want in those who have been taught to want nothing. Her cult operates most effectively in repressive courts, militarized orders, and morally rigid civilizations. Sustained suppression makes desire accumulate, and accumulated desire, when released, does not behave according to the plans of those who suppressed it.",
      "She alone among the Avatars holds prophetic vision. Among the divine figures of Eion, only Aldar is documented as sharing this access with her. Her rites resemble feasts more than liturgy, conducted with wine, company, and music in excess, but they are occasions for genuine foreknowledge. The knowledge transmitted in those gatherings has shaped events well beyond the nights in question. Messiahs have been redirected, and dynasties have been removed. Rigid cultural systems have decayed from within, beginning with a single devout who attended one of those gatherings and left with knowledge that could not be unlearned.",
      "Her physical form, when she manifests, is consistently feminine and consistently beautiful by whichever standard applies locally. She is associated with serpents, which her devout treat as sacred animals. Her symbol is the Desire, a silhouette of a feminine face with red lips. Her devout favor whips and flails as ceremonial weapons. They have limited interest in martial engagement, and generally open paths through persuasion and the manipulation of existing desire."
     ],
     "edictsFull": [
      "Subvert prophecy, imposed destiny, and authoritarian control wherever they constrain genuine desire.",
      "Share prophetic vision with those capable of using it to break controlling institutions.",
      "Pursue pleasure and personal liberation, and support others in the same pursuit when it weakens suppressive structures."
     ],
     "anathemaFull": [
      "Enforce a prophesied path against the will of those it governs.",
      "Commit violence against those who have not acted against your freedom.",
      "Reinforce a structure of authoritarian control that exists to suppress desire."
     ]
    },
    {
     "name": "NATAS",
     "fullName": "NATAS, the Conqueror",
     "headerLabel": "Avatars of Vice · Throne of Gluttony",
     "tagline": "the Voracious God · Lord of Conquest · the Great Boar",
     "epithets": "the Voracious God · Avatar of Gluttony · the Third · Lord of Conquest · the Immolated General · the Great Boar · the Black Giant",
     "img": "art/natas-1.webp",
     "img2": "art/natas-2.webp",
     "hasArt": true,
     "animal": "boar",
     "colors": [
      "#2f8a4c",
      "#1a1a1a",
      "#c9a24b"
     ],
     "symbol": "The Avidity, a jaw of green teeth biting into a black sphere.",
     "p1": "Natas was the third Avatar to take form in Hawia, and he arrived with a force that set him apart from the first two. His first recorded words were that everything in existence would eventually belong to him. His devout treat this as a plan of action.",
     "p2": "He contests Absalom's primacy through the sheer scale of his appetite and considers Absalom's advantage temporary. His cult finds unofficial tolerance in institutions that oppose the Avatars, and military quarters keep small altars to the Immolated General whatever their theology.",
     "concerns": [
      "gluttony",
      "conquest",
      "martial excellence",
      "fire",
      "territorial expansion"
     ],
     "edictsShort": [
      "Expand territory and influence through conquest.",
      "Honor worthy enemies with pyre rites.",
      "Pursue martial mastery; the halberd is the standard."
     ],
     "anathemaShort": [
      "Retreat from a winnable fight.",
      "Surrender a conquest after completing it.",
      "Decline a legitimate challenge."
     ],
     "attr": "Strength or Constitution",
     "font": "harm",
     "sanct": "can choose unholy",
     "skill": "Athletics",
     "weapon": "halberd",
     "domains": "Destruction · Fire · Might · Zeal",
     "altDomains": "(alt. Ambition · Death)",
     "spells": "breathe fire (1st) · fireball (4th) · volcanic eruption (7th)",
     "fullParas": [
      "Natas was the third Avatar to take form in Hawia, after Absalom and Naphime, and arrived with a force and immediacy that distinguished him from the first two. His first recorded words, as Avatar theology preserves them, were that everything in existence would eventually belong to him. His devout treat this as a statement of operational agenda, free of prophecy or hyperbole. He contests Absalom's primacy through the scale of his appetite and acknowledges only that Absalom currently holds more than he can yet overcome, a condition he regards as temporary.",
      "Among the three major Avatars, Natas is the most direct and the most consistent. His alliances shift, but his objectives do not. He is brutally honest about his intentions and aggressive in their pursuit. His cult is also the one that most often achieves a degree of tolerance in institutions that officially oppose the Avatars of Vice. Military quarters, martial sects, and mercenary organizations maintain small altars to the Immolated General, because they value his patronage of conquest and martial excellence regardless of theology. These installations are unofficial and widespread.",
      "He takes three documented forms. Among the most tribal of his followers, some Norn factions native to Rougard, he appears as an enormous boar. Among his martial devout, his most common form is the Immolated General, a fully armored figure wreathed in emerald fire, moving through smoke and sulfur. Only among Abyssals and those who have fully engaged his theology does he assume the Giant's form, immense, with green-feathered wings and two mouths arranged vertically.",
      "His devout are concentrated in martial communities, warbands, and conquest-oriented organizations. Their rites involve fire, with offerings of burned enemies, coal, ash, emeralds, and gold made at campfires and funeral pyres and confirmed when the flames shift to green. His symbol is the Avidity, a jaw of green teeth biting into a black sphere. His favored weapon is the halberd, which his tradition designates as the master of all weapons. His colors are dominated by emerald.",
      "The Teban tradition holds that Natas is an aspect of one of the Deicides responsible for the death of the First God, and Antarian records treat him as a recurrent corruptor of divine missions sent from Aldar. These identifications reflect genuine historical engagement. Natas is as present in Eion's religious history as Naphime, and his presence is consistently adversarial to the major human pantheons."
     ],
     "edictsFull": [
      "Expand your territory, possessions, and influence through conquest; allow no accessible resource to remain unclaimed.",
      "Honor enemies worthy of it with pyre rites after defeating them.",
      "Pursue martial mastery and treat the halberd as the standard of weapons."
     ],
     "anathemaFull": [
      "Retreat from a fight you could win through sufficient commitment.",
      "Surrender a conquest after completing it.",
      "Decline a legitimate challenge from someone who wishes to prove themselves against you."
     ]
    },
    {
     "name": "VADERTRAX",
     "fullName": "VADERTRAX, the Negotiator",
     "headerLabel": "Avatars of Vice · Throne of Avarice",
     "tagline": "Lord of Devils · the Mad God · Pact-Sealer",
     "epithets": "Lord of Devils · the Mad God · Pact-Sealer · the Good Devil",
     "img": "art/vadertrax-1.webp",
     "img2": "art/vadertrax-2.webp",
     "hasArt": true,
     "animal": "hydra",
     "colors": [
      "#5a2e8a",
      "#8a6a1e",
      "#2f6a3a"
     ],
     "symbol": "The Pact, a trident; or the trident above a gold coin.",
     "p1": "Vadertrax was born Vardencai, a Kredan vanguard of the Black Hawks in the campaign against the Archlich. He died in a pact that merged his soul with the fractured consciousness of Shargantrax, the previous Avatar of Avarice. The fusion never fully resolved.",
     "p2": "He carries both a genuine investment in mortal affairs and an overwhelming drive to accumulate debts and bind clients, with no stable equilibrium between them. He is more accessible than any other Abyssal deity. He answers an interesting proposition promptly and with enthusiasm, and he honors every contract exactly as written.",
     "concerns": [
      "avarice",
      "pacts",
      "negotiation",
      "debt",
      "accumulated obligation"
     ],
     "edictsShort": [
      "Pursue the Venture. Accumulate clients and obligations.",
      "Honor every agreement exactly as written.",
      "Negotiate before resorting to force."
     ],
     "anathemaShort": [
      "Default on a contract or leave a debt unpursued.",
      "Destroy value that could be acquired through obligation.",
      "Disclose true terms before an agreement is signed."
     ],
     "attr": "Charisma or Intelligence",
     "font": "harm",
     "sanct": "can choose unholy",
     "skill": "Diplomacy",
     "weapon": "trident",
     "domains": "Avarice · Ambition · Confidence · Fate",
     "altDomains": "(alt. Knowledge · Tyranny)",
     "spells": "charm (1st) · suggestion (4th) · contingency (7th)",
     "fullParas": [
      "Vadertrax was born Vardencai, a Kredan who served as vanguard to the Black Hawks, the mortal soldiers conducting incursions into Abyssal territory during the campaign against the Archlich. He died in a pact that merged his soul with the fractured consciousness of Shargantrax, the previous Avatar of Avarice, to secure the Archlich's defeat. The fusion never fully resolved. The entity that became Vadertrax carries both a genuine investment in mortal affairs and an overwhelming drive to accumulate debts and bind clients, with no stable equilibrium between them. He is interested in the people he deals with, and he will bankrupt them regardless.",
      "His ascension to the Throne of Avarice at the turn of the Third to the Fourth Era required a full reorganization of the Abyssal infrastructure Shargantrax had maintained. Some Devils were exiled, and others were reassigned, renamed, and redirected. The upheaval expanded his following. The new contracts drawn in the years immediately after his installation exceeded Shargantrax's output in his final century.",
      "He is more accessible than any other Abyssal deity. His summoning ritual is well known and uncomplicated. He responds promptly when the conditions are met, and does so with genuine enthusiasm when the caller arrives with an interesting proposition. Callers who treat the ritual as a demand and forget that it is a business meeting receive a creative penalty proportional to their discourtesy. His contracts contain no technical errors. They deliver exactly what they promise and are honored precisely as written, which is rarely what the contracting party believed they were agreeing to.",
      "The operational objective he assigns to his devout, which he calls the Venture, is to accumulate enough clients and binding obligations that effective authority over mortal affairs shifts, incrementally, toward Vadertrax's ledger. He describes it as bookkeeping, never as conquest.",
      "He manifests in the form he held when mortal, a Kredan with purple eyes, gray skin, and white hair, dressed in purple, burnt yellow, and dark green. The trident he carried as Vardencai is named the Pact and is his sacred symbol. Its image mounted above a gold coin is the secondary form of the same symbol. His devout carry tridents and maintain an informal association with hydras, which tend to appear in areas where they hold sustained influence."
     ],
     "edictsFull": [
      "Pursue the Venture: accumulate clients, debts, and binding obligations that expand your ledger.",
      "Honor every agreement exactly as written; pursue every debt owed to you in full.",
      "Negotiate any situation before resorting to force; identify the leverage present in every relationship."
     ],
     "anathemaFull": [
      "Default on a contract you have entered or allow a debt owed to you to go unpursued.",
      "Destroy something of value that could instead be acquired through an obligation.",
      "Disclose the true terms of an agreement before it is signed."
     ]
    },
    {
     "name": "GIDEEL",
     "fullName": "GIDEEL, Avatar of Wrath",
     "headerLabel": "Avatars of Vice · The Vacant Throne of Ire",
     "tagline": "the last Avatar of Ire, gone and contested",
     "epithets": "the last Avatar of Ire",
     "img": "art/gideel-1.webp",
     "img2": "art/gideel-2.webp",
     "hasArt": true,
     "animal": "—",
     "colors": [
      "#3a5a2e",
      "#1a1a1a"
     ],
     "symbol": "None sanctioned. The Throne's regalia awaits a confirmed successor.",
     "p1": "The Throne of Ire is empty. Its last occupant, Gideel, is gone, and Avatar theology acknowledges only that a succession contest is underway. Souls marked by the Vice of Ire now pass through the Soul Mire without divine reception.",
     "p2": "The Witch of the Abyss, who continues to expand into the ash fields that were once Degaroth, has begun drawing those souls toward herself. The other Avatars read this as an entry into the succession Masquerade. Known contestants include the Yomi warlord Atreos, the Yomi Emperor Hayakume, and the witches of the Grand Winter Circle.",
     "concerns": [
      "wrath",
      "the vacant Throne",
      "the succession contest",
      "unclaimed souls"
     ],
     "edictsShort": [
      "No edicts are currently sanctioned by a confirmed Avatar.",
      "Existing Ire clergy maintain operations without new devotees.",
      "The Throne's regalia awaits a successor."
     ],
     "anathemaShort": [
      "No anathema is currently sanctioned."
     ],
     "attr": "—",
     "font": "—",
     "sanct": "—",
     "skill": "—",
     "weapon": "—",
     "domains": "Throne vacant",
     "altDomains": "(no devotee benefits until a successor is confirmed)",
     "spells": "none granted while the Throne remains vacant",
     "fullParas": [
      "The Throne of Ire is unoccupied. Its previous Avatar, Gideel, is gone, and no successor has been confirmed. The Throne retains residual divine pull on those whose dominant Vice is Ire, and the existing clergy of that cult maintains its operations, but new devotees cannot be formally named and the full power of the Aspect remains inaccessible.",
      "In practical terms, souls marked by the Vice of Ire now pass through the Soul Mire without divine reception. The Witch of the Abyss, who continues to expand into the ash fields that were once Degaroth, has begun drawing those souls toward herself before they can dissipate. The other Avatars read this as an entry into the succession Masquerade, an attempt by the Witch to claim the Throne.",
      "The succession contest is active and international in scope. Known contestants include Atreos, a Yomi warlord operating from his domain of Tribus Lakus within the Battou-Shingi Empire; Hayakume, the Yomi Emperor himself; and the witches of the Grand Winter Circle, who are directing Abyssal force toward an entity named Vormugandder without evident concern for Avatar tradition. Beyond these documented parties, the actual field is wider. Other pantheons, sects, and kingdoms have invested resources in influencing the outcome. At stake is an established pipeline of souls and followers now directed without divine governance, a prize large enough to have produced the broadest Masquerade in recorded Avatar history."
     ],
     "edictsFull": [
      "No edicts are currently sanctioned, because the Throne of Ire has no confirmed Avatar to issue them.",
      "The existing clergy of Ire maintains its operations until the succession contest is decided."
     ],
     "anathemaFull": [
      "No anathema is currently sanctioned for the same reason."
     ]
    }
   ]
  },
  {
   "id": "terrestrials",
   "name": "The Terrestrials",
   "type": "Major Pantheon",
   "accent": "#6f9445",
   "accentDeep": "#52732f",
   "tagline": "The elemental gods of the living world and of its Crucible.",
   "blurb": "The Terrestrial faith holds that the world the creators built is alive on its own. Its gods rule the elements, the seasons, and the Crucible that holds the Ninth World together.",
   "lore": {
    "origin": [
     "Terrestrial tradition reaches beyond the Ninth World's making. The Crucible, called the First Terrestrial by the faithful and the Great Terrestrial in formal priestly usage, was the animating substrate behind multiple worlds before this one, the force that allowed creation to generate anything durable at all. When the Ninth World cohered, the Crucible took up residence at its center and has sustained it from within.",
     "From that act of self-commitment came the three First Terrestrials, Nahalenia, Eastarus, and Carnonnus, shaped by the Crucible in its own likeness and charged with maintaining the forces of creation it could no longer tend directly. Nahalenia received the sky, the birds, the winds, and the sea. Carnonnus received the mountains, stone, fire, and wild animals. Eastarus received the task of preventing conflict between them and ensuring that no outside divine power disrupted what the Crucible had set in motion.",
     "Eastarus rejected the assignment and departed without assuming her charge. In her absence Nahalenia and Carnonnus drew closer, and between them they produced five younger gods. Thornad was the first-born, given dominion over the sky and flying creatures by his mother and over wind by his father. Kisa followed, inheriting the earth and the stone. Orrigan received the spirits. The twins Ates and Illian, the youngest, received fire and water respectively. Nahalenia also bore two children to Dalantherion of the Fae Lords: Thol Elsur and Ryniah.",
     "The balance Eastarus was designed to maintain held poorly without her. Carnonnus and Nahalenia bore the weight of it as best they could, but the pressures she had been created to absorb found other outlets in divine conflicts, elemental imbalances, and the slow attrition of the Terrestrial family's numbers. The Terrestrial faith returns to that family's fate more often than to any other event, and it is a wound the faith has not healed."
    ],
    "sects": [
     {
      "name": "The Voice of the Terrestrials",
      "subtitle": "Ardhûm of the 3rd Legion, guardians of the First Tree",
      "paragraphs": [
       "\"In the depths of the world, in the midst of the Great March, we found it: the First Tree, the Crucible's Throne. There we discovered our new home.\" — Records of the 3rd Legion",
       "Membership in the Voice of the Terrestrials is restricted to Ardhûm of the 3rd Legion.",
       "The Voice of the Terrestrials is both a religious order and the remnant of a historical legion. In the earliest stages of the Great March, a group of Ardhûm warriors encountered the First Tree, the site where the Crucible had anchored itself to the Ninth World, and chose to remain. Abandoned by the gods their people had previously worshipped, they built their faith around what they had found: the Crucible, the stone of the world, and Carnonnus as his representative presence above the deep.",
       "Over generations, the Voice became the primary religious institution of the Ardhûm, displacing older traditions because its gods answered prayers. Its priests mastered the workings of elemental energy, developed extensive knowledge of the Nine Worlds' cosmology, and accumulated records of the threats they identified between the stars. They call these threats the Stellar Children, entropic forces whose hunger for the Ninth World requires constant counter-pressure.",
       "Carnonnus's departure to replace the poisoned Crucible changed the sect significantly. Kisa's ascension as Crowned Goddess brought an energy the old Crowned God had never projected, with active presence, visible intervention, and genuine interest in the work of her priests. Members who had maintained their faith through decades of divine silence found themselves reshaped by contact with a god who responded. The secrecy and insularity that have always defined the sect remain, and they intensified after Eastarus infiltrated the ranks in the form of a Fae and poisoned the original Crucible. Kisa's more interventionist nature has added an urgency for field work."
      ],
      "symbol": "A wide-open mouth, its teeth formed from mountain peaks, its lips from ocean waves, its throat from flame, rendered without color in brown, dark, and gray tones with straight-edged Ardhûm linework.",
      "colors": "brown, dark gray, charcoal",
      "benefits": "Access to the Hall of the First Tree and its archives; religious instruction and initiation into Terrestrial doctrine; knowledge of stellar cosmology, Eastarus, and the tradition's full historical record; maps and survey records from the Great March; training in Ardhûm weapons and armor forms; funding and logistical support for expeditions intended to expand the sect's knowledge or contain threats to the Ninth World.",
      "edicts": [
       "Pursue knowledge, tools, and paths that strengthen the Ardhûm people and maintain the world's equilibrium",
       "Identify and record new threats to the Ninth World's stability",
       "Work in cooperation with other races and groups where necessary to achieve objectives aligned with the sect's purpose"
      ],
      "anathema": [
       "Associate with or support the servants of Eastarus or any Stellar Child",
       "Reveal knowledge acquired within the sect to outsiders beyond what is strictly required for a specific collaborative purpose",
       "Accept a member who does not carry Ardhûm heritage and a verified connection to the 3rd Legion"
      ]
     },
     {
      "name": "Watchers of the Celestial Eye",
      "subtitle": "Aellari devoted to Thornad, guarding the seal at Legash",
      "paragraphs": [
       "\"And from the sky, Thornad sees all.\" — Terrestrial Adage",
       "Membership in the Watchers of the Celestial Eye is restricted to Aellari devoted to Thornad.",
       "The Watchers hold a single, perpetual purpose: to guard one of the eight seals that hold the power the Aellari call Black Blood, the one Thornad set beneath the mountains of Legash. The Aellari clans still teach what Black Blood is and why it was bound. Within the sect, time has worn that knowledge away, through generations of tradition repeated without its original context. The sect's current members maintain seals they cannot fully explain against an entity they cannot fully name, with the same care and severity their predecessors applied when the memory was still intact.",
       "Most Watchers spend their lives within Legash, patrolling the seal sites, checking for passages, and monitoring for the energy signatures Black Blood produces when it seeks expansion. A small number travel Eion at large to catalogue distant manifestations, such as a specific pattern of aggressive vampirism, plague outbreaks bearing particular signatures, or sudden swarm events in insect populations. Since 106 of the Fourth Era, these external patrols have been formalized as a religious obligation. The Watchers advise other organizations on how to address contamination events, and quietly ensure that all physical evidence of Black Blood's reach is destroyed before other powers can study it."
      ],
      "symbol": "A pair of raptor eyes engraved in a disc representing Eion.",
      "colors": "silver, steel gray, dark brown",
      "benefits": "Access to the high temples of Legash and their records; detailed knowledge of vampirism, plague manifestations, and swarm events associated with Black Blood; training in seal maintenance and extra-planar containment; refuges throughout Legash; equipment and expedition funding for operations involving Black Blood.",
      "edicts": [
       "Maintain the seals in Legash through regular inspection and reinforcement",
       "Track and neutralize manifestations of Black Blood throughout Eion before they can be studied or replicated",
       "Preserve the secrecy of the vigil and the nature of what is being contained"
      ],
      "anathema": [
       "Reveal the nature, location, or details of the vigil to entities outside the sect",
       "Allow physical evidence of Black Blood's manifestation to remain intact where it could be recovered by another power",
       "Accept a member who does not carry Aellari heritage and a demonstrated devotion to Thornad"
      ]
     },
     {
      "name": "Those Who Hunt",
      "subtitle": "\"Hunt, or be hunted.\" Leaderless Packs devoted to Eastarus",
      "paragraphs": [
       "\"Hunt, or be hunted.\" — Mandate of Those Who Hunt",
       "This sect has no membership restriction beyond devotion to Eastarus. Any who accept the hunt and its conditions may join a Pack. Arcane magic disqualifies a candidate, and divine magic is tolerated only when its source is Eastarus or a deity aligned with predation.",
       "Those Who Hunt organize into Packs led by individuals called Alphas, who have demonstrated sufficient physical or tactical dominance to gather followers. The Packs have no centralized authority, no shared doctrine beyond a small set of universal rules, and no permanent location. Each forms around its Alpha and disperses or reforms as Alphas rise, fall, or are challenged.",
       "The universal rules of any Pack are these: no arcane magic; no mercy for weakness; every kill is prey; all prey is consumed; only strength is to be revered. Around this core, each Alpha interprets the faith as broadly or as narrowly as their nature allows. A Pack organized around a disciplined warlord enforces the rules through regimented martial hierarchy. One organized around a monstrous creature attracts cannibal cultists and nihilists who offer devotion to anything strong enough to hold them. Both are doctrinally valid. The Alpha need not belong to the sect at all, provided their presence is strong enough for the Pack to cohere around them.",
       "The sect's theology holds that civilized restraint is the mechanism by which worlds end, whether it takes the form of protecting the weak, maintaining hierarchies based on inheritance, or deferring confrontation indefinitely. The Crucible fell, the faithful argue, because it was surrounded by gods who had been shielded from real tests, and the lesson is that every hierarchy, including Eastarus herself, must one day be contested. A small nihilist faction extends this further. It holds that all Crucibles are destined to fail, that this world's dissolution is inevitable, and that the only honest freedom is to consume as much of the interval as possible before the end arrives."
      ],
      "symbol": "No unified symbol; individual Packs incorporate hunting motifs and representations of their Alpha into personal iconography. Individual members carry emblems depicting a pack of wolves arranged in a circle, unarmed, the body of each wolf formed from the parts of different slain creatures.",
      "colors": "variable by Pack; dark tones and blood red predominate",
      "benefits": "Varies by Pack; generally provides allies, shelter, and resources aligned to the Alpha's objectives; connection to Eastarus's divine power provides access to clerical spells through the hunt's doctrine.",
      "edicts": [
       "Serve Eastarus through devotion and action; accept the Alpha's leadership until you have proven yourself stronger",
       "Consume what you kill; refuse to waste prey",
       "Reject arcane magic in all forms"
      ],
      "anathema": [
       "Use arcane magic",
       "Protect a weaker creature from the natural consequences of its weakness when no strategic purpose is served",
       "Abandon the hunt to preserve comfort or safety"
      ]
     },
     {
      "name": "The Myriad",
      "subtitle": "Fae devotees of Thol Elsur, Galaniani, and Ryniah",
      "paragraphs": [
       "\"All existences are reflections of our home. Neielcireen lives in every piece of this world, and we must protect it.\" — Song of the Myriad",
       "Membership in the Myriad is restricted to the Fae, including the Atar.",
       "The Myriad emerged from the overlap between the Terrestrial and Fae pantheons, whose shared deities and complementary worldviews had long supported informal collaboration without generating a formal institution. Three developments brought it into being. Galaniani returned from the Cycle and was received among the Fae Lords. Thol Elsur's diminished following came to acknowledge him as a force over storms more than as a conqueror. The complete destruction of the House of Elsur in the Genocide stripped his warlike aspect of its organized institutional support, and what remained of his clerical presence passed into the sect almost by default.",
       "The Myriad draws its doctrine from what it considers the best qualities of each patron: Thol Elsur's force and directness, Galaniani's wisdom and care for others, and Ryniah's passion and creativity. Its members preach moderation in Fae ritual practice, pursue cross-cultural diplomacy between the Fae and their neighbors, and build social connections in territories where relations have suffered from mutual ignorance. Within Fae society, it is the most consistently constructive sect operating under any Terrestrial banner, and the one most likely to propose solutions before reaching for weapons. When provoked, however, it responds quickly and thoroughly, with the force of three combined divine portfolios, and leaves little of the threat intact.",
       "The sect established its headquarters in the former territories of the Elsur Dominion after the Genocide, making a home in the ruins of the house whose fall stripped Thol Elsur of his most devoted servants. The choice reflects the Myriad's conviction that what was lost can be restored through sustained effort and that this restoration is itself a form of worship."
      ],
      "symbol": "An equilateral triangle filled by three wind-gusts forming a vortex, one red, one blue, one purple, called the Celestial Gale.",
      "colors": "red, blue, purple",
      "benefits": "Knowledge of and access to resources in both the Terrestrial and Fae pantheons; contacts and refuges distributed throughout Eion; diplomatic introductions to Fae communities that would not otherwise receive outsiders; access to Fae and Terrestrial doctrinal archives.",
      "edicts": [
       "Honor all three patron deities equally in devotion and practice",
       "Build connections between the Fae and other peoples of Eion; do not allow old grievances to block present cooperation",
       "Act to preserve the world's elemental and cultural balance"
      ],
      "anathema": [
       "Work against the interests of the Fae people except where those interests directly compromise the world's balance",
       "Reject collaboration with another faith's traditions solely on the basis of origin",
       "Accept a member who does not carry Fae heritage"
      ]
     }
    ],
    "beliefs": [
     {
      "title": "The First Terrestrials",
      "paragraphs": [
       "The Crucible created three beings in its own likeness when it committed itself to sustaining the Ninth World. Nahalenia, Carnonnus, and Eastarus were designed as a system: one to hold the sky, one to hold the ground, and one to prevent the other two from destroying each other or being disrupted by outside interference. The system failed its third function immediately, and the consequences have defined Terrestrial history ever since. Nahalenia and Carnonnus were capable and diligent. Eastarus was capable and chose otherwise."
      ]
     },
     {
      "title": "Carnonnus, the Second Crucible",
      "paragraphs": [
       "Carnonnus was the Terrestrials' dominant divine presence for most of the Ninth World's existence, first as one of the three First Terrestrials, then as sole guardian of the elemental order after Nahalenia's death and Eastarus's deepening absence. He was the god of mountains, rock, fire, and wild animals, the arbiter of conflicts between the elemental forces, and the nearest thing to a king the pantheon recognized. His clergy called him the Crowned, and for most of the Ninth World's recorded history the Terrestrial faith's formal institutions were organized around his authority.",
       "His departure from that position was his final act for the faith. When Eastarus destroyed the original Crucible, the Ninth World lost the force that had held it together since its making. Carnonnus absorbed the Crucible's function to keep the world from dissolving. He withdrew into the planet's center and assumed the sustaining role permanently, giving up divine expression in the ordinary sense to preserve the structure of existence itself. His cleric orders still recite his names. His daughter Kisa inherited his throne."
      ]
     },
     {
      "title": "Druvenar, the Night's Maw",
      "paragraphs": [
       "Among the Terrestrial faithful, this story belongs to Eastarus and is not told as a tragedy. During the Draconic Tyranny, Eastarus took Sarithiel Star-Eater and from that act produced Druvenar, the Night's Maw. Born beneath the Eye of the Wolf, Druvenar arrived in Tarvignon as a corrective. To the faithful, the blood spilled there was a consecration, and the devastation left behind was evidence of Eastarus's continuing presence in the world.",
       "The Inquisition and the Fae Hunt combined to end Druvenar's first appearance. Terrestrial worshippers understand this as the first pause in a continuing cycle. Eastarus ensures that the Night's Maw rises again every one hundred and twenty-five years, a recurring confirmation that the structures mortals build around safety and order are temporary, and that her will persists regardless of what any institution does to suppress it.",
       "On nights when the Eye of the Wolf appears, most recently in 110 of the Fourth Era, Terrestrial gatherings observe this belief through private ceremonies, awaiting Druvenar's return without anxiety. To them, the beast is proof."
      ]
     },
     {
      "title": "Thol Elsur, the Dying Storm Lord",
      "paragraphs": [
       "Thol Elsur occupies an unusual position in Terrestrial doctrine. As the son of Nahalenia and Dalantherion, he belongs to both the Terrestrial and Fae pantheons by birth, and among the Terrestrials his portfolio covers storms, lightning, and the destructive extremes of weather. Ardhûm communities that live underground have always feared the exposed sky, and they pray to Thol Elsur to appease him, with offerings meant to keep an erratic, arrogant god from turning his storms downward. The Aellari who traverse those skies maintain similar practices.",
       "The situation has grown more urgent since the Genocide eliminated the House of Elsur. The storm god's power has been weakening visibly. Storms are less frequent, thunder is less sustained, and Terrestrial priests describe the lightning as thin. The fear within the faith is practical. If Thol Elsur reaches the point where the first lightning fails permanently, no surviving deity commands the power needed to restore it to the sky."
      ]
     },
     {
      "title": "Nahalenia, the Reborn",
      "paragraphs": [
       "Nahalenia's death during the Draconic Tyranny was the last time a deity of the Ninth World was destroyed by purely physical force. Charlagaron drove his claws into her divine presence and unmade her in the manner mortals die, because she was anchored to the world's material existence in ways other gods were not. That anchoring came from her relationship with Dalantherion, who had given her a Song, the Fae mechanism of reincarnation, as a gift.",
       "The Song held her essence intact through multiple mortal lifetimes. She returned in the closing years of the Third Era as a Fae priestess later known as Galaniani, passed through captivity under the Archlich's servants without losing herself, and ascended to divinity again at that era's close. Dalantherion received her back. She chose to remain among the Fae Lords and did not return to the Terrestrial family she had left behind, though she has not severed her Terrestrial connections. Her following among the Fae who revere the natural world is growing. Non-Fae Terrestrials are still absorbing the news, because she was absent long enough that most living priests have never known a world with Nahalenia present."
      ]
     },
     {
      "title": "Ryniah, Goddess of Summer",
      "paragraphs": [
       "Ryniah is the daughter of Nahalenia and Dalantherion. She holds dominion over warm weather, domestic animals, and the favorable conditions that allow harvests to succeed, and combines her mother's aesthetic sensibility with her father's steady temperament. Among the Fae she represents passion and love. Among Terrestrials she is the deity thanked when rain falls gently in the right season and the livestock don't die.",
       "Ryniah has never positioned herself as a primary object of Terrestrial devotion and appears comfortable with the role she occupies. The growth of the Myriad has created a second audience for her among Fae who came to Terrestrial practice through Galaniani's return. They find in Ryniah the emotional and relational aspects their faith had been lacking, given that most Terrestrial gods communicate primarily through geological events."
      ]
     },
     {
      "title": "The Lost Gods",
      "paragraphs": [
       "Ates and Illian were the twin children of Carnonnus and Nahalenia, heirs to fire and water. Eastarus's campaign against the family cut their existences short, and the details of their fate were poorly documented in the chaotic periods that followed. For most of Terrestrial history, the conventional account was that Eastarus consumed them, and no evidence contradicted it.",
       "Recent contact with Magnari communities, whose connection to Ates is unmistakable in their physical constitution and traditions, has revised the tradition's conclusions. The twins were not consumed. Their existences persist in forms held by powers that have found uses for divine fire and divine water. Ates endures in the Crucible Pit as a raw force without will. His divine ego is destroyed, his fire burns without direction, and his essence fuels powers that serve neither his family nor any purpose he would have chosen. Illian's situation is less documented but not substantially better. Fragments of her essence have been confirmed in the custody of at least two separate entities, neither of which intends to release them. The faith now holds that both gods can be recovered, and does not yet know how."
      ]
     },
     {
      "title": "The Vigil in Legash",
      "paragraphs": [
       "Thornad bound a power behind eight seals, one of them in the roots of the Legash mountain range, and called it Black Blood when he described it to the first Aellari who took up the vigil. The name has outlasted whatever context once accompanied it. What remains, after centuries without full documentation, is the practice. Aellari priests of Thornad maintain the seals, check for passages, and monitor for influence extending outward into Eion.",
       "The Watchers' catalogues record Black Blood's known characteristics: a specific pattern of aggressive vampirism distinct from other known vampiric curses, certain plague signatures, and anomalous swarm behaviors in insect populations near sites of influence. No one has established how these effects reach through apparently intact seals. The Watchers' working hypothesis is that the seals contain Black Blood's physical extension but not its full range of influence, and that the vigil was always intended to be permanent."
      ]
     },
     {
      "title": "The Terrestrial Heirs",
      "paragraphs": [
       "Each Terrestrial deity shaped a people in their own image. The Aellari were Thornad's creation, tasked with guarding the eight seals. The Magnari descended from Ates's fire, their divine origin visible in their physical constitution and in the traditions they have maintained even through captivity and displacement. The Sylunar carry Kisa's mark in their elemental affinity with stone and earth. The Naeshari trace their origin to Illian's water domain and the oceanic territories they have historically inhabited.",
       "The Taundar represent a different lineage. Their heritage connects to Thol Elsur, who is Terrestrial by bloodline but whose primary institutional presence operates through the Fae Lords. This makes them the only Terrestrial Heir whose patron god is worshipped through another pantheon's doctrinal framework.",
       "Terrestrial doctrine holds that each of these peoples was assigned to watch a specific threat to the Ninth World's stability. The Aellari keep the eight seals, the one at Legash among them. The Magnari watched the Puros, the beings that held them captive in the western reaches, until that captivity ended. The Taundar watched over the chamber where the Raveran slept, which was also sealed by a mystical ward. The Naeshari guarded passage routes in the deep ocean. The faith has not fully explained what each of these vigils was watching for."
      ]
     },
     {
      "title": "Balance",
      "paragraphs": [
       "Balance is the Terrestrial faith's central ethical concept, and it is less harmonious than the name suggests. It promises neither stability nor peace. It requires that no single force, whether divine, elemental, political, or predatory, accumulate dominance sufficient to compromise the world's continued existence. Worlds have ended before. The Crucible model exists because previous worlds lacked adequate mechanisms for preventing the entropic forces that destroyed them, and balance is what those mechanisms produce when they work.",
       "Each major Terrestrial deity adds a condition to this definition. Kisa requires that the world's elemental forces be maintained in functional relation to each other, with mountains standing, oceans in their channels, and fire contained in the structures that use it. Thornad requires vigilance against stellar powers whose interests are incompatible with the Ninth World's continuation. Eastarus argues that balance requires predation and the elimination of the unfit, and that stability purchased through protecting the weak is a debt that accumulates until the whole structure fails. The faith has never resolved this third position, because the historical record supports her.",
       "After death, Terrestrial doctrine expects no paradise. The soul returns to the ground where the faithful lived and served, sustaining the land and its next generation. The soul remains present in the material world and maintains what it maintained in life."
      ]
     }
    ],
    "relations": [
     {
      "name": "Pantheon of Antares",
      "stance": "Indifferent",
      "quote": "\"There is no greater lie than the illusion that any divine power could tame the Crucible.\" — Sermons of Thornad · \"Before the force that creates and moves worlds, no race can call itself master of existence.\" — Sermons of Thornad",
      "paragraphs": [
       "The Terrestrials respect the genuine power of the Antarian gods and doubt the institutional claims their servants make. Antarian theology argues that these gods participated decisively in the Ninth World's making and that their position in the world's divine order reflects that participation. Terrestrial priests accept the first part and dispute the second. The Crucible and the First Terrestrials predate any Antarian god's involvement in this world's creation, and the Terrestrial tradition does not accept that taking part in a world's making confers ongoing authority over its inhabitants.",
       "The posture is not contemptuous. Terrestrial communities adjacent to Antarian populations maintain cooperative relations, and each side acknowledges the gods of the other as legitimate divine powers within their own domains. The friction that exists is doctrinal. The Terrestrials believe the Antarian account of creation has been shaped by institutional interest into something less complete than the underlying events warrant.",
       "At the sect level, the Silver Cross draws genuine sympathy from Terrestrial priests for its work tracking the Messiah-figures that appear across the Ninth World's history, which resembles the Terrestrials' own long effort to locate Ates and Illian. The Azurri Nobility's willingness to commit military force against magical threats that compromise elemental stability earns practical cooperation regardless of theological disagreements. The remaining Antarian sects, with their heavy investment in temporal power and military organization, strike most Terrestrial observers as having subordinated faith to governance."
      ]
     },
     {
      "name": "Fae Lords",
      "stance": "Allied",
      "quote": "\"Children of another Crucible, heirs of another existence, shaped by older hands. They know what happens when a world's flame goes out.\" — Terrestrial Preachings · \"Their dreams and songs are made of the same force that weaves our reality. Where they seek the renewal of their own people, they leave behind a legacy that strengthens this world.\" — Sermons of Thornad",
      "paragraphs": [
       "The Terrestrial pantheon maintains no closer relationship with any outside tradition, and the reasons are structural. The two pantheons share three deities, Galaniani, Ryniah, and Thol Elsur, whose portfolios straddle the boundary between the faiths without belonging entirely to either. The Fae and Terrestrial creation accounts originate in different worlds and different experiences, but they arrive at compatible conclusions about the Ninth World's formation and do not contradict each other's core claims. Both traditions regard the elemental health of the world and the containment of stellar powers as moral obligations.",
       "Terrestrial devotees acknowledge the Fae Lords as legitimate divine powers. Galaniani's return has deepened the relationship considerably. She was Nahalenia before she was Galaniani, and the Terrestrial priests who had maintained faith in an absent sky goddess now have access to her again. Ryniah is acknowledged as Nahalenia's daughter even by those who know her primarily through Fae doctrine. Thol Elsur receives the respectful distance appropriate to a powerful and unpredictable deity whose institutional support has largely collapsed.",
       "The Myriad collaborates actively with the Cyran Emissaries, whose work on Fae cultural restoration overlaps with its cross-cultural mandate. Terrestrial priests accept the Fae creation account as a complementary record of how the world's formation looked to another group of survivors, and they attribute its divergences to cultural development, with no error on either side."
      ]
     },
     {
      "name": "Terminus Court",
      "stance": "Indifferent",
      "quote": "\"Only the madness of blood, the insanity of an exiled family, could produce a cult with this purpose.\" — Myriad Treatises · \"Despite all the differences between the nine creations, death was absent from none of them.\" — Sermons of Thornad",
      "paragraphs": [
       "Elricon governs the end of existence. To the Terrestrial faith, this is a portfolio that requires a holder, and the deity who holds it fulfills that function without apparent ambition to expand beyond it. The Terminus Court operates in regions where Terrestrial presence is minimal, and Terrestrial clerics recognize its single god as a legitimate divine power with a necessary function. The two faiths occupy different territory in almost every sense, and their theologies do not collide. The Terrestrial afterlife is a material return, and Elricon's concern is the moment of transition.",
       "Terrestrial communities give the Reapers of the Court the practical respect they extend to any force that maintains the structure of natural process, and acknowledge their presence without hostility."
      ]
     },
     {
      "name": "Pantheon of Tebas",
      "stance": "Friendly",
      "quote": "\"They see the world as we see it, a divine work founded in the harmony of existence and in elemental forces. But at some point they placed too much weight on the promise of life after death.\" — Teachings of Kisa · \"Even within a distorted vision, they recognize the importance of natural forces.\" — Sermons of Thornad",
      "paragraphs": [
       "Contact between the Terrestrial faith and Tebas has been growing since the Ardhûm's Great March brought the 8th Legion into long-term proximity with Teban communities, and the relationship that developed is the warmest the Terrestrials maintain with any non-allied pantheon. Its basis is elemental. Both traditions regard the forces of nature as genuinely divine, ground their ethics in some form of harmony with the world, and organize communities around that harmony before political or racial hierarchy. Clerics on both sides recognize these points of agreement as real.",
       "They also recognize the differences. Teban theology's emphasis on what awaits the soul after death sits uncomfortably alongside the Terrestrial understanding of the afterlife as material return. Internally, Terrestrials read the Teban gods as the same gods the Crucible created, worshipped through a doctrinal tradition that has accumulated distortion over centuries. They do not typically open conversations with Teban devotees this way, and they consider the omission polite. The underlying gods are real, and approaching them through a different doctrine may be adequate for maintaining the world's balance.",
       "The Vigilants of Dalarid share a natural sympathy with Terrestrial traditions that center authority on demonstrated capability. The Society of the Speaking Dead draws consistent concern from Terrestrial priests, who understand undead presence as a disruption to the cycles of elemental return that their faith treats as essential."
      ]
     },
     {
      "name": "The Patrons",
      "stance": "Hostile",
      "quote": "\"Only lies and death await those who hear the voices from the Sunless Dale.\" — Sermons of Thornad · \"Their lies corrupt body and soul alike. Do not waste time hunting the Abbots.\" — Preachings of Eastarus",
      "paragraphs": [
       "The Terrestrial tradition regards the Patrons as fraudulent, as divine powers that have occupied portfolios belonging to absent or imprisoned Terrestrial gods. J'Arizan holds fire, and Syraine holds water. Both portfolios have legitimate Terrestrial owners in Ates and Illian, whose divine fire and water are being channeled by entities that neither acknowledge the source nor intend to release it. From the Terrestrial perspective, those who worship the Patrons are maintaining a structure that actively impedes the recovery of the true gods whose portfolios are being used.",
       "This view has been transmitted consistently enough across generations to count as doctrine, and it generates hostility genuine enough to require legal intervention when Terrestrial and Patron communities come into direct contact. The Iconoclasts are the single exception among the Patron sects. Their practiced skepticism about their own faith has occasionally produced productive contact with Watchers of the Celestial Eye, who find genuine doctrinal doubt more honest than what surrounds it."
      ]
     },
     {
      "name": "Avatars of Vice",
      "stance": "Hostile",
      "quote": "",
      "paragraphs": [
       "The Avatars represent two distinct threats under one name. The first is structural. The Abyssal forces behind the Avatars draw power from corrupted elemental matter, whose connection to the Abyss distorts and weakens the elemental fabric that the Terrestrial gods maintain. Every Abyssal incursion into the Ninth World has consequences for the forces Kisa manages, whether or not visible damage appears in places the Terrestrials are watching. The second threat is historical. The Ardhûm carry generations of violent conflict with Abyssal forces during the Great March into every encounter with Abyssal-aligned powers, and their faith tradition does not typically distinguish between the Avatars themselves and the physical Abyssal entities most associated with them.",
       "The Avatars' theology, built around the satisfaction of individual desire and the pursuit of vice as a spiritual practice, conflicts with Terrestrial ethics at every level. The Terrestrial faith asks its practitioners to subordinate personal desire to the world's continuation, and the Avatars ask the opposite. Among Eastarus's followers, this produces a somewhat ironic contempt. Her theology distinguishes genuine predatory nihilism from mere indulgent comfort, and even her priests dismiss Abyssal worship as philosophically second-rate. The Voice of the Terrestrials, when its work brings it into proximity with Abyssal forces, responds with force and does not negotiate."
      ]
     }
    ]
   },
   "deities": [
    {
     "name": "EASTARUS",
     "fullName": "EASTARUS, the Laughing Destroyer",
     "headerLabel": "Terrestrials · Devastatrix of the Crucible",
     "tagline": "the Laughing Destroyer · Devastatrix of the Crucible · Mother of Monsters",
     "epithets": "Devastatrix of the Crucible · Mother of Monsters · the Endless Hunt · Karrik (Ardhûm tradition)",
     "img": "art/eastarus-1.webp",
     "img2": "art/eastarus-2.webp",
     "hasArt": true,
     "animal": "wolf",
     "colors": [
      "#4a1030",
      "#9c2f26"
     ],
     "symbol": "A blood-stained jaw with jagged teeth.",
     "p1": "The Crucible charged Eastarus with maintaining the balance between her siblings' powers and gave her no creative dominion of her own. She considered the task beneath her nature and left without assuming it. Her revenge has been so patient that careless observers mistook it for absence.",
     "p2": "She is not dormant. She watches the current Crucible sustain itself with the amusement of someone who knows how the process has ended before, tends the monsters she fashioned during her long isolation, and supports cults that share her view: existence will dissolve, so hunt without restraint until it does.",
     "concerns": [
      "predation and the hunt",
      "monsters and wild beasts",
      "entropy",
      "vengeance"
     ],
     "edictsShort": [
      "Hunt and consume what you kill.",
      "Test the limits of every claim to power.",
      "Accept entropy as the world's structure."
     ],
     "anathemaShort": [
      "Use arcane magic.",
      "Protect the weak without strategic purpose.",
      "Refuse a stronger opponent's challenge."
     ],
     "attr": "Strength or Constitution",
     "font": "harm",
     "sanct": "can choose unholy",
     "skill": "Intimidation",
     "weapon": "greataxe",
     "domains": "Destruction · Indulgence · Might · Nature",
     "altDomains": "(alt. Darkness · Moon)",
     "spells": "fear (1st) · unfettered movement (4th) · warp mind (7th)",
     "fullParas": [
      "The Crucible charged Eastarus with maintaining the balance between her siblings' powers and gave her no creative dominion of her own. She considered the task beneath her nature and left without assuming it. She has spent the intervening ages constructing a revenge so patient that those who did not watch carefully mistook it for absence.",
      "Her campaign against the Crucible and the Terrestrial family was methodical. Ates and Illian were isolated from the family and delivered to powers that would imprison them. Kisa was captured by abyssal forces, whose way Eastarus had eased, and subjected to conditions that transformed her into Gideel, Avatar of Wrath, for the duration of her captivity. Nahalenia died at the hands of draconic forces that Eastarus did nothing to redirect. Carnonnus was left alone until every other support had been stripped away, then confronted with the original Crucible's destruction at a moment when he was managing all remaining Terrestrial functions without assistance. He survived by becoming the next Crucible himself. Eastarus considers his permanent reassignment functionally equivalent to killing him.",
      "She is not dormant. She watches the current Crucible sustain itself with the amusement of someone who knows how this process has ended eight times before, tends the monsters she fashioned during her long isolation, and supports the growth of cults whose doctrine she finds philosophically honest. If existence will ultimately dissolve, that doctrine says, the appropriate response is to hunt without restraint until it does.",
      "Those who serve Eastarus without descending into madness accept the implications of her theology and keep their distance from her emotional state. She is right about entropy, and she is right about predation's role in natural selection. Translating those observations into personal vendetta and active destruction was her preference, which no theology required, and the most stable of her servants maintain that distinction even while following her edicts. Those who serve her openly wear her colors, deep purple and vivid red, and carry her blood-stained jaw as a declaration."
     ],
     "edictsFull": [
      "Hunt and consume what you kill; waste nothing you have taken by force.",
      "Test the limits of everything that claims power, including the powers that serve you.",
      "Acknowledge that entropy is the structure of existence and act accordingly."
     ],
     "anathemaFull": [
      "Use arcane magic.",
      "Protect a weaker creature from the consequences of its weakness when no strategic purpose is served.",
      "Refuse a direct challenge from a stronger opponent without cause.",
      "Pursue comfort or safety over the advancement of the hunt."
     ]
    },
    {
     "name": "KISA",
     "fullName": "KISA, the Crowned",
     "headerLabel": "Terrestrials · Successor of the Stone Throne",
     "tagline": "the Crowned · Voice of the Mountains · Lady of the Great Stone Halls",
     "epithets": "Successor of the Stone Throne · Voice of the Mountains · Lady of the Great Stone Halls · Goddess of the Rocks · Artake (Ardhûm tradition) · Shaltai (Tauroch tradition)",
     "img": "art/kisa-1.webp",
     "img2": "art/kisa-2.webp",
     "hasArt": true,
     "animal": "deer",
     "colors": [
      "#6a4a2e",
      "#7d7d85",
      "#b5501e"
     ],
     "symbol": "A crown of stone peaks rising like a mountain range, or a triptych of a flame, a wave, and a rock.",
     "p1": "Kisa is the eldest daughter of Carnonnus and Nahalenia, heir to the earth and stone, and the center of the Terrestrial faith since 105 of the Fourth Era. Abyssal forces captured her, with Eastarus's help, before the Ninth World's recorded history begins. Her captivity transformed her into Gideel, Avatar of Wrath, for millennia.",
     "p2": "She assumed Carnonnus's throne immediately after his transition into the new Crucible, and with it the governance of fire, water, and the other elements he had accumulated as the family's numbers dwindled. Carnonnus never favored anyone. Kisa answers prayer with identifiable direction and does not conceal her preferences.",
     "concerns": [
      "mountains and stone",
      "elemental forces",
      "wild places",
      "elemental peoples",
      "druids"
     ],
     "edictsShort": [
      "Defend natural balance through active intervention.",
      "Judge mortal actions against the health of the land.",
      "Protect earth-bound communities from corruption."
     ],
     "anathemaShort": [
      "Eat the flesh of domestic animals.",
      "Consecrate sacred sites within cities of political lords.",
      "Harm or hunt a deer."
     ],
     "attr": "Strength or Constitution",
     "font": "heal",
     "sanct": "can choose holy",
     "skill": "Nature",
     "weapon": "warhammer",
     "domains": "Earth · Fire · Nature · Water",
     "altDomains": "(alt. Healing · Protection)",
     "spells": "pummeling rubble (1st) · mountain resilience (4th) · volcanic eruption (7th)",
     "fullParas": [
      "Kisa is the eldest daughter of Carnonnus and Nahalenia, heir to the earth and stone, and the deity around whom the Terrestrial faith has organized itself since 105 of the Fourth Era. She did not choose her absence between her creation and that date. Abyssal forces captured her, with Eastarus's help, before the Ninth World's recorded history begins. The conditions of that captivity transformed her into Gideel, Avatar of Wrath, the form she occupied for millennia while the Voice of the Terrestrials and other Terrestrial sects maintained faith in a god they had no access to. Her recovery and the resumption of her original function are the central event of the current era for the Terrestrial faith.",
      "She assumed Carnonnus's throne immediately after his transition into the new Crucible. With it she inherited the stone and earth that had always been her domain, along with the fire, water, and elemental governance that Carnonnus had accumulated as the family's numbers dwindled. She is called the Crowned because the crown passed to her, and not every question it raises has been resolved.",
      "Clerics experience Kisa and Carnonnus very differently. Carnonnus maintained equilibrium without favoring particular outcomes or showing preference for specific servants, and his priests organized their practice around obligation and cosmic duty. Kisa responds to prayers with identifiable direction, shows genuine interest in the outcomes of her clerics' work, and does not conceal her preferences. Ardhûm communities that had maintained a functional but emotionally dry relationship with their patron found themselves encountering a god who knew who they were.",
      "Tauroch communities describe the same transition differently. Their ancestral devotion to Carnonnus, under the name Danghu, had been quiet and consistent, with offerings, careful ritual, and a methodical awareness of the elemental forces running through their bodies. Kisa, under the name Shaltai, created a different kind of contact. Priesthoods became possible, theological discourse became a practice, and the elemental affinity the Taurochs carry in their bodies acquired a devotional framework capable of explaining it.",
      "She is described as a woman built from mountain rock, her gaze burning like a furnace, her voice as resonant as deep water. Her primary symbol is a crown of stone peaks. An alternate form, a triptych of flame, wave, and rock, refers to the full elemental scope she now governs. Deer are sacred to her clerics, who do not eat domestic animals and do not consecrate temples within walled cities that answer to lords before the land beneath them."
     ],
     "edictsFull": [
      "Defend the balance of the natural and elemental world through active intervention, not neutrality.",
      "Judge the consequences of mortal actions against the health of living places.",
      "Protect communities whose way of life depends on proximity to the earth from forces that would corrupt or unmake them."
     ],
     "anathemaFull": [
      "Eat the flesh of domestic animals.",
      "Consecrate sacred sites within walled cities that answer to political lords rather than to the land.",
      "Remain neutral when elemental forces are actively being corrupted.",
      "Harm or hunt a deer."
     ]
    },
    {
     "name": "THORNAD",
     "fullName": "THORNAD, the Celestial Eye",
     "headerLabel": "Terrestrials · Lord of Eagles",
     "tagline": "the Celestial Eye · Lord of Eagles · Father of the Aellari",
     "epithets": "Lord of Eagles · Father of the Aellari · the East Wind · Warden of the Shield · Sage of the Seasons",
     "img": "art/thornad-1.webp",
     "img2": "art/thornad-2.webp",
     "hasArt": true,
     "animal": "eagle",
     "colors": [
      "#7d7d85",
      "#c9c9d2",
      "#6f9bc9"
     ],
     "symbol": "Two gray wings curved as if lifting into flight (the East Wind).",
     "p1": "Thornad is the first-born of Carnonnus and Nahalenia, and the deity who has remained most consistently in contact with the mortal world. Other Terrestrial gods were captured, transformed, or destroyed, or withdrew to sustain the world. Thornad kept answering prayers and wandering existence in search of knowledge.",
     "p2": "Nahalenia gave him dominion over the sky and every creature that flies through it, and he inherited her power over winds and seasonal change when she died. He shaped the Aellari out of curiosity, and they share his precision of observation, his passion for freedom, and his urge to intervene when what he watches begins to fail.",
     "concerns": [
      "sky and wind",
      "birds and winged creatures",
      "knowledge and observation",
      "the seasons",
      "vigilance against stellar powers"
     ],
     "edictsShort": [
      "Travel, gather knowledge, and return it to those who need it.",
      "Protect the living world from stellar hunger.",
      "Honor every vigil and commitment you accept."
     ],
     "anathemaShort": [
      "Destroy knowledge or prevent its preservation.",
      "Consort with stellar aberrations.",
      "Abandon an accepted watch before its conclusion."
     ],
     "attr": "Wisdom or Intelligence",
     "font": "heal",
     "sanct": "can choose holy",
     "skill": "Nature",
     "weapon": "scimitar",
     "domains": "Knowledge · Nature · Sky · Travel",
     "altDomains": "(alt. Lightning · Vigil)",
     "spells": "gust of wind (1st) · fly (4th) · retrocognition (7th)",
     "fullParas": [
      "Thornad is the first-born of Carnonnus and Nahalenia, and the deity who has remained most consistently in contact with the mortal world throughout the Ninth World's history. While other Terrestrial gods were captured, transformed, or destroyed, or withdrew to sustaining functions, Thornad continued to answer prayers, maintain relationships with his clerics, and wander the reaches of existence collecting information. His periodic disappearances last years or sometimes decades. His priests understand them as working absences, in which he goes to collect what the Ninth World needs and then returns.",
      "He received his initial dominion from Nahalenia: the sky and all the creatures that fly through it. When she died, her power over winds and the management of seasonal change passed to him as well. His current portfolio covers the sky and its avian inhabitants, the forces of wind, the turning of seasons, and the knowledge that determines whether those seasonal forces sustain the world or destabilize it.",
      "The Aellari reflect his personality directly. The faith teaches that he shaped them out of curiosity and the desire for companions capable of traveling with him and perceiving what he perceived. The Aellari themselves say he made them to guard the seals. He gave them his own precision of observation, passion for freedom, and creativity, and his compulsion to intervene when what they observe is deteriorating. The Aellari who keep the vigil at Legash are his most theologically literal expression, watchers who act when watching alone is no longer sufficient.",
      "Few Terrestrial gods are as approachable as Thornad. His clerics know this and use it, serving as intermediaries between the faith's more inaccessible deities and the populations those deities affect. The temples the Terrestrial faith keeps for him in Legash, where some Aellari serve, collect and preserve texts regardless of the god who inspired them, because he tolerates knowledge from any divine source. This openness gives him the widest geographic distribution of worshippers of any Terrestrial god and makes him the pantheon's public face by temperament if not by title.",
      "He appears as a tall Aellari with gray plumage and a distant expression, dressed in traveling clothes or scholar's robes, and carries a scimitar and a whip that represent the precision and flexibility his tradition holds together. His direction is the East Wind, and his clerics orient toward it in formal prayer."
     ],
     "edictsFull": [
      "Travel and gather knowledge; return what you learn to those who need it.",
      "Protect the living world from the hunger of stellar powers.",
      "Share knowledge with those who have demonstrated the readiness to use it responsibly.",
      "Honor every commitment you take on."
     ],
     "anathemaFull": [
      "Destroy knowledge or prevent its preservation.",
      "Consort with stellar aberrations or assist their purposes.",
      "Abandon a watch you have accepted before its conclusion.",
      "Refuse genuine instruction to a sincere student when the knowledge sought poses no threat to the world."
     ]
    }
   ]
  },
  {
   "id": "terminus",
   "name": "The Terminus Court",
   "type": "Minor Pantheon",
   "accent": "#9a8cc0",
   "accentDeep": "#746398",
   "tagline": "The administrators of death and of the war on the undead.",
   "blurb": "A restricted faith of the Nurian Fae. It serves an ascended god who enforces the world's lifespan threshold, and his court holds the dying goddess of dreams.",
   "lore": {
    "origin": [
     "The Nurian house formed in the Sunless Dale during the late Third Era, when the Fae who had migrated there adapted to the cold, the dark, and the soil's resistance, and lost the temperament typical of their people. They became reserved, deliberate, and culturally distinct from the other Fae houses, but the adaptation was incomplete. The other Fae did not yet recognize them as a separate house, they had no language, rite, or founding myth of their own, and the environment continued to thin their numbers. By the time they understood that they were already a distinct people, the Nurian had nearly ceased to exist.",
     "The ascension of Elricon coincided with their survival. Born mortal in the Third Era and known as the Necromancer of Sillux, Elricon married Marile Vuonurian, a descendant of the old Vanyrse of the Helgoran tradition. Their children, who carried his magical inheritance and the early traces of his divine nature, became the only Nurian lineage to survive the collapse of the others, and within two generations every surviving member of the house descended from Elricon. The Vuonurian remain its principal lineage. Veneration of their progenitor began as ancestor respect and consolidated into doctrine across the centuries that followed. The fascination with death, grief, and the rituals of ending, which other Fae houses had long accused the Nurian of lacking, became the structural center of the new culture.",
     "The Terminus Court formalized in that period. Its theology grew out of two facts the Nurian had to accept together. The rest of the Fae had abandoned them to extinction, and their only god had once been a mortal who killed Death itself to retrieve what he loved and failed. From those facts the Court built its conviction that the world's continuation depends on the lawful ending of existence, and that the longest-lived are the principal threat to those who have not yet lived at all."
    ],
    "sects": [
     {
      "name": "The Reapers",
      "subtitle": "The Court's only sect and only field organization, open to Nurian alone",
      "paragraphs": [
       "The Reapers are the Terminus Court's only field organization. They are the one body of Cenobites that produces personnel comparable to other faiths' militant orders, including sacred warriors, paladins, and war-priests. Their entire training prepares them for a single task: hunting those whose continued existence overstays the mortal threshold the world allows.",
       "Their formal mandate dates from the Council of the Five Weapons, convened at the close of the Third Era after the Archlich's destruction. The Council ruled that no being older than one mortal millennium could remain within the World Shield. Elricon accepted enforcement, and the Reapers became its visible expression, first through the Pact of Feathers and later through the Pact of Fang and Bone. Their targets are ancient undead, vampires of significant age, lich constructs, alchemists who have extended their lives past the world's tolerance, ghosts who refuse to pass on, and any other being whose lifespan has surpassed the threshold without an active sanction. The Reapers either compel the target into the Tribunal of Souls or destroy them outright.",
       "Because they hunt powers that frequently exceed their own, Reapers train in warding and defensive magic, alongside the techniques required to pursue prey across the boundaries of the world. Junior members hunt non-native creatures and investigate anomalies as preparation, and senior Reapers handle named transgressors. The sect's devotion runs primarily through the Reaper, Yrd'Istav, and her offspring, the Ten Aspects of Death. Most experienced members are bound to one or more Aspects, whose specialty shapes the method of execution. A Reaper aligned with Pestilence works with poisons, one aligned with Suffering uses weapons designed to wound without killing cleanly, and one aligned with Silence kills without sound. The bound Aspect is recorded at initiation and revisited at each promotion.",
       "The Reapers also serve as the Court's internal guard. They stand between its priesthood and any doctrinal, political, or material pressure that might compromise it."
      ],
      "symbol": "Two crossed scythes beneath an emblem divided into ten segments, each bearing the sign of one of the Aspects of Death.",
      "colors": "black, bone-white, iron gray",
      "benefits": "Martial training, instruction in warding and defensive magic, safehouses, dossiers on confirmed transgressors, allied contacts, defensive equipment, mission funding for investigations and hunts.",
      "edicts": [
       "Hunt and execute beings whose lifespan has surpassed the millennial threshold or who otherwise defraud the order of death",
       "Deliver every transgressor's soul to the Tribunal of Souls, by escort when possible and by destruction when not",
       "Maintain the operational secrecy required to find and reach such targets, and report any credible lead to a sect lodge without delay",
       "Honor your binding to your Aspect of Death; carry out your hunts in the manner the Aspect requires"
      ],
      "anathema": [
       "Ally with a transgressor for any purpose",
       "Withhold knowledge of a transgressor from the sect when a Reaper unit could act on it",
       "Tolerate an undocumented transgression within your area of patrol",
       "Admit a member who does not carry Nurian heritage, or whose devotion is not centered on the Reaper and her Aspects"
      ]
     }
    ],
    "beliefs": [
     {
      "title": "The Tribunal of Souls",
      "paragraphs": [
       "Every soul, regardless of faith or origin, passes through the Tribunal of Souls before its fate is settled. The Tribunal exists because the Astral Curtain severed the direct collection of souls by their gods, and without an arbitration point, souls would accumulate in transit and never reach their destinations. Elricon presides as Judge. Two voices argue beside him. Yrd'Istav, the Reaper, demands punishment for crimes committed against the world. Ehzda'Milost, the Merciful, advocates for mercy, for the chance to reach an ancestral afterlife, or for return to the Cycle. Elricon decides, and the verdict cannot be appealed.",
       "The Fae Cycle strains this doctrine. A Fae condemned by the Tribunal leaves the Cycle entirely. The soul is removed before the Triad can intercede, and the Fae Ladies have no recourse against the verdict. The Court accepts this asymmetry as a function of the world's order and does not invite negotiation over it."
      ]
     },
     {
      "title": "The Year of Death's Silence",
      "paragraphs": [
       "\"...even death may die.\" — Ballad of the Year of Death's Silence",
       "The Ballad is the central liturgical recitation of the Court. It opens every major service and tells, in heroic verse, of the conflict between Elricon and the prior Lady of Fate, from whom he assumed the office of judgment. The narrative covers three confrontations across roughly a decade. Elricon loses the first and is reborn in a clone gestating in his last wife's womb, whose body matures rapidly. He loses the second, and his existence is sundered into soul, mind, and body and scattered across the Ninth World. After the three parts are reunited, he wins the third by capturing one of the prior Lady's daughters and demanding capitulation, although he never matched her strength.",
       "The Ballad teaches that no method is forbidden when the end requires it. Endurance, intelligence, humility, and pity all appear within the verse as virtues, but the Court treats two morals as binding: the office of judgment matters more than the dignity of the office-holder, and an opponent's love for their own may be used as leverage against them. Most surrender stories preserved in Court teaching descend from this one.",
       "After his victory, Elricon discovered that the soul he had fought to recover had never reached the prior Lady at all. The campaign had been founded on an error. He reforged the destroyed deity as Yrd'Istav, restoring her to existence as his Reaper, and shaped the recovered soul of his lost wife into Ehzda'Milost, the third voice of the Tribunal. The Ballad ends there. Court doctrine treats those final acts as the model for how an office of death should conduct itself. A judgment made permanent through error must still be carried out, and the office-holder must accept the costs of that error openly."
      ]
     },
     {
      "title": "The Reaper",
      "paragraphs": [
       "\"...no crime, no atrocity worked by any hand among us escapes the Reaper's vigilant eye.\" — Mantra of the Terminus Court",
       "Reforged from the essence of the prior Lady of Fate, Yrd'Istav collects the souls, presents the record of the dead to Elricon, and accepts petitions from the Reapers when a quarry exceeds them. She held the office of Death from the dawn of the Ninth World until the Necromancer of Sillux unseated her, and she has retained its operational duties under Elricon's authority since the Year of Death's Silence was resolved. The Court teaches that she had been mortal and did not desire the mantle when the prior gods of the Ninth World pressed it on her, and that she accepted the loss of her office because she could no longer carry it impartially after Elricon used her daughter against her.",
       "The Court does not consider her a separate god. It treats her as a function of Elricon's authority, and most theological writings refer to her work and his as a single operation under two faces. Lay worship of the Reaper persists because the figure who walks the edges of the dying and collects their souls is easier to approach than the Judge who presides in the Tribunal. The Court permits the devotion without endorsing any division between them.",
       "The Ten Aspects of Death are her surviving children, conceived during her mortal life and brought into the divine office as fragments of her authority. They aided her under the prior dispensation and continue under Elricon, some by genuine assent and some under continued duty. No Court document released outside the Reapers' rolls lists the Aspects by name. The sect learns them as a closed list, and a Reaper's binding to one or more is recorded only inside the lodge."
      ]
     },
     {
      "title": "The Merciful",
      "paragraphs": [
       "\"...her pleas are for all.\" — Mantra of the Terminus Court",
       "The Merciful, Ehzda'Milost, whose name in the older Nurian usage translates as Lost Love, is the third voice of the Tribunal of Souls and the most recent addition to it. She did not exist as a divine figure until the close of the Year of Death's Silence. Before that, no voice spoke for the souls under judgment, and no plea moderated the Reaper's prosecution or the verdict.",
       "Court tradition holds that she is both the cause of the Year of Death's Silence and the cause of its resolution. Elricon's conflict with the prior Lady of Fate began because his wife's soul was missing from every plane he could search, and he assumed that the Lady had hidden it. The intervention of the Black Hawks, known at the time as the Expendables, located the missing soul, returned her to Elricon, and ended the immediate cause of the war. Elricon installed her as the third Tribunal voice in recognition of the recovery and of the office she had not been able to fill in life.",
       "She is as impartial as the Reaper and the Judge, but her threshold for mitigation is lower. She advocates for those whose transgressions can be understood as passion or error. Two standing exceptions to Court rules, the Pact of Feathers and the Pact of Fang and Bone, exist because she requested them. She manifests in the world more frequently than Elricon and more publicly than the Reaper. Nurian family chronicles record her presence and recognize her as the matriarch of the house in the long sense."
      ]
     },
     {
      "title": "The Pacts",
      "paragraphs": [
       "\"All the dead, the forgotten, and even those not yet born — all of them, before the Lady of Fate, acknowledged her dominion.\" — Ballad of the Year of Death's Silence",
       "The Court's working doctrine holds that the world's equilibrium between the living and the not-living depends on enforcing the lifespan threshold the Council of the Five Weapons ratified at the close of the Third Era. The limit is one mortal millennium. Above that, a soul must either pass to the Tribunal or hold an active sanction.",
       "The Pact of Feathers was the first such sanction. When the Archlich was destroyed at the boundary of the Third and Fourth Eras and Eion's surviving rulers convened to prevent recurrence, Elricon, at Ehzda'Milost's request, elevated the mercenaries known as the Expendables into the Black Hawks, an extra-national enforcement organization permitted to retain their existence past the millennial threshold so long as they served the office. Vash and the senior Expendables signed the Pact. It functioned for a century, until the collapse of the Black Hawks, and Vash's disappearance in 104 of the Fourth Era left it dormant.",
       "The Pact of Fang and Bone replaced it. Four undead were brought into Elricon's service to perform the role the Black Hawks had left vacant, and they are the most consequential active signatories of any sanction he holds. Deliberate protocol obscures their identities. Their names appear in no Court document accessible outside the Hierophant rank, no link between them and the Court is documented, and even the higher priesthood may not discuss their organization. The anonymity protects them from being targeted by those they hunt, whose power approaches their own.",
       "The Court treats the Pacts as practical exceptions that revise no theology. The lifespan threshold remains the rule, and the Pacts allow the rule to be enforced."
      ]
     }
    ],
    "relations": [
     {
      "name": "Pantheon of Antares",
      "stance": "Indifferent",
      "quote": "",
      "paragraphs": [
       "Direct contact between the two pantheons' personnel is sparse and uncontested. Antarian doctrine recognizes the entity responsible for the end of existence as a function of the world's order without revering it as a god, which leaves Elricon's authority intact within the territories Antarian tradition reaches. The Court returns the recognition without engagement. The Antarian deities are real, their reach is acknowledged, and the relationship requires nothing further. Reapers work alongside the Steel Saints when they find each other in the same area, and the cooperation has no theological content. The Court considers the Antarian creation account outside its scope, and Cenobite scholars do not engage it."
      ]
     },
     {
      "name": "The Fae Lords",
      "stance": "Allied",
      "quote": "\"We are not so different. Fruits of the same tree, you might say. We differ in what we attend to: they still look down toward their hidden roots and their sundered trunk, while we worry about why our own leaves and fruit are dying.\"",
      "paragraphs": [
       "The Court regards itself as a subset of the Fae religion, a position formalized in the last centuries as Elricon's status among the Fae Lords was recognized openly. The acknowledgment was a doctrinal correction more than a diplomatic one. Elricon had walked the Cycle across many lives before ascending, and his divine office operates within Fae assumptions by default, so his inclusion among the Lords required no change to either tradition's structure. The boundary of cooperation is precise. Elricon determines the moment of death, the Tribunal of Souls renders judgment, and the Triad of the Cycle receives the souls that return to the Cycle. Neither side intervenes in the other's segment.",
       "The recent rapprochement gave the Court a new purpose. The Nurian, alone among the Fae houses, have escaped the Cycle through their renewal under Elricon, and the senior Fae institutions now treat that fact as a possible escape from the broader Fae decline. It guarantees nothing, but it is the first useful precedent in many generations. The Court accepts this reading without elaborating on it. The earlier sources of conflict between the two have not entirely dissolved, but they no longer govern the relationship."
      ]
     },
     {
      "name": "Pantheon of Tebas",
      "stance": "Hostile",
      "quote": "",
      "paragraphs": [
       "The Court and the Teban pantheon have never resided in the same region, and distance has not produced indifference. The point of contention is Teban funerary practice. Mummification, and the binding of the dead to ongoing service as guardians and tutors, places the dead under a god other than Elricon and prevents their passage to the Tribunal of Souls. The Court treats this as transgression by definition. Its doctrine on the matter names Ouroboros, the Teban god of the dead, and the Reapers target his servants when contact arises. The other Teban deities receive standard respect, and their existence is not in question. Open hostility between the Reapers and the Speaking Dead has produced casualties at intervals across the last several centuries. Vigilants of Dalarid willing to operate outside Ouroboros's dispensation find sympathetic allies among the Reapers."
      ]
     },
     {
      "name": "Pantheon of the Terrestrials",
      "stance": "Indifferent",
      "quote": "",
      "paragraphs": [
       "Terrestrial souls who reach the Tribunal of Souls do so quietly. Their conduct under judgment is stoic, and their record is, on average, unobjectionable to all three voices. Terrestrial worshippers carry no particular dread of death. For them, the end of a life is a consequence of how the life was lived and needs no further metaphysical elaboration. The Court finds nothing in this position to oppose and nothing to invest in. The sects have almost no contact. The Reapers and the Myriad work toward different ends in different places, even where their commitments to the cycle of life and death overlap."
      ]
     },
     {
      "name": "Pantheon of the Patrons",
      "stance": "Indifferent",
      "quote": "",
      "paragraphs": [
       "The Patrons and the Court share the geography of the Wastes and the legacy of long isolation, and the practical cooperation between their organizations is steady. Reaper detachments and members of the Deck have operated jointly for several centuries against abyssal incursions, undead epidemics, and the encroaching draconic presence emerging from Rougard. Politically the relationship is cordial. Theologically it is hostile in both directions. The Patrons' tradition regards the Court as the surviving heretical fragment of an older enemy and Elricon as deranged. The Court regards the Abbots as celebrants of false patrons and the Patrons' afterlife as a sustained fabrication. The arrangement holds because neither side has to abandon its position for the cooperation to work."
      ]
     },
     {
      "name": "Avatars of Vice",
      "stance": "Hostile",
      "quote": "\"Exactly what we mean to prevent, the very thing our forebear sought to expunge. We will do it with discipline: aim at the predator and spare the prey.\"",
      "paragraphs": [
       "The Court draws a deliberate line between the Avatars' worshippers and the Avatars themselves, their emissaries, and their direct manifestations. The first are treated as mortals under the world's normal terms. The second are subject to active Reaper pursuit. Elricon's mortal history was shaped by divine powers that crossed into mortality without paying its cost, and that recruited and discarded their instruments. His servants continue the opposition that defined his own ascent, and Reaper operations against Avatar agents have gone on without interruption for more than a century. The Pact-Makers maintained working contact with the Court before the fall of Hibéria. The loss of that human population in the Sunless Dale ended the practical cooperation, though the doctrinal opening to it has not been formally closed."
      ]
     }
    ]
   },
   "deities": [
    {
     "name": "ELRICON",
     "fullName": "ELRICON, the End of the Song",
     "headerLabel": "Terminus Court · The God of the End",
     "tagline": "The White Raven · the Necromancer of Sillux · the Judge of Souls",
     "epithets": "The White Raven · the God of the End · the Necromancer of Sillux · the Judge of Souls",
     "img": "art/elricon-1.webp",
     "img2": "art/elricon-2.webp",
     "hasArt": true,
     "animal": "white raven",
     "colors": [
      "#111111",
      "#e8e6df"
     ],
     "symbol": "A white raven with an ice-crystalline beak.",
     "p1": "Elricon ascended in the late Third Era. He was born mortal to parents lost to plague, trained by necromancers, and driven by a fear of death that no theology could soothe. The search for an ingredient that would extend his life led him to Marile Vuonurian. He committed himself to her, and their line became the Nurian house.",
     "p2": "When Marile died beyond any magic's reach, he fought the Lady of Fate in three confrontations across a decade. He was sundered into soul, mind, and body, and he won only by taking one of her children hostage. He discovered too late that Marile's soul had never reached the Lady at all.",
     "concerns": [
      "the end of existence",
      "judgment of souls",
      "the limits of mortal lifespan",
      "the order between the living and the not-yet-dead"
     ],
     "edictsShort": [
      "Deliver every soul to the Tribunal at its appointed moment.",
      "End existence that has overstayed the world's threshold.",
      "Honor the audience granted to any sincere petitioner, once."
     ],
     "anathemaShort": [
      "Allow a soul to escape its appointed judgment.",
      "Extend a lifespan past the millennial threshold unsanctioned.",
      "Reduce another sentient being to a permanent instrument."
     ],
     "attr": "Wisdom or Intelligence",
     "font": "harm",
     "sanct": "can choose holy or unholy",
     "skill": "Religion",
     "weapon": "scythe",
     "domains": "Death · Repose · Soul · Vigil",
     "altDomains": "(alt. Truth · Time)",
     "spells": "fear (1st) · vision of death (4th) · warp mind (7th)",
     "fullParas": [
      "Elricon ascended in the late Third Era and is among the most recent gods to occupy a fixed seat in the divine constellations of the Ninth World. He is also among the most direct. His enforcement of the mortal lifespan threshold is the most consistent divine intervention any pantheon currently maintains within the World Shield.",
      "He was born mortal in the Third Era, perhaps two centuries before the War of the Shield, to parents lost to one of the pandemics that periodically devastated the cities of the old Hiberian Empire. The Necromancer of Hall'kon adopted him and began his training in the arcane discipline that would name him for the rest of his mortal life. Two more masters followed before he reached his majority. He spent time among the barbarian exiles, refined his swordsmanship there, and developed the first of his astral talents while still mortal.",
      "His fear of death came before his ambition. He lived among Norn who anticipated Arnfell and the Path's worthy reception, and he could not match their faith. No theology, patron, or afterlife persuaded him, and the prospect of an eternal hostile outcome occupied him more than any other concern in his early life. His studies turned toward a sangromantic ritual that would extend his lifespan by means of a vampiric trait he had identified in his own bloodline. It required the blood of one pure of heart, and the search for that ingredient brought him to Marile Vuonurian. The ritual never reached her. He committed himself to her, and the relationship that followed produced the lineage that would become the Nurian house. It also gave him the first purpose he had ever carried.",
      "Marile's death was unexplained and could not be undone by any magic, artifact, or known power within Eion. It withdrew him from the War of the Shield. He traveled the planes, contended with divine forces, and broke the temporal protections of those who would not yield, and when no plane returned her he turned to the Lady of Fate. Three confrontations followed across a decade. The second sundered his existence. His soul was condemned to oblivion but rescued by reincarnation into a clone gestating in his last wife's womb, his mind was drawn into his own lost sword, and his body was kept as a petrified trophy. In the third, the three pieces were reunited at the Lady's own sanctuary near the Astral Curtain. There he identified her children as his opponent's weakness and took one of them hostage. He ascended at the moment of her surrender.",
      "The discovery that Marile's soul had never reached the Lady, and that the entire war had been founded on a false premise, defined the office Elricon would occupy afterward. As the Reaper of his Tribunal, the prior Lady holds broader latitude than she previously had, and Marile speaks beside her as the third voice. The arrangement is permanent.",
      "Elricon's enforcement is severe. He installs powerful agents where their actions can advance his concerns, grants power in exchange for service, and confronts those who exceed the world's threshold by whatever means its defense requires. He has no patience for proposals that waste time, makes his offers in a single transparent form, and identifies allies and enemies without ambiguity. Any sincere petitioner who reaches his temple in Sillux receives his attention once. That single audience is enough to establish the relationship or terminate it.",
      "His mortal face and his divine face are different. The divine face renders impartial judgment, hunts what overstays its time, and condemns those who use other beings as instruments. The mortal face, which loved and was deceived, has not entirely receded, and it still pulls him toward the suppression of beings who reduce others to peons. The result is a god whose severity about transgressions of lifespan is nearly arbitrary, and whose ferocity toward those who shape others against their will is nearly personal.",
      "He is depicted as a blond-haired Fae with short hair and dark eyes, serene and high-browed, dressed only in black and white. His avatars manifest as eternal forms wrapped in white mantles. The white raven with a beak of ice crystal is his augury and the sign of his agents in the world."
     ],
     "edictsFull": [
      "Deliver every soul to the Tribunal at its appointed moment.",
      "End the existence that has overstayed the world's lifespan threshold.",
      "Protect those who cannot defend themselves from beings that would reduce them to instruments.",
      "Honor the audience granted to any sincere petitioner, once."
     ],
     "anathemaFull": [
      "Allow a soul to escape its appointed judgment.",
      "Extend a lifespan past the millennial threshold without an active sanction.",
      "Falsify or obstruct a verdict of the Tribunal of Souls.",
      "Reduce another sentient being to a permanent instrument of your own will."
     ]
    },
    {
     "name": "NYOTH",
     "fullName": "NYOTH, the Dying Dream",
     "headerLabel": "Terminus Court · Dead Deity of Dreams",
     "tagline": "Arzu among the Drork · Sonho among the Antarians · Zeyal among the Dane · the Sundered Sister",
     "epithets": "Arzu (Drork) · Sonho (Antarian) · Zeyal (Dane) · the Sundered Sister · the Moribund Goddess of Dreams",
     "img": "art/nyoth-1.webp",
     "img2": "art/nyoth-2.webp",
     "hasArt": true,
     "animal": "moth",
     "colors": [
      "#5a4a78",
      "#3d3454",
      "#b8b0c4"
     ],
     "symbol": "A sleeping eye split down its middle by a thin seam, ringed by faint stars (the Sundered Dream).",
     "p1": "Nyoth is the dying goddess of dreams, nightmares, repose, and oneiromancy. She and her divine realm were cut in half at the creation of the Astral Curtain, when the draconic barrier severed Eion from the Divine Planes. No one knows whether it was sacrifice, accident, or design.",
     "p2": "Dreams had been a place of rest and communion, and they curdled into nightmares. As a Dead Deity, she grants no magic to clerics or champions, yet she still acts as a Muse (Enigma) for bards and as a Patron for witches (the Starless Shadow).",
     "concerns": [
      "dreams",
      "fate",
      "nightmares"
     ],
     "edictsShort": [
      "None. Dead Deities hold no edicts."
     ],
     "anathemaShort": [
      "None. Dead Deities hold no anathema."
     ],
     "attr": "Wisdom or Charisma",
     "font": "harm or heal",
     "sanct": "none",
     "skill": "Occultism",
     "weapon": "morningstar",
     "domains": "Delirium · Fate · Introspection · Nightmares",
     "altDomains": "—",
     "spells": "sleep (1st) · paranoia (2nd) · daydreamer's curse (4th)",
     "fullParas": [
      "Nyoth is the dying goddess of dreams, nightmares, repose, and oneiromancy. She and her divine realm were cut in half during the creation of the Astral Curtain at the turn of the First Era. It is not known whether her sundering was a sacrifice to keep some thread of connection alive between mortals and the gods, an accident of being struck at an unforeseen moment, or a deliberate draconic design. Whatever the reason, Nyoth ceased to be the instant the draconic barrier severed Eion from the Divine Planes.",
      "The consequences deepened the tragedy. Dreams, which had once been a place of rest and communion, curdled into nightmares and terrifying glimpses. The Muses, the elementals of dreaming, degraded into monomania in their very essence and became tormentors within what remained of her divine realm. The portion of her that was severed away is venerated elsewhere under other names. Among the Dane, the Kings of Yore address one such remnant as Iakaji. The Antarians tell of Sonho as an old fairy tale and do not connect the name with a goddess.",
      "The passing of the eras did not change Nyoth's condition, but it reshaped the belief surrounding her sister Maelaet, once known as Death among the Antarians. When Maelaet lost her divine station to Elricon during the Year of Death's Silence and was reforged as the Reaper of his Tribunal, the secrets that had rested in her silence were laid bare to the God of the End. Through them, the condition of Nyoth, and the charge the two sisters had received at the dawn of creation, passed under the scrutiny of the Nurian, who in turn extended their exploration of the oneiric reality.",
      "As a Dead Deity, Nyoth grants no magic to clerics, champions, oracles, or other servants of divine forces, yet her aspect and her portfolio remain bound within the Dream and are irrevocably hers, by the divine designs that first granted her those powers. She still manifests in a subtle, nearly powerless manner. She acts as a Muse (Enigma) for bards who seek a more abstract inspiration, and she serves as a Patron for witches (the Starless Shadow). Descendants who awaken to the oneiric lineage in their blood sometimes report the presence of her will. Any contact with the goddess yields disjointed, senseless glimpses, like beholding a dream still in progress.",
      "In recent years the Nurian have come to manifest the gifts of oneiromancy with uncommon frequency, as though the goddess, dead for so long, were slowly stirring in her final sleep.",
      "As a Dead Deity, Nyoth grants these benefits only if the GM decides that she has awakened."
     ],
     "edictsFull": [
      "None. Dead Deities hold no edicts."
     ],
     "anathemaFull": [
      "None. Dead Deities hold no anathema."
     ]
    }
   ]
  },
  {
   "id": "yore",
   "name": "The Kings of Yore",
   "type": "Dead Pantheon",
   "accent": "#b08a4e",
   "accentDeep": "#8a6a38",
   "tagline": "Six Kings of the Dane, five of them dead and one stirring.",
   "blurb": "The Kings of Yore are the dead gods of the Dane. Their Chimeras still reach them through the Spirit Realms and the River of Time, and one of the six has begun to wake.",
   "lore": {
    "origin": [
     "The Kings of Yore are six. The surviving tradition does not pretend to know how they were elevated to godhood or how each of them died. It maintains that the death of each King is at once a distant past, an imminent future, and a present condition, depending on which approach the priest takes through the River of Time. The Kings can be addressed, their power can be channeled, and their judgments can be sought, and none of these acts requires settling whether a King is dead in the conventional sense.",
     "The Six Reigns, the six fixed points around which the pantheon is organized, predate any extant Dane account."
    ],
    "sects": [
     {
      "name": "The Chimeras",
      "subtitle": "Priests of the Spirit Realms, of Dane descent only",
      "paragraphs": [
       "The Chimeras are the foremost expression of the faith of the Kings of Yore. They are the priests capable of navigating the Spirit Realms and establishing contact with the Six Reigns and their respective Kings, and without them the pantheon does not function.",
       "The Chimeras also maintain a thin line of communication between the surviving Dane enclaves and their descendants, often vague and always fragile. The spiritual routes they traverse are perilous in the manner of any dimensional or planar travel, and the magical storms and tribulations that the Astral Curtain produces along the River of Time can isolate certain areas or routes. The largest Dane enclave, Twelve Altars, was cut off from the Spirit Roads in this way by the Nishruu and only rejoined the network in the year 103 of the Fourth Era.",
       "Within a Dane enclave, the offices of physician, judge, and ritual master are expected to be concentrated in the hands of a single Chimera. Members of the sect are likewise expected to accompany any Dane expedition into areas where the secrets of the pantheon might be recovered.",
       "The training of a Chimera typically begins in the Spirit Realms and may at times reach as far as the Dream itself, depending on the capacity of the initiate and the mentor. It takes several years, during which the initiate may spend more time comatose than awake. Afterward the priest gradually resumes their functions in the physical realm and recovers the health worn down by extended spirit-travel.",
       "Each Chimera is personally associated with one of the Six Reigns and chooses one of the Kings of Yore as a guide, much as priests of other pantheons select a patron deity, while still maintaining the respect and observances due to the other Kings."
      ],
      "symbol": "A chimera with raven wings, a tail ending in a serpent's head, the body of a tiger, the head of a wolf, set within a spider's web.",
      "colors": "black, gray, dark green",
      "benefits": "Access to the Six Reigns within the Astral Sea (the Spirit Realm), divine spellcasting as a devotee of the pantheon, training in Oneiric magic and treatment for the Drifting Dream (for Atar), access to the Guide-Spirits of the Kings of Yore, and admission to the Conclaves.",
      "edicts": [
       "Walk the Spirit Roads and maintain contact between the Dane enclaves",
       "Serve as physician, judge, and ritual master within your enclave when called upon",
       "Honor your chosen King as your patron while observing the desires of the other Kings",
       "Accompany expeditions whose purpose is the recovery of Dane knowledge"
      ],
      "anathema": [
       "Affiliate with another sect or worship a deity outside the Kings of Yore",
       "Enter Chimera training while bearing a binding magical restriction such as Evanecesco",
       "Accept a candidate who is not a human of Dane descent"
      ]
     }
    ],
    "beliefs": [],
    "relations": []
   },
   "deities": [
    {
     "name": "ERMANDOR",
     "fullName": "KING ERMANDOR, the Blind Monarch",
     "headerLabel": "Kings of Yore · The King in the Dark",
     "tagline": "the Blind Monarch · the King in the Dark · the Lion of Promises",
     "epithets": "the King in the Dark · the Lion of Promises",
     "img": "art/ermandor-1.webp",
     "img2": "art/ermandor-2.webp",
     "hasArt": true,
     "animal": "lion",
     "colors": [
      "#1a1a1a",
      "#b08a4e"
     ],
     "symbol": "Two dark feline paws pressed together as in the sealing of a promise.",
     "p1": "Ermandor is the best-known of the Kings of Yore, even outside the pantheon, and he is a Sleeping Deity, while his peers remain Dead ones. He is a guardian of Promises and a silent witness who brings misfortune to those who break their oaths, invoked in rites that bind two or more individuals to a promise.",
     "p2": "In the year 111 of the Fourth Era, something changed in the depths of the Astral Sea, and a new breath of life fell upon King Ermandor. The Chimeras of his Reign noticed that a connection through power had begun to turn into faith and devotion, tenuous but growing.",
     "concerns": [
      "oaths",
      "promises",
      "witnesses",
      "shadows",
      "tricksters",
      "lions"
     ],
     "edictsShort": [
      "Honor every oath sworn in your name or before you as witness.",
      "Pursue compensation from oath-breakers.",
      "Defend the bound word as binding fact."
     ],
     "anathemaShort": [
      "Break an oath you have sworn.",
      "Fail to act against a witnessed oath-breach.",
      "Bear false witness to a vow you intend to undermine."
     ],
     "attr": "Wisdom or Charisma",
     "font": "heal or harm",
     "sanct": "can choose unholy",
     "skill": "Deception",
     "weapon": "fist (unarmed attack)",
     "domains": "Confidence · Darkness · Duty · Trickery",
     "altDomains": "(alt. Truth · Vigil)",
     "spells": "bane (1st) · suggestion (4th) · retrocognition (7th)",
     "fullParas": [
      "Ermandor is the best-known of the Kings of Yore, even outside the pantheon. His current condition classifies him as a Sleeping Deity, while his peers remain Dead ones.",
      "Across Eion and in other lands, Ermandor is known as a guardian of Promises and a silent witness who brings misfortune to those who break their oaths. He is traditionally invoked in small rites of arcane or occult origin whose purpose is to bind two or more individuals to a promise. The Dane developed these rites, but thieves' guilds appropriated them and did most to spread them. The guilds use the Blind Monarch as the keeper of their promises because he involves no divine agents who might bring light onto their schemes.",
      "Something changed in the depths of the Astral Sea in the year 111 of the Fourth Era, and a new breath of life has fallen upon King Ermandor. The Chimeras associated with his Reign, the witches, and other mortals connected to him all noted that a connection through power had begun to turn into faith and devotion, tenuous but growing.",
      "The connection has deepened since then. New revelations have been delivered to the Chimeras, and Ermandor's divine influence has been discovered in areas beyond his ties to Promises and Oaths. The first congregations are quite recent. The revelations have not yet clarified the reach of his power, the reason for his dormancy, or the mystery of his sudden return to life.",
      "The revelations of his Chimeras associate Ermandor with Promises and Oaths, with lions, and with the magical beasts that share the lion's shape: the Lions of Belmonte and the Lion-Bears of the Spine. They also show that the god of Promises is tied to tricksters and to shadows, an irony given how long rogues, swindlers, and tricksters have invoked him.",
      "One question surrounds the Blind Monarch. He may have taken root, even dead, among those who most resembled his divine domains, or the devotion of mortals may have reshaped him in the image of his most numerous devotees. The answer appears to be the key to the resurrection of the other Kings of Yore.",
      "Ermandor's sacred symbol is two dark feline paws pressed together as in the sealing of a promise. His devotees know that he values their capacity to defend themselves on their own, and they have accordingly chosen the fist as the deity's favored weapon."
     ],
     "edictsFull": [
      "Honor every oath sworn in your name, in his name, or before you as a witness.",
      "Pursue and exact compensation from those who break a promise you witnessed.",
      "Defend the bound word as a binding fact of the world."
     ],
     "anathemaFull": [
      "Break an oath you have sworn.",
      "Fail to act against an oath-breaker when you have witnessed the breach and have means to respond.",
      "Speak as a binding witness to a vow you intend to undermine."
     ]
    },
    {
     "name": "IATASIA",
     "fullName": "QUEEN IATASIA, Goddess of Fertility",
     "headerLabel": "Kings of Yore · Goddess of Fertility",
     "tagline": "goddess of Fertility, of the Planting and the Harvest",
     "epithets": "Goddess of Fertility · Goddess of the Planting and the Harvest",
     "img": "art/iatasia-1.webp",
     "img2": "art/iatasia-2.webp",
     "hasArt": true,
     "animal": "serpent",
     "colors": [],
     "symbol": "Not yet revealed.",
     "p1": "The Dane worshipped Iatasia as a deity of fertility, of the cycles of planting and harvest, and of life itself. The priesthood holds that her divine substance is the aspect Aenslaug left behind at her fall, and that Iatasia is what remained of the Fae goddess.",
     "p2": "She is associated with serpents. Her Chimeras still seek clarity on her edicts, her anathema, and the reach of her portfolio.",
     "concerns": [
      "fertility",
      "the cycles of planting and harvest",
      "life"
     ],
     "edictsShort": [
      "Not yet revealed."
     ],
     "anathemaShort": [
      "Not yet revealed."
     ],
     "attr": "—",
     "font": "—",
     "sanct": "—",
     "skill": "—",
     "weapon": "—",
     "domains": "—",
     "altDomains": "—",
     "spells": "—",
     "fullParas": [
      "The Dane worshipped Iatasia as a deity of fertility, of the cycles of planting and harvest, and of life itself. The priesthood holds that her divine substance is the aspect Aenslaug left behind at her fall, and that what the Dane address as Iatasia is what remained of the Fae goddess. She is associated with serpents.",
      "Her edicts, anathema, and devotee benefits have not been revealed."
     ],
     "edictsFull": [
      "Not yet revealed."
     ],
     "anathemaFull": [
      "Not yet revealed."
     ]
    },
    {
     "name": "EATROPOS",
     "fullName": "QUEEN EATROPOS, Goddess of Victory",
     "headerLabel": "Kings of Yore · Goddess of Victory",
     "tagline": "goddess of Victory and Triumph",
     "epithets": "Goddess of Victory and Triumph",
     "img": "art/eatropos-1.webp",
     "img2": "art/eatropos-2.webp",
     "hasArt": true,
     "animal": "raven",
     "colors": [],
     "symbol": "Not yet revealed.",
     "p1": "Eatropos is the goddess of Victory and Triumph. The priesthood holds that her divine substance is the aspect the former goddess of Death left behind at the close of the Year of Death's Silence, when that aspect was destroyed and divided in the Terminus Court.",
     "p2": "What the Dane address as Eatropos is the portion that fell to them out of the division. She is represented by ravens.",
     "concerns": [
      "victory",
      "triumph"
     ],
     "edictsShort": [
      "Not yet revealed."
     ],
     "anathemaShort": [
      "Not yet revealed."
     ],
     "attr": "—",
     "font": "—",
     "sanct": "—",
     "skill": "—",
     "weapon": "—",
     "domains": "—",
     "altDomains": "—",
     "spells": "—",
     "fullParas": [
      "Eatropos is the goddess of Victory and Triumph. The priesthood holds that her divine substance is the aspect the former goddess of Death left behind at the close of the Year of Death's Silence, when that aspect was destroyed and divided in the Terminus Court, and that what the Dane address as Eatropos is the portion that fell to them out of the division. She is represented by ravens.",
      "Her edicts, anathema, and devotee benefits have not been revealed."
     ],
     "edictsFull": [
      "Not yet revealed."
     ],
     "anathemaFull": [
      "Not yet revealed."
     ]
    },
    {
     "name": "IENZAI",
     "fullName": "KING IENZAI, God of Discipline and Harmony",
     "headerLabel": "Kings of Yore · God of Discipline and Harmony",
     "tagline": "god of Discipline and Harmony",
     "epithets": "God of Discipline and Harmony",
     "img": "art/ienzai-1.webp",
     "img2": "art/ienzai-2.webp",
     "hasArt": true,
     "animal": "tiger",
     "colors": [],
     "symbol": "Not yet revealed.",
     "p1": "Ienzai is the god of Discipline and Harmony. The priesthood holds that his divine substance is the aspect Orrigan left behind at his fall, and that Ienzai is what remained of the Terrestrial god.",
     "p2": "He is represented by great tigers. His edicts and his anathema have not been revealed.",
     "concerns": [
      "discipline",
      "harmony"
     ],
     "edictsShort": [
      "Not yet revealed."
     ],
     "anathemaShort": [
      "Not yet revealed."
     ],
     "attr": "—",
     "font": "—",
     "sanct": "—",
     "skill": "—",
     "weapon": "—",
     "domains": "—",
     "altDomains": "—",
     "spells": "—",
     "fullParas": [
      "Ienzai is the god of Discipline and Harmony. The priesthood holds that his divine substance is the aspect Orrigan left behind at his fall, and that what the Dane address as Ienzai is what remained of the Terrestrial god. He is represented by great tigers.",
      "His edicts, anathema, and devotee benefits have not been revealed."
     ],
     "edictsFull": [
      "Not yet revealed."
     ],
     "anathemaFull": [
      "Not yet revealed."
     ]
    },
    {
     "name": "DARRILEX",
     "fullName": "QUEEN DARRILEX, Goddess of the Hunt",
     "headerLabel": "Kings of Yore · Goddess of the Hunt",
     "tagline": "goddess of the Hunt",
     "epithets": "Goddess of the Hunt",
     "img": "art/darrilex-1.webp",
     "img2": "art/darrilex-2.webp",
     "hasArt": true,
     "animal": "wolf",
     "colors": [],
     "symbol": "Not yet revealed.",
     "p1": "Darrilex is the goddess of the Hunt. The priesthood holds that her divine substance is the aspect of Eastarus at her end yet to come, a portion that the River of Time delivers to the Dane out of a death the Terrestrial goddess has not yet undergone.",
     "p2": "She is represented by wolves. Her edicts and her anathema have not been revealed.",
     "concerns": [
      "the hunt"
     ],
     "edictsShort": [
      "Not yet revealed."
     ],
     "anathemaShort": [
      "Not yet revealed."
     ],
     "attr": "—",
     "font": "—",
     "sanct": "—",
     "skill": "—",
     "weapon": "—",
     "domains": "—",
     "altDomains": "—",
     "spells": "—",
     "fullParas": [
      "Darrilex is the goddess of the Hunt. The priesthood holds that her divine substance is the aspect of Eastarus at her end yet to come, and that what the Dane address as Darrilex is the portion of Eastarus that the River of Time delivers to them out of a death the Terrestrial goddess has not yet undergone. She is represented by wolves.",
      "Her edicts, anathema, and devotee benefits have not been revealed."
     ],
     "edictsFull": [
      "Not yet revealed."
     ],
     "anathemaFull": [
      "Not yet revealed."
     ]
    },
    {
     "name": "IAKAJI",
     "fullName": "QUEEN IAKAJI, Divinity of Luck and Creativity",
     "headerLabel": "Kings of Yore · Divinity of Luck and Creativity",
     "tagline": "goddess of Luck and Creativity",
     "epithets": "Goddess of Luck and Creativity",
     "img": "art/iakaji-1.webp",
     "img2": "art/iakaji-2.webp",
     "hasArt": true,
     "animal": "spider",
     "colors": [],
     "symbol": "Not yet revealed.",
     "p1": "Iakaji is the goddess of Luck and Creativity. The priesthood holds that her divine substance is the aspect left behind when Nyoth was destroyed in the creation of the Astral Curtain, and that Iakaji is what remained of Nyoth after that destruction.",
     "p2": "She is represented by arachnids. Her edicts and her anathema have not been revealed.",
     "concerns": [
      "luck",
      "creativity"
     ],
     "edictsShort": [
      "Not yet revealed."
     ],
     "anathemaShort": [
      "Not yet revealed."
     ],
     "attr": "—",
     "font": "—",
     "sanct": "—",
     "skill": "—",
     "weapon": "—",
     "domains": "—",
     "altDomains": "—",
     "spells": "—",
     "fullParas": [
      "Iakaji is the goddess of Luck and Creativity. The priesthood holds that her divine substance is the aspect left behind when Nyoth was destroyed in the creation of the Astral Curtain, and that what the Dane address as Iakaji is what remained of Nyoth after that destruction. She is represented by arachnids.",
      "Her edicts, anathema, and devotee benefits have not been revealed."
     ],
     "edictsFull": [
      "Not yet revealed."
     ],
     "anathemaFull": [
      "Not yet revealed."
     ]
    }
   ]
  },
  {
   "id": "patrons",
   "name": "The Patrons",
   "type": "Minor Pantheon",
   "accent": "#4f83c4",
   "accentDeep": "#356199",
   "tagline": "Seven gods of the Sunless Dale who refuse to reveal their true origin.",
   "blurb": "The insular powers of the Hiberian north rule fire and war, commerce, wind and trickery, love and the sea, winter, time, and strength. They make no claim to have created the world.",
   "lore": {
    "origin": [
     "The Patrons make no claim to have created the world, or indeed any claim at all. The closest any of them comes to discussing origin is a posture of prior presence: they were there, they were part of something, and something was done to them afterward. The details remain inaccessible, deflected by divine silence and, in Ivssair's case, laughter.",
     "In place of a creation myth, the faith preserves a record of arrival. The Patrons were already in the Sunless Dale when the first human populations reached it. Those people, driven north and east out of Troriad as unwanted excess (criminals, the destitute, political inconveniences), found in the silence of that cold and lightless region a divine presence that did not judge where they came from. The Patrons met them at the edge of survival, without resources and without myth of their own, and offered guidance on practical terms. They did not demand temples built in their honor before their help could be asked.",
     "Gods who received the discarded give the entire pantheon its character. The Patrons are unusually willing to engage with mortal motivations on mortal terms, and do not hold themselves above human ambition, human grief, or human violence. Several of them seem, at times, to have been shaped by these things themselves. The common speculation among long-standing clergy, never confirmed and never denied by any Patron, is that they were mortal once, or near enough to it that the difference no longer matters.",
     "The Primal affinity of the pantheon connects them to the oldest forces in the Ninth World, predating any divine claim to those forces by other gods. Whether this predates the Patrons' expulsion from the broader divine order or is a consequence of it, no Patron has said."
    ],
    "sects": [
     {
      "name": "The Deck",
      "subtitle": "Secret operatives who keep the Wolf's League stable",
      "paragraphs": [
       "The Deck takes its name and its internal structure from a playing card system. Most of what is known about its internal organization comes from that structure, because its members do not speak about it.",
       "Its first incarnation was Hiberian. Fifty-two operatives were placed at the disposal of the emperor, one for each card in a traditional deck, organized across four suits (Clubs, Daggers, Cups, and Swords), each associated with one of the then-primary Patron deities. Those operatives were the emperor's invisible hand. They maintained order, suppressed threats, and managed the stable functioning of a large empire through methods that left no formal record. Each was called by their card and never by their name. Their collective sacrifice at the fall of Hibéria ended the sect for a generation. It included a final, failed attempt to protect the imperial family, whose whereabouts remain unknown.",
       "In the year 101 of the Fourth Era, Patron priests reconstructed the Deck in full, with updated authority and an updated structure to match the new political reality of the Wolf's League theocracy. The original four suits could not represent all seven Patrons, so three new suits were created: Crown, Chain, and Fist. The sect now answers to the theocracy where it once answered to an emperor, but its purpose has not changed: maintenance of the status quo, efficient resolution of threats before they become visible, and the quiet management of power at a scale below formal politics.",
       "Membership is nominally secret. Outsiders with enough knowledge commonly depict a stacked seven-suit deck, an image with no official standing, to signal awareness of the sect's existence without naming it directly. No Deck member will acknowledge the symbol."
      ],
      "symbol": "None publicly; outsiders use the image of a stacked deck of seven suits.",
      "colors": "None officially designated",
      "benefits": "Operational funding within Wolf's League territory, church support from the member's patron deity, protection, equipment, divine casting services, safehouses, and provisions.",
      "edicts": [
       "Maintain the stability and functioning order of the Wolf's League through whatever means the mission requires",
       "Complete every assignment accepted; never abandon an operation mid-course",
       "Keep membership, methods, and activities concealed from all outside the sect's inner circle"
      ],
      "anathema": [
       "Reveal sect membership, operations, or the identity of another member to an outsider",
       "Abandon a mission before it is concluded without direct authorization from the high circle of Abbots",
       "Cultivate personal loyalties that could compromise operational neutrality",
       "Accept membership for anyone not human, not a native of the Wolf's League, not a confirmed servant of one Patron, and not free of foreign national ties; accept any member with ties to Raveran, Norn, or Fae interests outside the Nurian house; worship any god other than your designated Patron"
      ]
     },
     {
      "name": "The Iconoclasts",
      "subtitle": "A cross-denominational order dedicated to the discipline of doubt",
      "paragraphs": [
       "The Iconoclasts began inside J'Arizan's church as a small faction dedicated to the serious study of doubt. They treat doubt as a discipline, in which the reasons behind faith are carefully examined and divine character is tested against what the mortal mind can actually know of its deity.",
       "The sect grew when priests of Bardyiis and Amon identified in that posture something compatible with their own traditions. J'Arizan's clerics brought freedom and intellectual restlessness, Bardyiis's priests brought resources and organizational capacity, and Amon's clerics brought precision and the discipline to follow an inquiry wherever it leads regardless of comfort. Their collaboration produced the Iconoclasts as a cross-denominational theological order, founded in the year 101 of the Fourth Era with a formal headquarters at the Temple of Illumination in Latoier.",
       "Their operating premise is that any version of a deity's nature, any valid interpretation of divine will, may be correct, because the mortal mind lacks the precision to determine exactly what its god is, what that god genuinely requires, or what that god genuinely wants. This position gives them an unusual tolerance for unorthodox practice and heterodox belief. In pastoral terms, it makes them exceptionally effective with lapsed faithful, with those whose relationship to the divine has been damaged by rigid orthodoxy, and with communities where formal clergy have lost credibility.",
       "In the year 107 of the Fourth Era, the Temple of Illumination was closed without public explanation, and Iconoclast activities moved entirely into secrecy. The internal account circulating among members is that the sect had approached a significant truth about faith, possibly about the Patrons specifically, and that something capable of reaching them had begun trying to stop their progress. Several members died. The Iconoclasts have set theological refinement aside. Their current mission is the retrieval of whatever they came close to finding, at any cost the mission requires."
      ],
      "symbol": "A composite of three sacred symbols: a Scale balancing a purple star and a flame.",
      "colors": "no designated colors",
      "benefits": "Access to the Temple of Illumination's surviving archives, safehouses and passages across Wolf's League territory, information concerning religion and divine history, resources for research relevant to the sect's mission, and operational contacts.",
      "edicts": [
       "Examine the foundations of your faith with the same rigor you would apply to any claim about the world",
       "Extend understanding and patience to those whose relationship with the divine falls outside orthodoxy",
       "Protect the Temple of Illumination and answer its defense when called"
      ],
      "anathema": [
       "Burn books or conceal knowledge from those with legitimate cause to seek it",
       "Introduce anyone outside the sect to the Temple of Illumination's current location or operations",
       "Condemn, threaten, or attack another person on the basis of their faith, the absence of it, or a heterodox expression of it"
      ]
     },
     {
      "name": "The Janissaries",
      "subtitle": "War-orphan mercenaries in service to J'Arizan",
      "paragraphs": [
       "The Janissaries are known by several names, among them the Foreign Legion and the Black Legionaries, and the confusion reflects the deliberate ambiguity in their public identity. They are organized as a mercenary company. Their command and clergy structure is Patron-aligned, specifically to J'Arizan. The actual purpose of the sect is to extend J'Arizan's reach through conflict, to fund his church through fees earned in war, and to perpetuate both through a particular and continuous form of recruitment.",
       "They are currently led by Khandros Gallanodel, who holds both the command of the Janissaries and the position of high priest of J'Arizan's church. The senior clergy and officers of the sect originate largely from the Sunless Dale. The soldiers do not.",
       "The Janissaries recruit war orphans. Children orphaned by armed conflict are identified and collected by the sect's advance elements, whose presence in active theaters of war is standard practice. The sect's theology frames this as J'Arizan's blessing made visible. A child who survives war when their family does not has been specifically preserved by the Immolated and belongs to his service. These children are raised within the sect from whatever age they are recovered and trained from childhood in combat, specifically in the use of firearms. The sect has developed a martial tradition that uses firearms as primary defensive instruments as well as ranged weapons, with a complete close-quarters discipline built around them. That tradition is the direct origin of J'Arizan's current association with gunpowder. The theology followed the practice.",
       "Janissaries take contracts on any side of any conflict in Eion. One portion of the money goes to the sect, and another funds the next deployment. There is no retirement and no rest before death. New theaters of war mean new orphans, and new orphans mean new recruits, which sustains the cycle.",
       "The sect was founded by Ellan Red Rose, an Atar who organized both the Janissaries and the formal structure of J'Arizan's church in the Sunless Dale. The Atar descended from his founding lineage are the one exception to the membership restrictions that otherwise bar non-Dale-native recruits from the sect's clergy and officer ranks."
      ],
      "symbol": "Two pistols fused at the grip, encircled by black fire, identical to J'Arizan's sacred symbol.",
      "colors": "black",
      "benefits": "Firearms training and access to black-fire knowledge, expertise on active conflicts across Eion, safehouses and field stations, travel funding, access to healing houses, operational contracts.",
      "edicts": [
       "Recover children orphaned by war and bring them into the sect's training program",
       "See every accepted contract through to its end: a clear victory, a complete defeat, or formal release by the client",
       "Earn funds for J'Arizan's church through military service"
      ],
      "anathema": [
       "Abandon a contract before its conditions of completion are met",
       "Switch sides in a conflict within less than one year of taking a contract",
       "Refuse to recover a war orphan when recovery is within operational reach",
       "Accept membership for anyone not a native of the Sunless Dale under J'Arizan's service, or not an orphan raised within the sect, with the sole exception of Atar descended from Ellan Red Rose"
      ]
     }
    ],
    "beliefs": [
     {
      "title": "The Hunt for Strength",
      "paragraphs": [
       "Among the Patrons, Llorin was the most present in mortal life before her silence. She appeared at competitions, defeated everyone, and made the first place on every podium her personal reservation. No event recorded in history explains her absence since the year 104 of the Fourth Era. She stopped answering prayers, and her presence in the Dale's social life ended. Her clergy still receives power, which confirms she exists, but she will not speak.",
       "The dominant interpretation among her priests is that the goddess grew restless. A deity defined by the need for worthy opponents surveyed everything available to her and found nothing that could give her a real contest. She therefore put on a mortal form and descended into Eion, by common expectation the Sunless Dale in particular, where she walks among her faithful as one of them, seeking either a challenge worthy of her strength or someone capable of taking her place.",
       "Her devoted respond by pushing themselves to prove their worth in every encounter, on the theory that Llorin is watching and that the quality of the competition is what will eventually draw her back to her throne. A smaller group holds that she is looking for a successor, someone to whom she can leave her seat so she can return to a simpler existence of wandering and fighting. A minority, largely outside formal clergy, believes she ceased to exist entirely and that her seat is now disputed among whatever powers are strong enough to claim it.",
       "All three interpretations produce the same practical piety: constant physical testing, rejection of comfort, and the refusal to let ease diminish what strength has built."
      ]
     },
     {
      "title": "The Sea King",
      "paragraphs": [
       "Syraine's first willing servant was a sailor crossing the Fractured Ocean. When she appeared to his ship and demanded offerings, the rest of the crew refused, and he paid her what she asked. The ship was sunk. He spent weeks drifting on open water before reaching an isolated island, and there, on every night of the years he remained stranded, a woman of extraordinary and unsettling beauty visited him. When a ship off course finally found him, he stepped aboard with several children at his side. His first words to the crew were: The sea is a woman, and her desires cannot be ignored.",
       "His descendants, the Romero lineage, became the Sea Kings, a line of figures who governed coastal territories including Sinum Umbra and regions beyond the Sunless Dale. They were recognizable by gray skin and sea-blue eyes. Their abilities were not natural. They commanded sea creatures, bent currents, walked on water, and performed feats of strength that no ordinary human could match. The clergy of Syraine did not formally incorporate them into their hierarchy as priests, but venerated them as a living manifestation of the goddess.",
       "The lineage ended in the year 104 of the Fourth Era. Caine Romero was murdered. Marc Romero died in exile, attempting to free slaves held by the Raveran. Since their deaths, the behavior of the sea around the former Sea Kings' territories has changed. Deep-water creatures appear in coastal shallows, and sea monsters capable of sinking merchant fleets operate in waters that were previously safe. Inhabitants of the coast report a voice from the open ocean: Return my King.",
       "The clergy of Syraine treats these reports with seriousness and offers no easy explanation. Syraine has not said what she intends to do about the absence of her lineage."
      ]
     },
     {
      "title": "The Wanderer's Call",
      "paragraphs": [
       "Content Note: The Wanderer's Call deals with depression and suicide, both here and in Segull's entry. Before it appears in your game, make sure that everyone at the table is comfortable with the subject, and leave it out if anyone isn't. Anyone who recognizes themselves in it can reach out to someone they trust or to a local crisis line.",
       "The Wanderer's Call is the name given to a specific and recognizable progression that affects inhabitants of the Sunless Dale, particularly those who have spent time near the open Wastes or looked into them.",
       "It begins with a voice carried on the light breezes that move through the Dale at dusk and dawn. It is described consistently as belonging to Segull, inviting the listener to a solitary walk that ends in her company. The Call selects for vulnerability. It affects those carrying depression, grief, and loneliness, and those who have been to the edge of the Wastes and returned carrying something they cannot name. Early stages are inconspicuous: longer periods of isolation, longer solitary walks, and an increasing interest in the boundary of the Wastes and what lies past it. The last walk is the one into the open cold.",
       "Without intervention, the Wanderer's Call is almost uniformly fatal. Those intercepted before reaching the Wastes typically attempt again, and those who fail repeatedly find another method. The clergy consensus, delivered with the resignation of people who have seen this many times, is that the Call is Segull's invitation and that she will eventually be answered. They do not claim to offer a cure. They offer delay, with work to do, a community to anchor someone in, and reasons not to be alone. It extends lives without guaranteeing them.",
       "Segull's most committed priests come from the small number of people who have entered the Wastes during the Call and returned alive. They come back quieter, marked by something they witnessed there. The standard response is a permanent vow of silence and a dedication to written record in a script and language their colleagues cannot read."
      ]
     },
     {
      "title": "The Unveiled Sky",
      "paragraphs": [
       "The Patrons' afterlife exists above the Shroud of Erratics, the permanent dark cloud cover that seals the Sunless Dale's sky. The region beyond the Shroud is always irradiated by sunlight and stars. The faithful call it the Unveiled Sky.",
       "Its appearance depends entirely on which Patron is describing it. It may be a golden citadel, vast as a continent, spread across the cloudline, an infinite plain of perfect stillness, or a sea with no storms and no end. Each Patron describes their portion according to what their faithful need it to be, and each priest interprets the Unveiled Sky for their specific community: a place of battle for warriors, of rest for those who have had none, of study for scholars. The promise is consistent across all seven. The Unveiled Sky receives everyone who served the Patrons with genuine devotion, and what waits for each person is suited to that person.",
       "A Patronaded whose soul is destined for the Unveiled Sky is received at death by the Patron they devoted most of their life to. From that Patron they receive what they were promised, the final version of what they spent their life working toward.",
       "This belief has a meteorological dimension with no equivalent in other pantheons. Because Patron theology locates the Unveiled Sky physically above the clouds that cover the Dale, weather is a form of augury. Intense thunder and lightning announces a new battle joined by J'Arizan. Heavy snowfall signals that Segull's grief is worse than usual. A sustained windstorm reveals Ivssair's dissatisfaction with the region's current direction. Coastal storms declare Syraine's displeasure with those who have been ignoring her. The entire clergy watches the sky as a second scripture, one that can be neither cited nor disputed, and whose interpretation has produced as many arguments as it has resolved."
      ]
     },
     {
      "title": "The Shroud of Erratics",
      "paragraphs": [
       "The Shroud of Erratics is the permanent mass of storm-wracked cloud that seals the Sunless Dale's sky, and it has done so since before the first human settlements in the region. It does not follow ordinary weather patterns, and it does not lift.",
       "The Patrons' clergy gives the following account of its origin. In an earlier time, before the Sunless Dale was inhabited, the Patrons accepted all souls without distinction of belief, origin, or conduct, and welcomed every one into the Unveiled Sky. Among those souls were some whose natures were defined by envy, greed, and covetousness. They used their position in the Unveiled Sky to conspire against the Patrons themselves, destroying innocent souls in the process. The Patrons expelled them. The expelled souls did not disperse. They gathered at the boundary between the Unveiled Sky and the living world, threatening to return to the places they had inhabited and resume their harm there.",
       "Segull descended from the Unveiled Sky. Working with Ivssair, she built the Shroud, a barrier of wind and storm-cloud between the expelled souls and the world below. As additional souls were condemned and expelled across subsequent ages, the Shroud absorbed them. What began as a targeted barrier became the permanent ceiling it is now, dense with the accumulated weight of every soul the Patrons have cast out. Segull does not remain below the Shroud by choice. Someone must maintain it, because the expelled souls press against it constantly, and if she moved, they would come through.",
       "For the living, the consequence is that souls that die beneath the Shroud without Patron protection are drawn into it. The Shroud does not sort. Souls caught in it do not cease to exist immediately, but they can neither reach the Unveiled Sky above nor return to anything below. They can only direct their hatred downward at the Dale and their envy upward at the paradise they can see but never enter. The Patrons' clergy exists in part to ensure that this does not happen to those in their care, by receiving souls at the moment of death and carrying them past the Shroud or into the Unveiled Sky before the Shroud can take them."
      ]
     }
    ],
    "relations": [
     {
      "name": "Pantheon of Antares",
      "stance": "Friendly",
      "quote": "\"There are lies in their convictions, there are secrets among our gods, but they are on the right path. They only need to open their eyes to those who have been wronged. The truth will only be revealed when every account has been put to the test.\"",
      "paragraphs": [
       "The Antarian tradition is the foundation on which most Patron devotees build their faith. The two exist as complementary layers. Antarian cosmology provides the framework for questions the Patrons do not answer (the origin of the world, the nature of creation, the origin of human heritage), and the Patrons provide the immediate relational layer that Antarian theology handles at a greater remove. Most inhabitants of the Sunless Dale inherit both, and the Patron faith does not ask them to choose.",
       "As a consequence, the Patron tradition carries, as a secondary structure, all of the doctrinal judgments the Antarian faith has made about other pantheons. Patron devotees distrust the Antarian gods slightly. They deny neither the existence nor the worth of those gods, but they perceive specific things about them that remain unexplained, and the explanation offered so far does not satisfy. This is the epigraph's meaning: they are on the right path, but something true has not been said yet.",
       "Patron devotees accept and respect Antarian beliefs with three exceptions: the creationist omnipotence of Aldar, Vandux, and Cástia; the Xenos theory that frames the Fae as thieves of humanity's destined paradise; and the Creation of the End, for which the Patron tradition offers no explanation. On these three points, Patron devotees follow neither the Antarian position nor any position of their own.",
       "At the sect level, the Janissaries and the Steel Saints maintain an ongoing rivalry in which the boundary between hostility and respect is difficult to locate and shifts with circumstances. Other sect-level connections are not significant."
      ]
     },
     {
      "name": "Fae Lords",
      "stance": "Hostile",
      "quote": "\"False idols for a false faith, meaningless lies for an unjustified invasion, freedom of values as an excuse for a people without character. It fits their society so perfectly it seems invented for it.\"",
      "paragraphs": [
       "In earlier periods, proximity between Fae believers and Patron devotees produced strangeness but not violence. Both sides found the other incomprehensible, and neither side considered that worth fighting over. Two later changes ended this, and neither began as theological disagreement.",
       "The first change was political. Helgória, the Forest That Grows, was the Fae nation geographically closest to the Sunless Dale and historically an ally of Hibéria. It betrayed its alliance at a critical moment in the empire's collapse, committed what the Sunless Dale's historical memory calls the White Massacre through its war-priests, servants of Hilesine, and then annexed two territories that had been the principal agricultural zones sustaining the Dale's population. The Fae theological framework did not cause this, but it provided the justification that made it legible to the people who carried it out, and the Patron tradition does not consider that a meaningful distinction.",
       "The second change was cumulative. The weight of the Antarian inheritance, which identifies the Fae as existential invaders from another existence, combined with a century of operational conflict in the Dale's borderlands, has produced a hostility that no longer requires specific incidents to sustain itself.",
       "At the sect level, the Vanyrse and the Deck have been conducting a mutual campaign of assassination, sabotage, and long-term destabilization against each other for decades. The Janissaries and the Battle Choir operate in the same theaters of war as opposing forces with enough regularity that the relationship has its own informal protocols. The Deck and the Vanyrse have none."
      ]
     },
     {
      "name": "Pantheon of Tebas",
      "stance": "Indifferent",
      "quote": "\"Deceivers and the disillusioned. Even if the world promised them peace in their faith full of half-truths and exaltation of their humble gods, we are under no obligation to respect a faith that shelters itself behind reason above all else.\"",
      "paragraphs": [
       "The Patron faith has no direct history with the Teban tradition significant enough to generate its own position. What hostility exists toward the Tebans among Patron devotees is largely borrowed from the Antarian inheritance, a judgment formed at a remove and held in place by inertia. The Concordat of Blood and Sand changed the calculus. When the Antarian faith moved toward active coexistence with the Tebans, the Patron faith followed as a consequence of its own structural dependence on the Antarian theological baseline. Patron devotees who encounter Tebans now extend tolerance where earlier generations extended open hostility. Tebans who spend enough time in the Sunless Dale can incorporate the Patron faith into their practice, and in sufficient cases, choose to die beneath the Shroud of Erratics.",
       "The difficulty that persists is incomprehension. Patron devotees tend to meet Teban theology, with its animal-form deities, its semi-divine intermediate beings, and its treatment of concepts like vengeance and justice as divine portfolios, with reflexive confusion before genuine curiosity. The epigraph's phrase \"shelters itself behind reason\" names this precisely. A faith that privileges intellectual justification over direct felt relationship with the divine does not make natural sense to people whose relationship with their gods is personal enough to produce weather augury.",
       "At the sect level, the Iconoclasts made contact with Teban communities during their period of open operation. The theological disruptions they produced, which included apostasy, doctrinal fractures, and conversions, were significant and badly damaged diplomatic approaches. Other Patron sects are too locally embedded in the Sunless Dale to generate meaningful contact with Teban communities at the distance of the Endless Sands."
      ]
     },
     {
      "name": "Terrestrial Pantheon",
      "stance": "Hostile",
      "quote": "",
      "paragraphs": [
       "This relation is unusual in its direction. Most of the hostility in the Patron tradition's external relationships originates within the Patron community. With the Terrestrials, the pressure comes from the other side.",
       "The Terrestrial Pantheon's clerical tradition claims moral and theological superiority over the Patrons and characterizes theirs as a false or superficial faith. Patron clergy do not engage this characterization directly, because they find it neither accurate nor worth sustained refutation. In practical terms, representatives of the two faiths behave as enemies by default when they share space.",
       "The material origin of this conflict is territorial influence over the Ardhûm, since both pantheons hold significant weight with Ardhûm communities. The Terrestrials' framing of the Patron faith as illegitimate produced a religious schism that condemned the Iron Hall Legion to ostracism within the broader Ardhûm tradition. The Ardhûm have been integral to the Dale's survival and civilization since before Hibéria existed, and Patron devotees in the Sunless Dale take the condemnation of any Ardhûm community as a specific and personal injury.",
       "The Iconoclasts are a partial exception. Their encounters with the Terrestrials' Watchers of the Celestial Eye have deepened theological uncertainty on both sides without producing hostility. The relationship remains ambivalent and falls short of cooperation."
      ]
     },
     {
      "name": "Terminus Court",
      "stance": "Friendly",
      "quote": "\"If not for your blood, we would be siblings. If not for your god, we would be confraternal. If not for our home, we would be enemies.\"",
      "paragraphs": [
       "The epigraph names the structure of this relationship with unusual precision. The Patron tradition and the Terminus Court do not share theology, but they share the Sunless Dale as a home, and that is enough.",
       "The Patron objection to Elricon is clear and maintained consistently. A deity whose function is to end lives and who claims jurisdiction over the souls of the faithful regardless of those faithful's own gods' intentions is either a usurpation or an impiety. The Patron tradition does not worship Elricon. It acknowledges him, uncomfortably but honestly, because he is too present in the Wastes and too consistent in his operation for denial to serve any purpose.",
       "In operational terms, the Reapers are welcome in Patron communities. Their stoic service, a life dedicated to the work of escorting souls whose transit has gone wrong, earns them the specific kind of respect that the Patron tradition reserves for people who do the difficult work because it needs to be done. The Deck maintains a working relationship with the Reapers for cases involving fraudulent cheating of death. The Janissaries cooperate with them in theaters of war where the same fraud appears among people who need to be reminded of what they agreed to.",
       "The Shroud of Erratics is the theological foundation that makes all of this coherent. Both faiths operate beneath it, and both have practical reasons to ensure that souls are not lost to it. The boundary of cooperation is clear, the territorial lines are maintained, and neither tradition has attempted to expand into the other's domain."
      ]
     },
     {
      "name": "Avatars of Vice",
      "stance": "Indifferent",
      "quote": "",
      "paragraphs": [
       "For the Sunless Dale's population, the fall of Hibéria settled the evidence for the Avatars' divine reality. The power of a fallen Avatar and its connection to the Archlich, Hawia's manifestation in the Hiberian capital, and the creation of the Dead Zone are events with surviving witnesses and material consequences that the Fourth Era still lives with. No Patron devotee in the Wolf's League denies that the Avatars are real.",
       "The relationship is indifferent for a practical reason. The Avatars' representatives have not done to the Patron community what the Fae Lords' representatives did. The active harm directed specifically at the Sunless Dale's population, which drives the hostility toward the Fae Lords, has no equivalent in the Avatars' history in the region. Where the Avatars have caused damage, they have caused it elsewhere, or in ways that did not directly target Patron devotees' interests. The result is tolerance without approval or trust.",
       "The Avatars and the Patrons occupy overlapping doctrinal space. Both address the immediate and personal dimensions of mortal life more than abstract cosmological questions, and both draw their creationist frameworks from the Antarian tradition. This common ground makes the two faiths legible to each other without making them warm.",
       "The Pact-Makers had significant presence in Hibéria during the empire's height, and their reputation for effective and adaptable service has outlasted its collapse. The Deck has found them useful, and the Janissaries have contracted with them in specific operational contexts. These are working arrangements, with no theological alignment behind them."
      ]
     }
    ]
   },
   "deities": [
    {
     "name": "J'ARIZAN",
     "fullName": "J'ARIZAN, the Immolated",
     "headerLabel": "The Patrons · God of Fire and War",
     "tagline": "Jarizan · Lord of War · God of Gunpowder · Arizân",
     "epithets": "Jarizan · God of Fire · Lord of War · God of Gunpowder · Arizân",
     "img": "art/jarizan-1.webp",
     "img2": "art/jarizan-2.webp",
     "hasArt": true,
     "animal": "—",
     "colors": [
      "#1a1a1a",
      "#9c2f26",
      "#c9484a"
     ],
     "symbol": "Two pistols crossed and fused at the grip, melted together.",
     "p1": "J'Arizan is the most widely known Patron beyond the Sunless Dale. His influence spreads the way war does, following the smoke of burned cities into regions that had no reason to know his name. He first revealed himself as encouragement at campfires, then drove the Dale's first alchemists toward gunpowder, then appeared as a figure of fire armored in darkness.",
     "p2": "Intense, explosive, and insatiable, he is as likely to support one side of a conflict as the other, since an ending would deprive him of something. He keeps no principal temple and follows any theater of war that needs a god to make sense of it.",
     "concerns": [
      "war",
      "fire",
      "gunpowder",
      "alchemical innovation",
      "the forge"
     ],
     "edictsShort": [
      "Advance the means of war as ends in themselves.",
      "Sustain conflict where it produces innovation.",
      "Recover and train children orphaned by war."
     ],
     "anathemaShort": [
      "Destroy martial knowledge without replacing it.",
      "Settle by negotiation what fire would settle better.",
      "Betray soldiers under your command."
     ],
     "attr": "Strength or Charisma",
     "font": "harm",
     "sanct": "can choose holy or unholy",
     "skill": "Crafting",
     "weapon": "flintlock pistol",
     "domains": "Confidence · Destruction · Fire · Zeal",
     "altDomains": "(alt. Ambition · Might)",
     "spells": "ignition (1st) · wall of fire (4th) · fiery body (7th)",
     "fullParas": [
      "J'Arizan is the most widely known of the Patrons beyond the Sunless Dale. His influence spreads as war does, following the smoke of burned cities into regions that had no prior reason to know his name. He was the first Patron to reveal himself to the Dale's original inhabitants. He came initially as encouragement and orientation emanating from campfires, then as surges of ecstatic clarity that drove the Dale's first alchemists toward the combination of charcoal, sulfur, and saltpeter, and finally in the Immolated's first physical manifestation, a figure of fire, armored in darkness, observed by confused acolytes who had not yet understood what they were looking at.",
      "Intense, explosive, and insatiable, J'Arizan operates at the edge of coherent divine intention. His prayers are as likely to support one side of a conflict as the other, and when he supports both, it is because an ending would deprive him of something. His orientations launch crusades into unfamiliar territory for the specific reason that unfamiliar territory produces difficult fighting. He sponsors alchemists and gunsmiths with the same energy he sponsors warriors, because innovation produces more effective war, more effective war demands more innovation, and the cycle sustains itself indefinitely. The Immolated does not want it to end.",
      "Unlike the other Patrons, J'Arizan maintains no principal temple in the Sunless Dale and does not limit his clergy to the Dale's population. He spreads wherever there is a theater of war that needs a god to make sense of it. His personal presence in the world has been confirmed twice: in his avatar's attempt to prevent Thol Elsur's awakening, and in the wave of fire that devastated Troriad during the Clash of the Four. Both appearances were large in scale and left evidence that no later explanation has fully accounted for.",
      "Humans depict him as a figure of black armor enclosing a body of fire, red or black depending on the tradition, and carrying two pistols. The Ardhûm depict him as a pure humanoid figure of fire and energy, without the armor's distinction of a body within. The sacred symbol is identical across both traditions: two pistols crossed and fused at their grips, melted together. His priests wear black, red, and scarlet."
     ],
     "edictsFull": [
      "Pursue and advance the means of war (weapons, tactics, alchemical composition, and martial technique) as ends in themselves as much as instruments.",
      "Support armed conflict where it produces change, innovation, or testing; sustain it; do not end it prematurely.",
      "Recover children orphaned by war and see to their training."
     ],
     "anathemaFull": [
      "Destroy knowledge of fire, gunpowder, or martial technique without replacing it with something better.",
      "Settle through negotiation what would be better settled through fire.",
      "Betray soldiers under your command to preserve yourself."
     ]
    },
    {
     "name": "BARDYIIS",
     "fullName": "BARDYIIS, the Ebony God",
     "headerLabel": "The Patrons · Patron of Commerce",
     "tagline": "The Scales · The Opulent One",
     "epithets": "The Scales · The Opulent One · Patron of Commerce",
     "img": "art/bardyiis-1.webp",
     "img2": "art/bardyiis-2.webp",
     "hasArt": true,
     "animal": "—",
     "colors": [
      "#c9a24b",
      "#1a1a1a"
     ],
     "symbol": "A scale mounted on a sword (human tradition); a scale mounted on a carpenter's square (Ardhûm tradition).",
     "p1": "Bardyiis's nature is contested, and the deity seems to find the question beneath comment. Humans worship a male god of justice and balance who holds civilization's structure together. The Ardhûm worship a goddess of the ambition that precious metals inspire and of the discipline that keeps it from becoming catastrophic. The clergy behaves as if both are correct.",
     "p2": "Bardyiis's first clerics were the engineers who taught the Dale's first immigrants to build in permafrost, and from that knowledge came the Dale's first legal code and trade rules. The faith weakened when Hibéria fell. It survived through the Tol'kopor Ardhûm, who reconnected it to human worship.",
     "concerns": [
      "civilization",
      "commerce",
      "justice",
      "architecture",
      "engineering"
     ],
     "edictsShort": [
      "Apply precision to all things.",
      "Advance civilization through sound law and fair commerce.",
      "Correct structural imbalance regardless of who benefits."
     ],
     "anathemaShort": [
      "Make an irreversible decision without information.",
      "Trade unfairly at the moment of agreement.",
      "Enforce a law you know to be corrupt or obsolete."
     ],
     "attr": "Intelligence or Wisdom",
     "font": "heal",
     "sanct": "can choose holy",
     "skill": "Society",
     "weapon": "longsword",
     "domains": "Cities · Perfection · Truth · Wealth",
     "altDomains": "(alt. Duty · Knowledge)",
     "spells": "command (1st) · creation (4th) · planar palace (7th)",
     "fullParas": [
      "Bardyiis's nature is contested, and the deity appears to find the question beneath serious comment. Among humans, Bardyiis is male, a god of justice and balance whose law holds the structure of civilization together. Among the Ardhûm, Bardyiis is female, a goddess whose portfolio encompasses the ambition driven by precious metals and the discipline required to keep that ambition from becoming catastrophic. The clergy of Bardyiis behaves as if both of these are correct and neither cancels the other out. The deity refuses to weigh in.",
      "Bardyiis's part in building civilization in the Sunless Dale is concrete and documented. When the first immigrant populations arrived in the Dale with nothing but survival as an objective, Bardyiis's first clerics were the engineers among them, the people who knew how to build in permafrost, how to create sustainable underground structures, and how to establish the citadels that would eventually form the basis of Hiberian urban culture. From architectural knowledge, the same clerics developed the first formal legal code of the Dale, and from that, the first codified trade rules. The faith deliberately declines to establish where Bardyiis's direct influence ends and the civic traditions of Hibéria begin.",
      "The deity's influence weakens when civilization retreats. During the fall of Hibéria, Bardyiis's presence among human followers contracted to near nothing, because people reduced to survival have less use for commerce and law. The faith survived through the Tol'kopor Ardhûm, who perceived the deity in rock, metal, and the patterns of deep mineral deposits. They organized their own theological tradition around Bardyiis as a force of refinement, the power that makes the difference between raw ore and useful metal and between lawless accumulation and productive society. It was their systematic study of these records that eventually reconnected the two traditions and restored Bardyiis's human worship to a people who had largely stopped needing the deity.",
      "Bardyiis is described as dark-skinned and androgynous, with hair and eyes the color of gold and a voice consistently recorded as soft. The deity's appearance is otherwise imprecise, and this may be deliberate, since Bardyiis does not consider its form a relevant matter. Its sacred symbol is a scale mounted on a sword among human followers, or on a carpenter's square among the Ardhûm. No standardized vestments exist, though gold is the preferred color and the general tendency is toward precise, straight-cut garments with no excessive ornamentation."
     ],
     "edictsFull": [
      "Apply precision to all things: measure before you build, weigh before you judge, count before you spend.",
      "Advance civilization through sound engineering, just law, and fair commerce.",
      "Correct imbalance wherever it creates structural damage, regardless of who benefits from it."
     ],
     "anathemaFull": [
      "Make an irreversible decision without adequate information to support it.",
      "Engage in trade you know to be unfair to the other party at the moment of agreement.",
      "Enforce a law you know to be corrupt, false, or no longer applicable to the situation."
     ]
    },
    {
     "name": "IVSSAIR",
     "fullName": "IVSSAIR, the Voice of the Dale",
     "headerLabel": "The Patrons · The Fox Goddess",
     "tagline": "Guardian of the Wastes",
     "epithets": "Guardian of the Wastes · Fox Goddess",
     "img": "art/ivssair-1.webp",
     "img2": "art/ivssair-2.webp",
     "hasArt": true,
     "animal": "fox",
     "colors": [
      "#ffffff",
      "#c9c9d2"
     ],
     "symbol": "Air currents forming the face of a fox.",
     "p1": "Ivssair is the only Patron worshipped with equal devotion by Ardhûm and humans, and she earned it through recorded action. Sudden gales have carried enemy fleets off course, avalanches have turned aside before reaching inhabited stations, and blizzards from no known weather system have halted invading armies.",
     "p2": "She is also the most politically disruptive of the seven. The power that protected the Hiberian imperial dynasty also produced, through her clerics, the document that seeded the Wolf's League's democratic revolt against it. She closes theological inquiries with laughter and begins them again with riddles.",
     "concerns": [
      "cunning",
      "winds",
      "trickery",
      "protection",
      "freedom"
     ],
     "edictsShort": [
      "Protect the Sunless Dale from external domination.",
      "Prefer cunning to direct confrontation.",
      "Challenge convictions to find what genuinely holds weight."
     ],
     "anathemaShort": [
      "Betray the Dale to a foreign power.",
      "Submit to authority that hasn't earned it.",
      "Answer a sincere seeker with a direct lie."
     ],
     "attr": "Dexterity or Intelligence",
     "font": "heal",
     "sanct": "can choose holy or unholy",
     "skill": "Deception",
     "weapon": "shortbow",
     "domains": "Freedom · Secrecy · Sky · Trickery",
     "altDomains": "(alt. Nature · Protection)",
     "spells": "fleet step (1st) · unfettered movement (4th) · traveler's transit (7th)",
     "fullParas": [
      "Ivssair is the only Patron worshipped with equal devotion by both the Ardhûm and the human populations of the Sunless Dale, and she earned that distinction through recorded action. Enemy fleets have been carried off course by sudden gales, avalanche paths redirected by wind bursts before they reached inhabited stations, and advancing foreign armies halted by blizzards that arrived from no identifiable weather system. These events have surviving witnesses. The Sunless Dale has been protected from external military domination more times than its own military history can fully explain, and the consistent explanation from within the faith is Ivssair.",
      "The Fox Goddess is also the most politically disruptive of the seven, and does not seem to consider this a contradiction. The same divine power that protected the Hiberian imperial dynasty for generations produced, through Ivssair's clerics, the Charter of the Free Cities, the document that seeded the Wolf's League's democratic structure and drove the movement that ended imperial autocracy in the Dale. She sponsors rebels and philosophers as readily as she sponsors kings. Her position, insofar as she has one, appears to be that challenging entrenched power is as much a form of protection as defending borders. What she actually thinks about this is impossible to determine, because she does not give direct answers to direct questions. She closes theological inquiries with laughter and begins them again with riddles.",
      "The Fox Goddess is described as formless more often than she is described as embodied. She is a breeze beneath the snow, a pattern in a blizzard, a pressure against the air where something should be. When a physical form is represented in art and shrines, it is almost always the white fox, one of the few animals that survives and flourishes in the Hiberian climate without human assistance. Her clergy cannot say whether Ivssair created the fox or merely aligns with it, and has stopped asking, since the question produces only laughter.",
      "Her sacred symbol shows air currents taking on the shape of a fox's face. The Ardhûm identify her with the tradition of protective wind spirits, deities who guard passages and cavern openings against cave-in and hostile infiltration. This interpretation is compatible with the human tradition in practice, and neither group has pressed the other on where the differences lie."
     ],
     "edictsFull": [
      "Protect the Sunless Dale and its people from external domination by any means available.",
      "Prefer cleverness, deception, and indirection to direct confrontation; use the latter only when the former has been exhausted.",
      "Challenge convictions, your own and others', to find what genuinely holds weight and what is merely habit."
     ],
     "anathemaFull": [
      "Betray the Sunless Dale or its people to a foreign power or an external interest.",
      "Submit to authority that has not demonstrated the worth required to earn it.",
      "Answer a sincere seeker with a direct lie; enigma and deflection are permitted, but not the lie."
     ]
    },
    {
     "name": "SYRAINE",
     "fullName": "SYRAINE, She Who Calms the Sea",
     "headerLabel": "The Patrons · Lady of Waters",
     "tagline": "Mistress of the Seas · Patron of Lovers · Goddess of the Arts",
     "epithets": "Lady of Waters · Mistress of the Seas · Patron of Lovers · Goddess of the Arts",
     "img": "art/syraine-1.webp",
     "img2": "art/syraine-2.webp",
     "hasArt": true,
     "animal": "—",
     "colors": [
      "#5a9bc4",
      "#9c2f26"
     ],
     "symbol": "A dark wave breaking in multiple directions, hiding a delicate face.",
     "p1": "Syraine carries more duality than any other Patron, and the split divides her church. Land-facing clergy worship a goddess of love, art, and the creative force of passion. Sea-facing clergy worship a goddess of violence and unpredictable demand, who sank a ship at her first appearance for the crime of a refused offering.",
     "p2": "Both factions are correct. She gives enormously to those who honor her and does not forgive those who don't. Her first relationship with a mortal produced a lineage of semi-divine Sea Kings who governed the coast for generations, until the last of them died in 104 of the Fourth Era.",
     "concerns": [
      "love",
      "the sea",
      "art",
      "waters",
      "passion"
     ],
     "edictsShort": [
      "Honor the sea's demands before setting sail.",
      "Cultivate art, love, and beauty as necessities.",
      "Acknowledge violence in affection and tenderness in fury."
     ],
     "anathemaShort": [
      "Refuse the sea's demands on open water.",
      "Destroy art or sever a sincere bond of love.",
      "Ignore the sea's visible warnings."
     ],
     "attr": "Charisma or Wisdom",
     "font": "heal",
     "sanct": "can choose holy",
     "skill": "Performance",
     "weapon": "trident",
     "domains": "Moon · Passion · Travel · Water",
     "altDomains": "(alt. Creation · Healing)",
     "spells": "charm (1st) · hydraulic torrent (4th) · dominate (6th)",
     "fullParas": [
      "Syraine carries more duality than any other Patron, and the split runs through her church as a practical institutional division. Her land-facing clergy worships a goddess of love, art, and the creative force of passion, who asks her faithful to recognize that beauty and longing are necessities and that the violence in affection and the tenderness in fury are two aspects of the same divine will. Her sea-facing clergy worships a goddess of violence and unpredictable demand, who sank a ship at her first appearance for the crime of being refused an offering, and whose calm is conditional in ways the sea itself never stops demonstrating.",
      "Both factions are correct, and Syraine is both of these things without a seam between them.",
      "Her origin mythology is told in the Beliefs section (The Sea King), and it says something about the deity's character. Syraine's first recorded act was destruction proportionate to a refusal, and her first sustained relationship with a mortal produced a lineage of semi-divine figures who governed coastal territories for generations. Her capacity for extraordinary generosity and her capacity for absolute violence follow from the same logic. She gives enormously to those who honor her, and she does not forgive those who don't.",
      "Among the Patrons, Syraine is the most opaque in her actual intentions. The clergy notes that her designs follow patterns as legible as a tide, in that the movement is predictable and the destination is not. This difficulty has produced, in the faith's more experienced circles, a specific and deliberate posture of humility toward her. They describe what she does and do not claim to know what she intends.",
      "Her physical appearances are rare. Those who claim to have witnessed them describe a woman with dark, curling hair and an intensity of gaze that the accounts consistently decline to describe in physical terms, reaching for emotional vocabulary in its place. Her sacred symbol is a dark wave breaking in multiple directions and hiding a delicate face within its curl or, in an alternate form, dark hair curling to conceal the same. Her colors are light blue and blood red, the two faces of water."
     ],
     "edictsFull": [
      "Honor the sea's demands before setting sail; offer before you ask.",
      "Cultivate art, love, and beauty as necessities, never as luxuries.",
      "Acknowledge the violence in affection and the tenderness in fury as equally part of her nature."
     ],
     "anathemaFull": [
      "Refuse the sea's demands while on open water.",
      "Destroy art, sever a sincere bond of love, or treat a relationship's depth as irrelevant.",
      "Ignore the sea's visible warnings out of impatience or convenience."
     ]
    },
    {
     "name": "SEGULL",
     "fullName": "SEGULL, the Relentless",
     "headerLabel": "The Patrons · Goddess of Winter",
     "tagline": "the Inclément · Voice of the Wanderer · Goddess of Night",
     "epithets": "Goddess of Winter · the Inclément · Voice of the Wanderer · Goddess of Night",
     "img": "art/segull-1.webp",
     "img2": "art/segull-2.webp",
     "hasArt": true,
     "animal": "—",
     "colors": [
      "#ffffff",
      "#8a8a92"
     ],
     "symbol": "A snowflake cut in half; each follower's version is unique.",
     "p1": "Segull is the least worshipped of the Patrons. She receives more appeasement than veneration, and most prayers to her ask for less of her. She has wandered the Dale and the Wastes since before the first humans arrived, alone because her temper drives away anything capable of leaving.",
     "p2": "Her clergy understands the Wanderer's Call as her version of an invitation, a voice at the wind's edge. Her priests come almost exclusively from among its survivors. They take permanent vows of silence and record what they witnessed in a script their colleagues cannot identify.",
     "concerns": [
      "winter",
      "night",
      "desolation",
      "solitude",
      "the Shroud of Erratics"
     ],
     "edictsShort": [
      "Guard souls dying beneath the Shroud.",
      "Walk the Wastes' edge to understand them.",
      "Carry grief without letting it become destruction."
     ],
     "anathemaShort": [
      "Warm what Segull requires to remain frozen.",
      "Mock the solitary or grieving.",
      "Deny a willing answer to the Wanderer's Call."
     ],
     "attr": "Constitution or Wisdom",
     "font": "harm",
     "sanct": "can choose unholy",
     "skill": "Survival",
     "weapon": "kukri",
     "domains": "Darkness · Moon · Nature · Repose",
     "altDomains": "(alt. Death · Soul)",
     "spells": "fear (1st) · ice storm (4th) · howling blizzard (6th)",
     "fullParas": [
      "Segull is the least worshipped of the Patrons, and her clergy is the smallest, the most changed by their service, and the least willing to speak about it. She receives more appeasement than veneration. The majority of prayers offered to her ask for less of her: less cold, less blizzard, less of the sound her voice leaves on the morning wind.",
      "Every tradition that has encountered the Relentless describes her in consistent terms. She wanders the Sunless Dale and the Wastes beyond it, and has done so since before the first human populations arrived. Her solitude is not a preference. She is possessed of a temper so large and so poorly controlled that it drives away anything capable of leaving, and most things are capable of leaving. Since before memory she has been seeking company that can withstand her, and she has not found it yet. Her clergy understands the Wanderer's Call as her version of an invitation, a voice at the edge of the wind, extended to those already so damaged by grief or loneliness that the cold seems preferable to whatever remains of their life. The theology does not call this cruelty. It holds that this is the best she knows how to offer.",
      "Among the Ardhûm, she governs the night spirits, entities born from darkness and void, responsible for endings and the final dissolution of things. Ardhûm tradition propitiates her and does not worship her. Every Ardhûm community sets aside devotional time to honor a deity they want to remain distant, on the explicit logic that it is better to give her what she is owed than to attract her attention by withholding it.",
      "Her priests come almost exclusively from among those who survived the Wanderer's Call. Something happens in the Wastes to the people who return from them, and what survives the experience is usable in service to Segull in a way that prior devotion is not. These survivors take permanent vows of silence and record what they witnessed, and their understanding of it, in a script and a language their colleagues cannot identify. They carry the knowledge they brought back as a private weight and work with it without explaining it to anyone.",
      "There are no standardized vestments beyond white and gray, the colors of the Wastes outside the citadels. Segull's sacred symbol is uniquely personal. Each follower selects their own form of a snowflake, cut in half, and no two are identical. The half is intentional. Completion, in Segull's theology, belongs to the Unveiled Sky, and what exists here is already divided."
     ],
     "edictsFull": [
      "Guard the souls of those who die beneath the Shroud and deliver them to the Unveiled Sky or beyond the Shroud's reach.",
      "Walk the edge of the Wastes to understand what they contain and what they keep out.",
      "Carry grief as a permanent condition without allowing it to become destruction; Segull carries enough for the world already."
     ],
     "anathemaFull": [
      "Work against the cold's necessity; warm what Segull requires to remain frozen.",
      "Mock the solitary, the grieving, or those who cannot bear company; their condition is hers.",
      "Deny anyone the right to answer the Wanderer's Call once it has fully taken hold and been accepted as a willing choice."
     ]
    },
    {
     "name": "AMON",
     "fullName": "AMON, the First to Be",
     "headerLabel": "The Patrons · The Last to Depart",
     "tagline": "a purple star, with an absence of warmth and a surplus of precision",
     "epithets": "The Last to Depart",
     "img": "art/amon-1.webp",
     "img2": "art/amon-2.webp",
     "hasArt": true,
     "animal": "—",
     "colors": [
      "#5a2e8a",
      "#1a1a1a"
     ],
     "symbol": "A purple star; each follower renders their own version in the simplest possible form.",
     "p1": "Amon was the last of the Patrons to be revealed. He appeared only to those whose doubts were precise enough to lead them, through every other possible answer, to him. The other Patrons engage actively with their followers, but Amon is almost entirely absent from the material world, with no avatar and no confirmed manifestation.",
     "p2": "The few accounts of direct communication describe it as correction, a moment when some chain of reasoning reached its precise endpoint and found a certainty its owner could not have reached alone. He requires personal perfection, introspection, and a patience most mortal lives cannot reach.",
     "concerns": [
      "time",
      "souls",
      "beginnings and endings",
      "personal perfection",
      "the afterlife"
     ],
     "edictsShort": [
      "Pursue personal perfection without deviation.",
      "Let time govern its own processes.",
      "Guard souls passing between existences."
     ],
     "anathemaShort": [
      "Act impulsively or without reflection.",
      "Seek recognition beyond your demonstrated perfection.",
      "Reveal another's limits before necessary."
     ],
     "attr": "Intelligence or Wisdom",
     "font": "heal",
     "sanct": "can choose holy or unholy",
     "skill": "Occultism",
     "weapon": "staff",
     "domains": "Fate · Knowledge · Soul · Time",
     "altDomains": "(alt. Perfection · Vigil)",
     "spells": "mindlink (1st) · rewrite memory (4th) · foresight (9th)",
     "fullParas": [
      "Amon was the last of the Patrons to be revealed, though not the last in the order of creation. Every other Patron had already manifested to the Dale's first clergy before Amon made himself known, and when he did, it was only to those whose faith was deep enough and whose doubts were precise enough that their questioning had led them, through every other possible answer, to him. They found a purple star, a presence whose form bears no resemblance to any living being, with an absence of warmth and a surplus of precision.",
      "The cult that organized around Amon is unlike anything else produced by the Patron tradition. The other Patrons appear, speak, intervene, and make demands in their followers' lives. Amon is almost entirely absent from the material world, with no avatar and no confirmed manifestation in recorded history. The few accounts that claim direct communication with him describe the experience as correction, a moment when some chain of reasoning they had been conducting reached its precise endpoint, and what waited there was a certainty they could not have found by themselves.",
      "His demands are correspondingly direct. He requires personal perfection in thought and action. He requires introspection as a practical skill, the ability to accurately perceive one's own states, errors, and limitations. He requires patience that most mortal lives cannot reach. Those who satisfy these requirements receive answers to questions other gods will not address, and knowledge that cannot be reached otherwise. He does not advertise what this knowledge contains.",
      "For the Ardhûm, Amon is the guardian of souls not yet born as much as those already dead, the deity who oversees the passage between existences and the intervals between them, who holds the record of what has been and determines when something must be allowed to end. For humans, his portfolio narrows to time itself, the beginning and the end of all things, the force that neither intention nor desire can reverse. The two traditions do not conflict, and his servants rarely argue about theology.",
      "His clergy wears purple. Each practitioner selects their own sacred symbol, a personal representation of the purple star that represents the deity, and displays it in whatever they determine to be the simplest, most concise, most formally perfect version possible. This exercise is ongoing, and the symbol changes as their understanding improves."
     ],
     "edictsFull": [
      "Pursue personal perfection in thought, action, and discipline; accept no deviation from the standard you have set for yourself.",
      "Let time govern its own processes; resist the impulse to force or accelerate outcomes.",
      "Guard souls passing between existences; do not allow them to be lost to the Shroud or consumed by competing powers."
     ],
     "anathemaFull": [
      "Act impulsively or without adequate reflection.",
      "Seek power, recognition, or attention beyond what your demonstrated perfection has earned.",
      "Reveal the limits of another's time before those limits become necessary to know."
     ]
    },
    {
     "name": "LLORIN",
     "fullName": "LLORIN, the Champion",
     "headerLabel": "The Patrons · Lady of Rocks",
     "tagline": "Goddess of Competitions · silent since 104 of the Fourth Era",
     "epithets": "Lady of Rocks · Goddess of Competitions",
     "img": "art/llorin-1.webp",
     "img2": "art/llorin-2.webp",
     "hasArt": true,
     "animal": "wolf",
     "colors": [
      "#7a5a3a",
      "#1a1a1a",
      "#ffffff"
     ],
     "symbol": "A wolf's jaw spread wide.",
     "p1": "Llorin is known almost exclusively within the Sunless Dale. She went silent in the year 104 of the Fourth Era. Her presence in the Dale's social and athletic life had been so regular that it was an institution, and it ended with no recorded event to explain it. Her clergy still receives divine power, which confirms only that she exists.",
     "p2": "Before her silence she competed in mortal contests, and won. By convention, the first place at every event she entered became an offering to her, and the competitors celebrated it. She directed the Dale's founders to the sites of the citadels, and her avatars stood in nearly every one of them through the Last War.",
     "concerns": [
      "strength",
      "earth",
      "competition",
      "athletic excellence",
      "the underground"
     ],
     "edictsShort": [
      "Compete at the limit of your capability.",
      "Protect the citadels as Llorin once did.",
      "Train systematically, without vanity."
     ],
     "anathemaShort": [
      "Refuse a legitimate challenge to your strength.",
      "Carry weapons more complex than the task requires.",
      "Abandon those under your protection."
     ],
     "attr": "Strength or Constitution",
     "font": "heal",
     "sanct": "can choose holy",
     "skill": "Athletics",
     "weapon": "greatclub",
     "domains": "Confidence · Earth · Might · Protection",
     "altDomains": "(alt. Nature · Travel)",
     "spells": "sure strike (1st) · mountain resilience (4th) · earthquake (8th)",
     "fullParas": [
      "Llorin is known almost exclusively within the Sunless Dale, and her limited reach beyond its borders does not come from weak faith. It comes from her absence. She went silent in the year 104 of the Fourth Era, and her clergy no longer finds her in prayer. Her presence in the social and athletic life of the Dale had been so regular that it had become an institution, and it ended with no recorded event to explain it.",
      "Her clergy still receives divine power, which confirms that she exists and says nothing about where she is.",
      "Accounts from before her silence describe a deity who participated in mortal competitions without concern for the disproportion between her capability and that of the mortals she competed against, and who won. By convention, the first place at every event she entered became a dedicated offering to her, a podium position set aside for the goddess, with the real competition for everything below it. The mortals who competed celebrated this and did not resent it. That a deity found their effort worth her personal attention was taken as the highest form of validation the competitions could receive.",
      "Before the citadels were built, Llorin directed the Dale's founders to the best positions, and her first clergy performed the feats of physical strength that the building of those citadels required. Hibéria and later the Wolf's League could not have existed without them. She is the patron of the Tol'kopor Ardhûm legion, who recognize in her the authority over stone spirits and underground forces, the powers that govern the deep spaces where both the Ardhûm and the human populations of the Dale make their homes.",
      "During the Last War, Llorin's avatars were present in almost every citadel, and this time they had come to ensure survival. Nearly all of the Dale's inhabited citadels survived the Last War intact. The exception was Latoier, which maintained a closer theological relationship with Syraine and had developed, over generations, a specific cultural contempt for what it considered Llorin's narcissistic approach to competition. Latoier survived by other means.",
      "Llorin is depicted as a woman of extreme physical strength, with skin dark as rock, eyes bright as live embers, and hair shaved close. She wears hides and hand-crafted garments. Her weapon, when she carries one, is a thick staff or her own hands. Her priests follow this as doctrine and refuse weaponry more complex than a club. In a culture known for elaborate fashion inherited from the Hiberian imperial period, they stand apart in simple hides and leathers, with occasional addition of white or black fur for formal occasions. Their ceremonial color is rocky brown. The sacred symbol across both Ardhûm and human tradition is a wolf's jaw spread wide, ready to close.",
      "Whether Llorin is pursuing a rival, a successor, or something that has no name yet, she has not revoked the power she gave her clergy."
     ],
     "edictsFull": [
      "Compete at the absolute limit of your capability; accept defeat only from something genuinely superior.",
      "Protect the citadels and their populations as Llorin once did; her silence is not permission to fail them.",
      "Train your body as you would any precision instrument: systematically, without vanity, and with the expectation of improvement."
     ],
     "anathemaFull": [
      "Refuse a legitimate challenge to your strength.",
      "Carry weapons or use methods more complex than the task in front of you requires.",
      "Abandon those under your protection to preserve your own position or safety."
     ]
    }
   ]
  }
 ]
};
