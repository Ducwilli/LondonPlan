/*
  PROGRAMME DU VOYAGE — c'est le seul fichier à modifier.

  Pour chaque jour : la liste "lieux", dans l'ordre de visite.
  Pour chaque lieu :
    nom, heure, accroche (1 ligne sur la carte)
    lat, lng      coordonnées (clic droit sur Google Maps > copier les coordonnées)
    photo         chemin d'une image dans le dossier photos/ (facultatif)
    trajet        temps pour venir depuis le lieu précédent (facultatif), ex. "15 min à pied"
    optionnel     true = étape facultative (pas prise en compte pour cadrer la carte)
    description   2 à 3 phrases
    infos         petites étiquettes pratiques (facultatif)
    histoire      un paragraphe
    vocabulaire   liste de { en, fr }
    plans         liste de { titre, description } : les plans à filmer pour le vlog

  Infos pratiques vérifiées le 19 décembre 2026. Les heures sont indicatives.
*/
window.VOYAGE = {
  titre: "Londres",
  dates: "21 – 24 déc.",
  jours: [
    /* ======================= LUNDI 21 ======================= */
    {
      court: "Lun 21", long: "Lundi 21", date: "2026-12-21", couleur: "#FF9F1C",
      lieux: [
        {
          nom: "Gare de Paddington", heure: "vers 15 h 30", accroche: "Trouver l'ours Paddington",
          lat: 51.5171, lng: -0.1774, photo: "photos/paddington.jpg",
          description: "La grande gare victorienne où l'ours Paddington arrive du Pérou dans les livres. Sa statue en bronze attend sur le quai n° 1, sous la grande horloge.",
          infos: ["Quai n° 1, sous l'horloge", "Boutique Paddington dans la gare", "Gratuit"],
          histoire: "Michael Bond a inventé Paddington en 1958 en voyant un ours en peluche seul dans une vitrine, près de cette gare. La statue, signée Marcus Cornish, a été inaugurée par l'auteur lui-même en 2000. La gare, elle, a été dessinée par le grand ingénieur Isambard Kingdom Brunel au milieu du XIXe siècle, avec sa verrière immense.",
          vocabulaire: [
            { en: "platform", fr: "quai" },
            { en: "Where is platform one?", fr: "Où est le quai n° 1 ?" },
            { en: "Please look after this bear.", fr: "Prenez soin de cet ours, s'il vous plaît (l'étiquette de Paddington)." },
            { en: "marmalade sandwich", fr: "sandwich à la marmelade (son goûter préféré)" },
            { en: "Can you take a photo of us?", fr: "Pouvez-vous nous prendre en photo ?" }
          ],
          plans: [
            { titre: "Arrivée sous la verrière", description: "Plan large de la gare en levant la caméra vers le toit en verre et en fer." },
            { titre: "La rencontre", description: "Approche lente vers la statue, puis gros plan sur l'étiquette « Please look after this bear »." },
            { titre: "Photo avec Paddington", description: "Vous deux assis à côté de lui, comme si vous l'adoptiez." }
          ]
        },
        {
          nom: "Winter Wonderland", heure: "vers 17 h 30", accroche: "La grande fête de Noël d'Hyde Park",
          lat: 51.5068, lng: -0.1560, photo: "photos/winter-wonderland.jpg", trajet: "25 min à pied",
          description: "Une immense fête foraine de Noël dans Hyde Park : manèges, patinoire, village bavarois, chalets et lumières partout. C'est encore plus beau de nuit.",
          infos: ["Billet horodaté obligatoire", "Entrée gratuite aux heures creuses", "Ouvert jusqu'à 22 h", "Manèges payants en plus"],
          histoire: "Winter Wonderland s'installe chaque hiver dans Hyde Park depuis 2007, et c'est devenu la plus grande fête de Noël du Royaume-Uni. Hyde Park lui-même était un terrain de chasse d'Henri VIII avant d'ouvrir au public au XVIIe siècle.",
          vocabulaire: [
            { en: "ride", fr: "manège" },
            { en: "ice rink", fr: "patinoire" },
            { en: "mulled wine", fr: "vin chaud" },
            { en: "queue", fr: "file d'attente (to queue : faire la queue)" },
            { en: "Two hot chocolates, please.", fr: "Deux chocolats chauds, s'il vous plaît." },
            { en: "Where is the exit?", fr: "Où est la sortie ?" }
          ],
          plans: [
            { titre: "L'entrée illuminée", description: "Plan large de la porte d'entrée avec toutes les lumières, en marchant vers elle." },
            { titre: "Time-lapse de la grande roue", description: "Téléphone posé, 20 secondes sur la grande roue qui tourne dans la nuit." },
            { titre: "Le vin chaud", description: "Gros plan sur les deux gobelets qui trinquent, la vapeur qui monte." },
            { titre: "Fin du premier jour", description: "Face caméra : une phrase chacun sur votre arrivée à Londres." }
          ]
        }
      ]
    },

    /* ======================= MARDI 22 ======================= */
    {
      court: "Mar 22", long: "Mardi 22", date: "2026-12-22", couleur: "#8B5CF6",
      lieux: [
        {
          nom: "Camden Market", heure: "vers 10 h 00", accroche: "Le marché rock et street food",
          lat: 51.5414, lng: -0.1462, photo: "photos/camden.jpg",
          description: "Un labyrinthe de stands le long du canal : vêtements vintage, objets bizarres et street food du monde entier. Les façades des boutiques de Camden High Street sont décorées de sculptures géantes.",
          infos: ["Ouvert vers 10 h – 18 h", "Gratuit", "Métro : Camden Town"],
          histoire: "Le marché est né en 1974 avec quelques stands d'artisans au bord du canal, à Camden Lock. Il s'est étendu dans les anciennes écuries du Stables Market, où logeaient autrefois les chevaux qui tiraient les péniches. Dans les années 1970 et 1980, Camden est devenu le quartier punk et rock de Londres.",
          vocabulaire: [
            { en: "stall", fr: "stand" },
            { en: "second-hand", fr: "d'occasion" },
            { en: "canal", fr: "canal" },
            { en: "How much is it?", fr: "C'est combien ?" },
            { en: "Can I pay by card?", fr: "Je peux payer par carte ?" }
          ],
          plans: [
            { titre: "Les façades", description: "Plan en contre-plongée sur les sculptures géantes au-dessus des boutiques de High Street." },
            { titre: "Le canal", description: "Plan fixe sur l'écluse de Camden Lock, avec les péniches." },
            { titre: "Chasse au trésor", description: "Chacun choisit un objet improbable sur un stand et le présente en 10 secondes." },
            { titre: "Street food", description: "Gros plan sur votre plat, puis la première bouchée." }
          ]
        },
        {
          nom: "Tour de Londres", heure: "vers 13 h 30", accroche: "Château, corbeaux et joyaux",
          lat: 51.5081, lng: -0.0759, photo: "photos/tour-de-londres.jpg", trajet: "35 min en métro",
          description: "La forteresse la plus célèbre de Londres, au bord de la Tamise. On y voit les joyaux de la Couronne, la Tour blanche, les corbeaux et les Beefeaters en uniforme.",
          infos: ["Mardi : 9 h – 16 h 30", "Dernière entrée 15 h", "Adulte : 38 £", "Prévoir 2 à 3 h", "Pas de grosses valises"],
          histoire: "Guillaume le Conquérant fait construire la Tour blanche après avoir conquis l'Angleterre en 1066. La Tour a servi de palais, de prison et de lieu d'exécution : Anne Boleyn, une épouse d'Henri VIII, y a été décapitée en 1536. Selon la légende, si les corbeaux quittent la Tour, le royaume s'effondrera. On en garde donc toujours au moins six.",
          vocabulaire: [
            { en: "Crown Jewels", fr: "joyaux de la Couronne" },
            { en: "raven", fr: "corbeau" },
            { en: "Beefeater (Yeoman Warder)", fr: "gardien de la Tour" },
            { en: "moat", fr: "douves" },
            { en: "Where do we queue for the Crown Jewels?", fr: "Où fait-on la queue pour les joyaux ?" }
          ],
          plans: [
            { titre: "Les remparts", description: "Plan large de la Tour depuis l'entrée, avec Tower Bridge en arrière-plan." },
            { titre: "Un corbeau", description: "Gros plan sur un corbeau, et une phrase sur la légende face caméra." },
            { titre: "Un Beefeater", description: "Plan sur un gardien en uniforme (demandez avant de filmer de près)." }
          ]
        },
        {
          nom: "South Bank — Winter by the River", heure: "vers 17 h 00", accroche: "Balade de Noël le long de la Tamise",
          lat: 51.5064, lng: -0.1160, photo: "photos/south-bank.jpg", trajet: "40 min à pied le long de la Tamise",
          description: "Depuis la Tour, on longe la Tamise par la rive sud : Tower Bridge, le HMS Belfast, le Shard, puis le Southbank Centre. Là, on tombe sur le marché de Noël en chalets de bois et un parcours d'œuvres lumineuses.",
          infos: ["Marché de Noël jusqu'au 4 janvier", "Parcours lumineux gratuit", "Ouvert le soir"],
          histoire: "Le Southbank Centre a été construit pour le Festival of Britain de 1951, une grande fête qui devait redonner le moral au pays après la guerre. Le Royal Festival Hall date de cette époque. Sous le Queen Elizabeth Hall, les skateurs occupent le même recoin de béton depuis les années 1970.",
          vocabulaire: [
            { en: "riverside", fr: "bord du fleuve" },
            { en: "Christmas market", fr: "marché de Noël" },
            { en: "lights trail", fr: "parcours lumineux" },
            { en: "to stroll", fr: "flâner" },
            { en: "It's freezing!", fr: "Il fait un froid de canard !" }
          ],
          plans: [
            { titre: "Tower Bridge de nuit", description: "Plan fixe en traversant, le pont illuminé derrière vous." },
            { titre: "Marche le long du fleuve", description: "Caméra à la main, en marchant, les reflets des lumières sur la Tamise." },
            { titre: "Le marché en chalets", description: "Panoramique lent sur les chalets et les guirlandes." },
            { titre: "Les skateurs", description: "Quelques secondes au ralenti sous le Queen Elizabeth Hall." }
          ]
        }
      ]
    },

    /* ======================= MERCREDI 23 ======================= */
    {
      court: "Mer 23", long: "Mercredi 23", date: "2026-12-23", couleur: "#14B8A6",
      lieux: [
        {
          nom: "Buckingham Palace", heure: "vers 10 h 15", accroche: "La relève de la garde à 11 h",
          lat: 51.5014, lng: -0.1419, photo: "photos/buckingham.jpg",
          description: "Le palais du roi à Londres. Mercredi 23, la relève de la garde est prévue à 11 h : les soldats en tunique rouge et bonnet à poils défilent avec la fanfare.",
          infos: ["Relève prévue à 11 h", "Arriver vers 10 h 15", "Gratuit", "Horaire à revérifier le matin même"],
          histoire: "Le palais devient la résidence officielle des souverains en 1837, avec la reine Victoria. Il compte 775 pièces. Quand le roi est présent, c'est son étendard royal qui flotte sur le toit, sinon c'est l'Union Jack.",
          vocabulaire: [
            { en: "Changing of the Guard", fr: "relève de la garde" },
            { en: "bearskin", fr: "bonnet à poils des gardes" },
            { en: "railings", fr: "grilles" },
            { en: "marching band", fr: "fanfare" },
            { en: "What time does it start?", fr: "Ça commence à quelle heure ?" }
          ],
          plans: [
            { titre: "Le palais en entier", description: "Plan large depuis le Victoria Memorial, avant que la foule arrive." },
            { titre: "Le défilé", description: "Plan fixe sur les gardes qui passent avec la fanfare." },
            { titre: "Le détail", description: "Gros plan sur un bonnet à poils ou une tunique rouge." }
          ]
        },
        {
          nom: "St James's Park", heure: "vers 12 h 00", accroche: "Le parc aux pélicans",
          lat: 51.5025, lng: -0.1340, photo: "photos/st-james.jpg", trajet: "5 min à pied",
          description: "Le parc juste à côté du palais, avec son lac, ses écureuils et ses pélicans. Le Blue Bridge offre une vue sur Buckingham d'un côté et sur Whitehall de l'autre.",
          infos: ["Gratuit", "Pélicans nourris vers 14 h 30"],
          histoire: "C'est le plus ancien des parcs royaux de Londres : Henri VIII en a fait l'acquisition en 1532. Les premiers pélicans ont été offerts par un ambassadeur russe en 1664, et il y en a toujours depuis.",
          vocabulaire: [
            { en: "pelican", fr: "pélican" },
            { en: "squirrel", fr: "écureuil" },
            { en: "lake", fr: "lac" },
            { en: "Please don't feed the birds.", fr: "Merci de ne pas nourrir les oiseaux." }
          ],
          plans: [
            { titre: "La vue du Blue Bridge", description: "Plan fixe sur le palais au bout du lac." },
            { titre: "Un écureuil", description: "Gros plan, caméra basse, sans bouger." },
            { titre: "Balade", description: "Plan de dos de vous deux sur l'allée, main dans la main." }
          ]
        },
        {
          nom: "Big Ben", heure: "vers 12 h 45", accroche: "L'horloge la plus célèbre du monde",
          lat: 51.5007, lng: -0.1246, photo: "photos/big-ben.jpg", trajet: "15 min à pied",
          description: "La tour de l'horloge du Parlement, au bord de la Tamise. Le meilleur point de vue est le pont de Westminster, ou la rive d'en face.",
          infos: ["Vue gratuite de l'extérieur", "Les cloches sonnent tous les quarts d'heure"],
          histoire: "Big Ben, c'est en réalité le nom de la grosse cloche, pas de la tour. La tour a été achevée en 1859 et rebaptisée Elizabeth Tower en 2012, pour le jubilé de la reine Elizabeth II. Elle a eu droit à une grande restauration de 2017 à 2022.",
          vocabulaire: [
            { en: "clock tower", fr: "tour de l'horloge" },
            { en: "bell", fr: "cloche" },
            { en: "Houses of Parliament", fr: "le Parlement" },
            { en: "to chime", fr: "sonner (pour une horloge)" }
          ],
          plans: [
            { titre: "Le carillon", description: "Filmez au moment où l'heure sonne, avec le son." },
            { titre: "Depuis le pont", description: "Plan large avec la Tamise et un bus rouge qui passe devant." }
          ]
        },
        {
          nom: "London Eye", heure: "vers 13 h 15", accroche: "Londres vue d'en haut",
          lat: 51.5033, lng: -0.1196, photo: "photos/london-eye.jpg", trajet: "10 min à pied",
          description: "La grande roue au bord de la Tamise. Un tour dure 30 minutes dans une cabine vitrée, avec une vue sur tout Londres.",
          infos: ["Réserver un créneau", "Ouvert jusqu'à 20 h 30 le 23", "Un tour = 30 min"],
          histoire: "Le London Eye a été construit pour fêter l'an 2000. Il mesure 135 mètres et compte 32 cabines, une par arrondissement de Londres. On a sauté le numéro 13 par superstition.",
          vocabulaire: [
            { en: "capsule", fr: "cabine" },
            { en: "view", fr: "vue" },
            { en: "skyline", fr: "silhouette de la ville" },
            { en: "We have a booking at 1 pm.", fr: "On a une réservation à 13 h." }
          ],
          plans: [
            { titre: "La montée", description: "Time-lapse depuis la cabine pendant tout le tour (téléphone posé contre la vitre)." },
            { titre: "Tout en haut", description: "Panoramique lent sur Big Ben et le Parlement." },
            { titre: "Vos réactions", description: "Face caméra, tout en haut : ce que vous voyez." }
          ]
        },
        {
          nom: "Neal's Yard", heure: "vers 15 h 00", accroche: "La petite cour colorée",
          lat: 51.5144, lng: -0.1265, photo: "photos/neals-yard.jpg", trajet: "25 min à pied",
          description: "Une minuscule cour cachée entre deux rues, aux façades peintes de toutes les couleurs. C'est l'un des coins les plus photogéniques de Londres.",
          infos: ["Gratuit", "Entrée par Short's Gardens ou Monmouth Street"],
          histoire: "La cour porte le nom de Thomas Neale, qui a aménagé le quartier au XVIIe siècle. Dans les années 1970, elle est devenue un repaire de boutiques bio et alternatives, comme la fromagerie Neal's Yard Dairy, qui est née ici.",
          vocabulaire: [
            { en: "courtyard", fr: "cour" },
            { en: "colourful", fr: "coloré (orthographe britannique)" },
            { en: "hidden gem", fr: "pépite cachée" },
            { en: "cosy", fr: "douillet, chaleureux" }
          ],
          plans: [
            { titre: "L'entrée dans la cour", description: "Plan en marchant par le petit passage, la couleur qui apparaît." },
            { titre: "Les façades", description: "Contre-plongée lente sur les fenêtres et les jardinières." }
          ]
        },
        {
          nom: "Covent Garden", heure: "vers 15 h 45", accroche: "Le grand sapin et les artistes de rue",
          lat: 51.5117, lng: -0.1240, photo: "photos/covent-garden.jpg", trajet: "5 min à pied",
          description: "Une grande place piétonne avec son marché couvert, ses boutiques et ses artistes de rue. À Noël, on y trouve un sapin géant et des décorations sous la halle.",
          infos: ["Marché de Noël jusqu'à 21 h", "Spectacles de rue gratuits"],
          histoire: "La place a été dessinée dans les années 1630 par l'architecte Inigo Jones, sur le modèle des places italiennes. Pendant trois siècles, elle a abrité le grand marché aux fruits et légumes de Londres, qui a déménagé en 1974.",
          vocabulaire: [
            { en: "street performer", fr: "artiste de rue" },
            { en: "piazza", fr: "place piétonne" },
            { en: "Christmas tree", fr: "sapin de Noël" },
            { en: "bauble", fr: "boule de Noël" },
            { en: "That was amazing!", fr: "C'était génial !" }
          ],
          plans: [
            { titre: "Le sapin géant", description: "Plan en contre-plongée du sapin illuminé." },
            { titre: "Un artiste de rue", description: "Quelques secondes du spectacle et la réaction du public." },
            { titre: "Sous la halle", description: "Panoramique sous les décorations suspendues." }
          ]
        },
        {
          nom: "Hamleys", heure: "vers 16 h 30", accroche: "Le plus vieux magasin de jouets",
          lat: 51.5128, lng: -0.1404, photo: "photos/hamleys.jpg", trajet: "20 min à pied",
          description: "Sept étages de jouets sur Regent Street, avec des vendeurs qui font des démonstrations partout. Un vrai retour en enfance.",
          infos: ["Gratuit", "Très fréquenté avant Noël"],
          histoire: "William Hamley a ouvert sa première boutique de jouets en 1760, sous le nom de « Noah's Ark ». C'est aujourd'hui le plus ancien magasin de jouets au monde encore en activité. Il est installé sur Regent Street depuis 1881.",
          vocabulaire: [
            { en: "toy shop", fr: "magasin de jouets" },
            { en: "teddy bear", fr: "ours en peluche" },
            { en: "floor", fr: "étage" },
            { en: "Which floor is the Lego?", fr: "Les Lego sont à quel étage ?" }
          ],
          plans: [
            { titre: "La vitrine", description: "Plan large de la façade et de la vitrine de Noël." },
            { titre: "Une démonstration", description: "Gros plan sur un vendeur qui fait voler ou rouler un jouet." },
            { titre: "Le cadeau", description: "Chacun choisit un jouet pour l'autre en 30 secondes." }
          ]
        },
        {
          nom: "Regent Street, Carnaby et Piccadilly", heure: "vers 17 h 30", accroche: "Les illuminations de Noël",
          lat: 51.5100, lng: -0.1345, photo: "photos/piccadilly.jpg", trajet: "10 min à pied",
          description: "La plus belle balade lumineuse de Londres. Les anges géants de Regent Street, les décorations de Carnaby Street, puis les écrans de Piccadilly Circus.",
          infos: ["Gratuit", "À faire à la nuit tombée"],
          histoire: "Regent Street a été tracée au début du XIXe siècle par l'architecte John Nash pour le prince régent, le futur George IV. Carnaby Street était le cœur du « Swinging London » des années 1960. À Piccadilly Circus, la statue dorée qu'on appelle Eros représente en fait son frère Antéros.",
          vocabulaire: [
            { en: "Christmas lights", fr: "illuminations de Noël" },
            { en: "angel", fr: "ange" },
            { en: "crossroads", fr: "carrefour" },
            { en: "billboard", fr: "panneau publicitaire" }
          ],
          plans: [
            { titre: "Les anges de Regent Street", description: "Plan en marchant au milieu de la rue, caméra vers le haut." },
            { titre: "Carnaby Street", description: "Plan fixe sous les décorations, les gens qui passent." },
            { titre: "Piccadilly Circus", description: "Time-lapse des écrans et des bus rouges." }
          ]
        },
        {
          nom: "Leicester Square et Soho", heure: "vers 18 h 30", accroche: "Cinémas, Chinatown et soirée",
          lat: 51.5103, lng: -0.1301, photo: "photos/leicester-square.jpg", trajet: "5 min à pied",
          description: "La place des avant-premières de cinéma, juste à côté de Chinatown et des petites rues animées de Soho. Parfait pour dîner et finir la journée.",
          infos: ["Marché de Noël sur la place", "Chinatown à 2 min"],
          histoire: "Leicester Square accueille les grandes avant-premières de films depuis des décennies. Sur la place, des statues de héros de cinéma, dont Paddington, ont été installées en 2020. Il pourrait y avoir ici une deuxième statue de Paddington à trouver. Soho, lui, a toujours été le quartier des théâtres, de la musique et de la vie nocturne.",
          vocabulaire: [
            { en: "film premiere", fr: "avant-première" },
            { en: "Chinatown", fr: "quartier chinois" },
            { en: "A table for two, please.", fr: "Une table pour deux, s'il vous plaît." },
            { en: "Could we have the bill, please?", fr: "On pourrait avoir l'addition ?" }
          ],
          plans: [
            { titre: "Les lanternes de Chinatown", description: "Plan en contre-plongée sur les lanternes rouges de Gerrard Street." },
            { titre: "Chercher Paddington", description: "Si sa statue est sur la place, refaire la même photo qu'à la gare." },
            { titre: "Le dîner", description: "Plan sur la table, puis une phrase chacun sur la journée." }
          ]
        },
        {
          nom: "Christmas at Kew", heure: "vers 20 h 00", accroche: "Parcours lumineux (si on a la force)", optionnel: true,
          lat: 51.4787, lng: -0.2956, photo: "photos/kew.jpg", trajet: "45 min en métro",
          description: "Un parcours d'environ 3 km dans les jardins botaniques de Kew, illuminés de milliers de lumières et d'installations. Pour finir la journée en beauté si vous avez encore de l'énergie.",
          infos: ["Optionnel", "Billet à réserver, à partir de 36 £", "Créneaux de 16 h 20 à 22 h", "Métro : Kew Gardens (District line)"],
          histoire: "Les jardins de Kew sont classés au patrimoine mondial de l'UNESCO et abritent l'une des plus grandes collections de plantes au monde. Leur Palm House, une immense serre en verre et en fer du milieu du XIXe siècle, est illuminée pendant le parcours de Noël.",
          vocabulaire: [
            { en: "botanical gardens", fr: "jardins botaniques" },
            { en: "greenhouse", fr: "serre" },
            { en: "light show", fr: "spectacle de lumières" },
            { en: "Is this the way to the exit?", fr: "C'est par là, la sortie ?" }
          ],
          plans: [
            { titre: "Le tunnel de lumière", description: "Plan en marchant dans une allée illuminée, caméra stable." },
            { titre: "La Palm House", description: "Plan large de la serre éclairée, avec son reflet dans le bassin." }
          ]
        }
      ]
    },

    /* ======================= JEUDI 24 ======================= */
    {
      court: "Jeu 24", long: "Jeudi 24", date: "2026-12-24", couleur: "#3B82F6",
      lieux: [
        {
          nom: "Notting Hill", heure: "vers 9 h 30", accroche: "Les maisons pastel",
          lat: 51.5129, lng: -0.2015, photo: "photos/notting-hill.jpg",
          description: "Un quartier chic de l'ouest de Londres aux maisons de toutes les couleurs. Il a été rendu célèbre par le film « Coup de foudre à Notting Hill ».",
          infos: ["Gratuit", "Métro : Notting Hill Gate", "Rester discret devant les maisons"],
          histoire: "Notting Hill était un quartier ouvrier où s'est installée une grande communauté caribéenne après la guerre. C'est elle qui a lancé en 1966 le Carnaval de Notting Hill, aujourd'hui l'un des plus grands carnavals de rue d'Europe. Le film de 1999 a rendu ses façades célèbres dans le monde entier.",
          vocabulaire: [
            { en: "terraced houses", fr: "maisons mitoyennes" },
            { en: "pastel", fr: "pastel" },
            { en: "neighbourhood", fr: "quartier" },
            { en: "front door", fr: "porte d'entrée" }
          ],
          plans: [
            { titre: "La rue colorée", description: "Plan large d'une rangée de maisons pastel." },
            { titre: "Les portes", description: "Série de gros plans rapides sur des portes de couleurs différentes (pour un montage rythmé)." }
          ]
        },
        {
          nom: "Portobello Road", heure: "vers 10 h 30", accroche: "Le marché, le jeudi jusqu'à 13 h", trajet: "5 min à pied",
          lat: 51.5163, lng: -0.2055, photo: "photos/portobello.jpg",
          description: "La célèbre rue-marché de Notting Hill, avec ses stands de fruits, de vêtements, de brocante, et ses boutiques d'antiquités. Le jeudi, le marché ferme à 13 h, donc il faut y aller le matin.",
          infos: ["Marché le jeudi : 9 h – 13 h", "Veille de Noël : horaires à vérifier", "Antiquités surtout le samedi"],
          histoire: "Portobello Road était un chemin de campagne avant de devenir, au XIXe siècle, une rue commerçante. Le marché aux antiquités s'est développé dans les années 1940 et 1950. C'est aujourd'hui l'un des plus grands marchés d'antiquités au monde.",
          vocabulaire: [
            { en: "antiques", fr: "antiquités" },
            { en: "vintage", fr: "vintage, rétro" },
            { en: "to haggle", fr: "marchander" },
            { en: "Is this the last price?", fr: "C'est votre dernier prix ?" },
            { en: "Merry Christmas!", fr: "Joyeux Noël !" }
          ],
          plans: [
            { titre: "Le panneau Portobello Road", description: "Plan fixe sur le panneau de rue, puis vous qui passez devant." },
            { titre: "Les stands", description: "Plan en marchant au milieu du marché." },
            { titre: "Le mot de la fin", description: "Face caméra : votre moment préféré du voyage, pour clôturer le vlog." }
          ]
        }
      ]
    }
  ]
};

/* Crédits des photos (Wikimedia Commons). Obligatoires pour les licences CC : ne pas supprimer. */
window.CREDITS = {
  "photos/tour-de-londres.jpg": { auteur: "Bob Collowan", licence: "CC BY-SA 3.0", lien: "https://commons.wikimedia.org/wiki/File:Tower_of_London_viewed_from_the_River_Thames.jpg" },
  "photos/winter-wonderland.jpg": { auteur: "Garry Knight", licence: "CC BY-SA 2.0", lien: "https://commons.wikimedia.org/wiki/File:Hyde_Park_Winter_Wonderland_2011_-_37.jpg" },
  "photos/st-james.jpg": { auteur: "Colin", licence: "CC BY-SA 3.0", lien: "https://commons.wikimedia.org/wiki/File:St_James%27s_Park_Lake_%E2%80%93_East_from_the_Blue_Bridge_-_2012-10-06.jpg" },
  "photos/covent-garden.jpg": { auteur: "The wub", licence: "CC BY-SA 4.0", lien: "https://commons.wikimedia.org/wiki/File:Covent_Garden_Christmas_tree_2022.jpg" },
  "photos/hamleys.jpg": { auteur: "Matt Brown", licence: "CC BY 4.0", lien: "https://commons.wikimedia.org/wiki/File:Hamleys%2C_Regent_Street_2026-04-01.jpg" },
  "photos/kew.jpg": { auteur: "tanja-mueller.eu", licence: "CC BY 2.0", lien: "https://commons.wikimedia.org/wiki/File:2024-12-02_Christmas_at_Kew_garden_-_13.jpg" },
  "photos/portobello.jpg": { auteur: "Justgravy", licence: "CC BY-SA 4.0", lien: "https://commons.wikimedia.org/wiki/File:Portobello-road-market-2.jpg" },
  "photos/paddington.jpg": { auteur: "Matt Brown", licence: "CC BY 2.0", lien: "https://commons.wikimedia.org/wiki/File:Paddington_statue_at_Paddington.jpg" },
  "photos/camden.jpg": { auteur: "Rossographer", licence: "CC BY-SA 2.0", lien: "https://commons.wikimedia.org/wiki/File:Camden_Market%2C_London_-_geograph.org.uk_-_6066917.jpg" },
  "photos/buckingham.jpg": { auteur: "Diliff", licence: "CC BY-SA 3.0", lien: "https://commons.wikimedia.org/wiki/File:Buckingham_Palace_from_gardens%2C_London%2C_UK_-_Diliff.jpg" },
  "photos/big-ben.jpg": { auteur: "Colin", licence: "CC BY-SA 4.0", lien: "https://commons.wikimedia.org/wiki/File:Big_Ben_at_sunset_-_2014-10-27_17-30.jpg" },
  "photos/london-eye.jpg": { auteur: "Diliff", licence: "GFDL", lien: "https://commons.wikimedia.org/wiki/File:London_Eye_Twilight_April_2006.jpg" },
  "photos/neals-yard.jpg": { auteur: "Editor5807", licence: "CC BY-SA 3.0", lien: "https://commons.wikimedia.org/wiki/File:Covent_Garden_Neal%27s_Yard_Christmas_tree_2011.JPG" },
  "photos/piccadilly.jpg": { auteur: "Oast House Archive", licence: "CC BY-SA 2.0", lien: "https://commons.wikimedia.org/wiki/File:Regent_Street_Christmas_Lights_2016_-_geograph.org.uk_-_5233956.jpg" },
  "photos/leicester-square.jpg": { auteur: "Danjamz (Wikipedia)", licence: "Public domain", lien: "https://commons.wikimedia.org/wiki/File:Leicester_Square_Odeon.jpg" },
  "photos/notting-hill.jpg": { auteur: "Bex Walton", licence: "CC BY 2.0", lien: "https://commons.wikimedia.org/wiki/File:Colourful_houses_in_Lancaster_Road%2C_Notting_Hill_-_2020-07-05.jpg" },
  "photos/south-bank.jpg": { auteur: "Andreas Praefcke", licence: "CC BY 3.0", lien: "https://commons.wikimedia.org/wiki/File:Royal_Festival_Hall_2011.jpg" }
};
