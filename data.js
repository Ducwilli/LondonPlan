/*
  PROGRAMME DU VOYAGE — c'est le seul fichier à modifier.

  Pour chaque jour : la liste "lieux", dans l'ordre de visite.
  Pour chaque lieu :
    nom, heure, accroche (1 ligne sur la carte)
    lat, lng      coordonnées (clic droit sur Google Maps > copier les coordonnées)
    photo         chemin d'une image dans le dossier photos/ (facultatif)
    trajet        temps pour venir depuis le lieu précédent (facultatif), ex. "15 min à pied"
    description   2 à 3 phrases
    infos         petites étiquettes pratiques (facultatif)
    histoire      un paragraphe
    vocabulaire   liste de { en, fr }
    plans         liste de { titre, description } : les plans à filmer pour le vlog

  CONTENU D'EXEMPLE : le lundi sert de modèle, il sera remplacé par le vrai programme.
*/
window.VOYAGE = {
  titre: "Londres",
  dates: "21 – 24 déc.",
  jours: [
    {
      court: "Lun 21", long: "Lundi 21", date: "2026-12-21", couleur: "#FF9F1C",
      lieux: [
        {
          nom: "Tower Bridge", heure: "10 h 00", accroche: "Le pont qui se lève",
          lat: 51.5055, lng: -0.0754, photo: "photos/tower-bridge.jpg",
          description: "Le pont le plus célèbre de Londres, avec ses deux tours et ses passerelles vitrées à 42 mètres au-dessus de la Tamise. Souvent confondu avec London Bridge, juste à côté.",
          infos: ["Durée prévue : 1 h 30", "Passerelles payantes"],
          histoire: "Construit entre 1886 et 1894, Tower Bridge a été conçu par l'architecte Horace Jones et l'ingénieur John Wolfe Barry. Ses deux bras, les bascules, se lèvent pour laisser passer les grands bateaux. Son style gothique devait s'accorder avec la Tour de Londres, sa voisine.",
          vocabulaire: [
            { en: "bridge", fr: "pont" },
            { en: "to lift", fr: "se lever (le pont se lève : the bridge lifts)" },
            { en: "walkway", fr: "passerelle" },
            { en: "glass floor", fr: "sol vitré" },
            { en: "Two tickets, please.", fr: "Deux billets, s'il vous plaît." },
            { en: "Could you take a picture of us?", fr: "Pourriez-vous nous prendre en photo ?" }
          ],
          plans: [
            { titre: "Plan large d'arrivée", description: "Le pont en entier depuis la rive sud, vous deux qui entrez dans le cadre." },
            { titre: "Le sol vitré", description: "Caméra pointée vers le bas, vos pieds au-dessus de la Tamise et des voitures." },
            { titre: "Time-lapse de la Tamise", description: "Téléphone posé sur la rambarde, 20 secondes de bateaux qui passent." },
            { titre: "Selfie face caméra", description: "Une phrase chacun sur votre première impression, le pont derrière vous." }
          ]
        },
        {
          nom: "Borough Market", heure: "12 h 30", accroche: "Déjeuner au marché",
          lat: 51.5055, lng: -0.0910, photo: "photos/borough-market.jpg", trajet: "15 min à pied",
          description: "Un marché couvert plein de stands de nourriture du monde entier. Parfait pour goûter un peu de tout et manger debout, comme les Londoniens.",
          infos: ["Durée prévue : 1 h 30", "Horaires de fêtes à vérifier"],
          histoire: "On vend de la nourriture à cet endroit depuis plus de mille ans, ce qui en fait l'un des plus vieux marchés de Londres. Les halles actuelles, en fer et en verre, datent du XIXe siècle.",
          vocabulaire: [
            { en: "stall", fr: "stand" },
            { en: "How much is it?", fr: "C'est combien ?" },
            { en: "Can I try?", fr: "Je peux goûter ?" },
            { en: "to share", fr: "partager" },
            { en: "Card or cash?", fr: "Carte ou espèces ?" }
          ],
          plans: [
            { titre: "Gros plans des stands", description: "Trois ou quatre plans serrés : fromages, pains, plats qui fument." },
            { titre: "La première bouchée", description: "Chacun filme la réaction de l'autre en goûtant." },
            { titre: "Plan de foule", description: "Caméra à hauteur de poitrine, en marchant dans l'allée principale." }
          ]
        },
        {
          nom: "Tate Modern", heure: "14 h 30", accroche: "Art moderne, vue d'en haut",
          lat: 51.5076, lng: -0.0994, photo: "photos/tate-modern.jpg", trajet: "12 min à pied",
          description: "Le grand musée d'art moderne de Londres, dans une ancienne centrale électrique. La collection permanente est gratuite et l'étage panoramique offre une vue sur la Tamise.",
          infos: ["Durée prévue : 2 h", "Collection gratuite"],
          histoire: "Le musée occupe l'ancienne centrale électrique de Bankside, fermée en 1981. Transformée par les architectes Herzog et de Meuron, elle a ouvert en musée en 2000. L'immense Turbine Hall abritait autrefois les turbines.",
          vocabulaire: [
            { en: "free admission", fr: "entrée gratuite" },
            { en: "exhibition", fr: "exposition" },
            { en: "artwork", fr: "œuvre d'art" },
            { en: "viewing level", fr: "étage panoramique" },
            { en: "Where's the lift?", fr: "Où est l'ascenseur ?" }
          ],
          plans: [
            { titre: "Entrée dans le Turbine Hall", description: "Plan large en descendant la rampe, pour montrer l'échelle du lieu." },
            { titre: "Une œuvre coup de cœur", description: "Chacun présente son œuvre préférée en dix secondes." },
            { titre: "Panorama", description: "Lent mouvement de gauche à droite depuis l'étage panoramique." }
          ]
        },
        {
          nom: "St Paul's", heure: "17 h 00", accroche: "Le dôme illuminé",
          lat: 51.5138, lng: -0.0984, photo: "photos/st-pauls.jpg", trajet: "10 min à pied",
          description: "La cathédrale au grand dôme, au bout du Millennium Bridge. Le soir, elle s'illumine et ses marches font un super point de vue.",
          infos: ["Durée prévue : 45 min", "Nuit vers 16 h en décembre"],
          histoire: "La cathédrale actuelle a été dessinée par Christopher Wren après le grand incendie de 1666, et achevée au début du XVIIIe siècle. Pendant le Blitz, en 1940, elle a survécu aux bombardements et est devenue un symbole de résistance.",
          vocabulaire: [
            { en: "dome", fr: "dôme" },
            { en: "steps", fr: "marches" },
            { en: "cathedral", fr: "cathédrale" },
            { en: "What time does it close?", fr: "Ça ferme à quelle heure ?" }
          ],
          plans: [
            { titre: "Traversée du Millennium Bridge", description: "Plan de dos en marchant vers le dôme illuminé." },
            { titre: "Assis sur les marches", description: "Plan fixe de vous deux, la ville qui bouge autour." },
            { titre: "Fin de journée", description: "Une phrase face caméra pour clôturer le premier jour." }
          ]
        }
      ]
    },
    { court: "Mar 22", long: "Mardi 22", date: "2026-12-22", couleur: "#8B5CF6", lieux: [] },
    { court: "Mer 23", long: "Mercredi 23", date: "2026-12-23", couleur: "#14B8A6", lieux: [] },
    { court: "Jeu 24", long: "Jeudi 24", date: "2026-12-24", couleur: "#3B82F6", lieux: [] }
  ]
};
