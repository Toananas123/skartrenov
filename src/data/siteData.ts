export const SITE_INFO = {
  brandName: 'SKartRenov',
  legalName: 'SKARTRENOV',
  legalForm: 'SARL unipersonnelle (EURL)',
  director: 'Sergiy Solodovchuk',
  siren: '880 842 380',
  siret: '880 842 380 00011',
  rcs: 'Créteil B 880 842 380',
  capital: '5 000 €',
  tva: 'FR93 880 842 380',
  ape: '43.33Z — Travaux de revêtement des sols et des murs',
  foundingDate: '21 janvier 2020',
  slogan: 'Révélez le potentiel de votre bien avec une rénovation sur mesure.',
  valueProposition:
    'Un projet de rénovation ? SKartRenov vous accompagne dans vos travaux intérieurs et extérieurs, de la préparation du chantier aux finitions. Présentez-nous votre projet et demandez votre devis.',
  shortIntro:
    'Basée à Boissy-Saint-Léger, SKartRenov réalise des travaux de rénovation pour les particuliers et les professionnels. De la remise en état d’une pièce à la rénovation d’un logement ou d’un local, l’entreprise propose plusieurs prestations complémentaires et adapte son intervention à la nature du projet.',
  phoneDisplay: '06 15 98 89 58',
  phoneHref: 'tel:+33615988958',
  phoneSchema: '+33615988958',
  email: 'sergiy2476@gmail.com',
  emailHref: 'mailto:sergiy2476@gmail.com',
  website: 'https://www.skartrenov.fr/',
  streetAddress: '5 allée des Hêtres',
  postalCode: '94470',
  city: 'Boissy-Saint-Léger',
  department: 'Val-de-Marne (94)',
  region: 'Boissy-Saint-Léger · Sucy-en-Brie · Val-de-Marne',
  hoursShort: 'Lun – Ven : 08h00 – 19h00 · Sam : 08h00 – 18h00',
  hoursDetail: 'Du lundi au vendredi de 08h00 à 19h00 · Samedi de 08h00 à 18h00 · Fermé le dimanche',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=SKartRenov+5+all%C3%A9e+des+H%C3%AAtres+94470+Boissy-Saint-L%C3%A9ger',
  addressNote:
    'Siège social à Boissy-Saint-Léger · Interventions sur rendez-vous dans le Val-de-Marne.',
  logoUrl: '/assets/skartrenov-logo.png',
};

export const IMAGES = {
  heroInterior: '/src/assets/images/skartrenov_hero_interieur_1797851208621.jpg',
  bathroom: '/src/assets/images/skartrenov_salle_de_bains_1797851208198.jpg',
  kitchen: '/src/assets/images/skartrenov_cuisine_mesure_1797851208292.jpg',
  interiorWork: '/src/assets/images/skartrenov_renovation_interieure_1797851209706.jpg',
  terrace: '/src/assets/images/skartrenov_terrasse_exterieur_1797851210847.jpg',
  facadeIte: '/src/assets/images/skartrenov_facade_ite_1797851210161.jpg',
};

export interface ServiceItem {
  id: string;
  index: string;
  category: 'interieur' | 'exterieur';
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  deliverables: string[];
  idealFor: string;
  estimatedDelay: string;
}

export const INTERIOR_SERVICES: ServiceItem[] = [
  {
    id: 'renovation-complete',
    index: '01',
    category: 'interieur',
    title: 'Rénovation immobilière complète',
    shortTitle: 'Rénovation complète',
    tagline: 'Transformation du sol au plafond de maisons, appartements, locaux et bureaux.',
    description:
      'Remise en état globale ou travaux ciblés pour moderniser un logement, réaménager des volumes ou préparer un local professionnel. Nous structurons chaque phase, de la préparation du chantier jusqu’aux finitions.',
    image: IMAGES.heroInterior,
    imageAlt: 'Pièce de vie lumineuse après rénovation complète avec parquet en chêne et baies vitrées anthracite',
    deliverables: [
      'Étude du besoin et cadrage du périmètre des travaux',
      'Dépose, préparation des supports et reprise des volumes',
      'Enchaînement coordonné des lots intérieurs retenus',
      'Contrôle des finitions et réception de chantier',
    ],
    idealFor: 'Maisons, appartements à moderniser, biens locatifs, commerces et bureaux.',
    estimatedDelay: 'Sur devis selon surface',
  },
  {
    id: 'plomberie-salle-de-bains',
    index: '02',
    category: 'interieur',
    title: 'Plomberie et salles de bains',
    shortTitle: 'Salle de bains',
    tagline: 'Création ou rénovation complète de salles de bains et équipements sanitaires.',
    description:
      'Installation et remplacement de douches classiques ou à l’italienne, baignoires, lavabos, éviers, WC, robinetterie, arrivées d’eau, évacuations et ballons d’eau chaude électriques.',
    image: IMAGES.bathroom,
    imageAlt: 'Salle de bains rénovée avec douche à l’italienne, grès cérame clair et robinetterie foncée',
    deliverables: [
      'Douche à l’italienne, receveur classique ou baignoire',
      'Réseaux d’eau, évacuations et pose des sanitaires',
      'Meuble vasque, robinetterie et paroi vitrée',
      'Ballon d’eau chaude électrique et habillage carrelé',
    ],
    idealFor: 'Modernisation d’une salle d’eau, remplacement de baignoire par une douche.',
    estimatedDelay: 'Sur devis selon configuration',
  },
  {
    id: 'cuisine-sur-mesure',
    index: '03',
    category: 'interieur',
    title: 'Cuisine sur mesure de A à Z',
    shortTitle: 'Cuisine',
    tagline: 'De l’implantation à l’installation complète avec plomberie et électricité.',
    description:
      'Prise en charge de la pose et de l’aménagement de votre cuisine : implantation du plan de travail, évier, évacuations de lave-vaisselle, raccordements techniques et intégration de l’électroménager.',
    image: IMAGES.kitchen,
    imageAlt: 'Cuisine sur mesure installée avec meubles anthracite, plan de travail clair et crédence carrelée',
    deliverables: [
      'Implantation fonctionnelle et pose des meubles',
      'Découpe et ajustement du plan de travail et de l’évier',
      'Raccordements plomberie, lave-vaisselle et électroménager',
      'Crédence carrelée, éclairages et prises dédiées',
    ],
    idealFor: 'Création de cuisine neuve ou refonte complète d’un espace existant.',
    estimatedDelay: 'Sur devis selon modèle',
  },
  {
    id: 'electricite',
    index: '04',
    category: 'interieur',
    title: 'Électricité générale',
    shortTitle: 'Électricité',
    tagline: 'Pose d’équipements, réhabilitation de tableaux et mise en sécurité.',
    description:
      'Travaux d’électricité générale intégrés à vos projets de rénovation : ajout de points lumineux et prises, réhabilitation de tableaux électriques et adaptation des circuits aux nouveaux usages.',
    image: IMAGES.interiorWork,
    imageAlt: 'Rénovation intérieure avec éclairage encastré au plafond et finitions murales nettes',
    deliverables: [
      'Remise à niveau et réhabilitation de tableau électrique',
      'Création de circuits pour cuisine, salle de bains ou bureau',
      'Pose d’éclairages encastrés, interrupteurs et prises',
      'Mise en sécurité des installations dans le cadre du chantier',
    ],
    idealFor: 'Logements anciens à moderniser, aménagements de cuisine ou de locaux pros.',
    estimatedDelay: 'Sur devis selon diagnostic',
  },
  {
    id: 'platrerie-cloisons',
    index: '05',
    category: 'interieur',
    title: 'Plâtrerie et plaques de plâtre',
    shortTitle: 'Plâtrerie',
    tagline: 'Création de cloisons, doublages, faux plafonds et confort phonique.',
    description:
      'Redessinez vos espaces intérieurs grâce à la pose de plaques de plâtre : création ou modification de cloisons, doublages isolants, faux plafonds avec spots intégrés et finitions soignées prêtes à peindre.',
    image: IMAGES.interiorWork,
    imageAlt: 'Couloir et salon rénovés avec cloisons lisses, faux plafond à spots et huisseries anthracite',
    deliverables: [
      'Création de cloisons de distribution et redécoupage',
      'Doublages muraux thermiques et amélioration phonique',
      'Faux plafonds droits avec réservation pour éclairage',
      'Bandes, enduits de lissage et préparation avant peinture',
    ],
    idealFor: 'Réagencement de pièces, création de chambre, bureau ou espace commercial.',
    estimatedDelay: 'Sur devis selon surface',
  },
  {
    id: 'revetements-sols-murs',
    index: '06',
    category: 'interieur',
    title: 'Revêtements de murs et de sols',
    shortTitle: 'Sols & murs',
    tagline: 'Peinture, faïence, carrelage, parquet, PVC/lino et enduits décoratifs.',
    description:
      'Activité principale déclarée de SKartRenov (APE 43.33Z), la pose de revêtements met en valeur chaque pièce : peinture intérieure, faïence, crépi, carrelage grand format, parquet, PVC, lino ou moquette.',
    image: IMAGES.interiorWork,
    imageAlt: 'Parquet chêne en point de Hongrie fraîchement posé et murs peints blanc mat',
    deliverables: [
      'Murs : peinture, faïence, crépi et revêtements décoratifs',
      'Sols : carrelage, parquet massif/stratifié, PVC, lino, moquette',
      'Préparation des supports, ragréage et plinthes soignées',
      'Accompagnement sur l’harmonie des teintes et matériaux',
    ],
    idealFor: 'Rafraîchissement complet, remise en état avant location ou finitions neuves.',
    estimatedDelay: 'Sur devis selon surface',
  },
  {
    id: 'menuiseries-isolation',
    index: '07',
    category: 'interieur',
    title: 'Menuiseries et isolation intérieure',
    shortTitle: 'Menuiseries & isolation',
    tagline: 'Fenêtres, baies vitrées, volets roulants, Velux et isolation thermique.',
    description:
      'Remplacement ou pose de menuiseries en PVC, aluminium ou bois (fenêtres, baies vitrées, volets roulants, fenêtres de toit type Velux) et travaux d’isolation des combles, murs, plafonds et sous chape.',
    image: IMAGES.heroInterior,
    imageAlt: 'Baies vitrées coulissantes en aluminium anthracite ouvrant sur terrasse bois',
    deliverables: [
      'Fenêtres, baies vitrées et volets roulants (PVC, alu, bois)',
      'Intégration de fenêtres de toit selon faisabilité',
      'Isolation des combles, murs intérieurs, plafonds et sous chape',
      'Dispositifs de pare-vapeur et finitions des encadrements',
    ],
    idealFor: 'Amélioration du confort thermique, phonique et de la luminosité intérieure.',
    estimatedDelay: 'Sur devis après visite',
  },
];

export const EXTERIOR_SERVICES: ServiceItem[] = [
  {
    id: 'ravalement-facade',
    index: '01',
    category: 'exterieur',
    title: 'Rénovation et ravalement de façade',
    shortTitle: 'Ravalement façade',
    tagline: 'Protection, nettoyage et embellissement durable de vos murs extérieurs.',
    description:
      'Remise en état des façades de maisons individuelles et de locaux professionnels : préparation des supports, reprise des imperfections et application d’enduits ou finitions adaptées à l’architecture locale.',
    image: IMAGES.facadeIte,
    imageAlt: 'Maison individuelle après ravalement de façade en enduit minéral clair et volets anthracite',
    deliverables: [
      'État des lieux des murs extérieurs et points sensibles',
      'Nettoyage, préparation et protection des menuiseries',
      'Reprise des défauts de surface et encadrements',
      'Application du revêtement de finition choisi',
    ],
    idealFor: 'Façades ternies, vieillissantes ou nécessitant une remise en valeur globale.',
    estimatedDelay: 'Sur devis selon surface',
  },
  {
    id: 'isolation-exterieure-ite',
    index: '02',
    category: 'exterieur',
    title: 'Isolation thermique par l’extérieur (ITE)',
    shortTitle: 'Isolation (ITE)',
    tagline: 'Améliorez le confort thermique tout en renouvelant l’aspect de la façade.',
    description:
      'L’isolation thermique par l’extérieur permet de limiter les déperditions de chaleur en hiver et de mieux préserver la fraîcheur en été, sans réduire la surface habitable. Les systèmes et finitions sont définis lors de l’étude.',
    image: IMAGES.facadeIte,
    imageAlt: 'Façade rénovée avec isolation thermique par l’extérieur et enduit clair lisse',
    deliverables: [
      'Étude de la façade et définition du système adapté',
      'Protection des abords, ouvertures et points de liaison',
      'Pose de l’isolant et traitement soigné des angles',
      'Finition minérale ou enduit harmonisé à l’existant',
    ],
    idealFor: 'Maisons peu isolées ou projet combinant ravalement et confort énergétique.',
    estimatedDelay: 'Sur devis après visite technique',
  },
  {
    id: 'terrasses-exterieures',
    index: '03',
    category: 'exterieur',
    title: 'Terrasses bois et dalles sur mesure',
    shortTitle: 'Terrasses',
    tagline: 'Prolongez votre espace de vie vers le jardin avec des finitions propres.',
    description:
      'Création de terrasses extérieures en bois naturel, composite ou dalles selon l’usage souhaité et la configuration de votre terrain. Soin particulier porté à la stabilité du support et aux bordures.',
    image: IMAGES.terrace,
    imageAlt: 'Terrasse extérieure en bois aménagée le long d’une maison en pierre avec jardin',
    deliverables: [
      'Conception adaptée à l’exposition et aux accès existants',
      'Préparation du support et gestion des niveaux',
      'Pose de lames bois/composite ou de dalles extérieures',
      'Finitions de rives, marches et raccordements jardin',
    ],
    idealFor: 'Aménagement de jardin, coin repas extérieur ou remise à neuf d’une terrasse.',
    estimatedDelay: 'Sur devis selon surface',
  },
  {
    id: 'clotures-portails',
    index: '04',
    category: 'exterieur',
    title: 'Clôtures, portails électriques et portes de garage',
    shortTitle: 'Clôtures & portails',
    tagline: 'Délimitez et sécurisez vos extérieurs en harmonie avec votre habitation.',
    description:
      'Installation de clôtures, portails manuels ou électriques et portes de garage sur mesure, pensés pour faciliter le quotidien tout en valorisant la façade côté rue et les limites de propriété.',
    image: IMAGES.terrace,
    imageAlt: 'Clôture contemporaine en aluminium anthracite à lames horizontales et portail assorti',
    deliverables: [
      'Prise de cotes et choix du style en accord avec la maison',
      'Installation de clôtures rigides, lames alu ou murets',
      'Pose de portails battants ou coulissants motorisés',
      'Montage et réglage de portes de garage',
    ],
    idealFor: 'Sécurisation d’entrée, intimité du jardin et harmonisation extérieure.',
    estimatedDelay: 'Sur devis selon modèle',
  },
];

export const ALL_SERVICES: ServiceItem[] = [...INTERIOR_SERVICES, ...EXTERIOR_SERVICES];

export interface ProjectItem {
  id: string;
  title: string;
  city: string;
  citySlug: string;
  category: 'renovation' | 'salle-de-bains' | 'cuisine' | 'facade' | 'exterieur';
  categoryLabel: string;
  summary: string;
  beforeAfterNote: string;
  details: string[];
  image: string;
  imageAlt: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'renovation-complete-boissy',
    title: 'Rénovation intérieure complète d’une maison familiale',
    city: 'Boissy-Saint-Léger',
    citySlug: 'boissy-saint-leger',
    category: 'renovation',
    categoryLabel: 'Rénovation complète',
    summary: 'Ouverture des volumes de séjour, pose de parquet chêne et menuiseries anthracite donnant sur la terrasse.',
    beforeAfterNote: 'Visuel illustratif — portfolio chantier à compléter',
    details: ['Parquet chêne & peinture mate', 'Baies vitrées aluminium', 'Circulation modernisée'],
    image: IMAGES.heroInterior,
    imageAlt: 'Salon entièrement rénové avec parquet chêne et grandes baies vitrées anthracite',
  },
  {
    id: 'salle-de-bains-sucy',
    title: 'Rénovation de salle de bains avec douche à l’italienne',
    city: 'Sucy-en-Brie',
    citySlug: 'sucy-en-brie',
    category: 'salle-de-bains',
    categoryLabel: 'Salle de bains',
    summary: 'Transformation d’une salle d’eau avec carrelage grès cérame grand format, meuble vasque chêne et paroi vitrée.',
    beforeAfterNote: 'Visuel illustratif — photos réelles sur demande',
    details: ['Douche à l’italienne', 'Plomberie & robinetterie', 'Faïence toute hauteur'],
    image: IMAGES.bathroom,
    imageAlt: 'Salle de bains contemporaine avec douche à l’italienne et meuble vasque suspendu en chêne',
  },
  {
    id: 'cuisine-sur-mesure-limeil',
    title: 'Installation de cuisine sur mesure de A à Z',
    city: 'Limeil-Brévannes',
    citySlug: 'limeil-brevannes',
    category: 'cuisine',
    categoryLabel: 'Cuisine',
    summary: 'Implantation optimisée mêlant façades anthracite, touches bois clair, plan de travail quartz et crédence carrelée.',
    beforeAfterNote: 'Visuel illustratif — étude sur plan possible',
    details: ['Pose des meubles & plan', 'Raccordements eau & électricité', 'Crédence & éclairage LED'],
    image: IMAGES.kitchen,
    imageAlt: 'Cuisine sur mesure installée avec façades anthracite, bois clair et plan de travail lumineux',
  },
  {
    id: 'facade-ite-marolles',
    title: 'Ravalement de façade et isolation extérieure (ITE)',
    city: 'Marolles-en-Brie',
    citySlug: 'marolles-en-brie',
    category: 'facade',
    categoryLabel: 'Façade & ITE',
    summary: 'Remise en valeur d’une maison individuelle avec enduit minéral clair et menuiseries coordonnées.',
    beforeAfterNote: 'Visuel illustratif — diagnostic sur place',
    details: ['Préparation des supports', 'Isolation par l’extérieur', 'Finition enduit ton clair'],
    image: IMAGES.facadeIte,
    imageAlt: 'Façade de pavillon rénovée avec enduit clair et volets gris anthracite',
  },
  {
    id: 'terrasse-cloture-villecresnes',
    title: 'Terrasse en bois et clôture aluminium anthracite',
    city: 'Villecresnes',
    citySlug: 'villecresnes',
    category: 'exterieur',
    categoryLabel: 'Extérieurs',
    summary: 'Aménagement complet de la zone jardin : platelage bois naturel, marches d’accès et clôture assortie.',
    beforeAfterNote: 'Visuel illustratif — conception sur mesure',
    details: ['Terrasse bois / composite', 'Clôture à lames aluminium', 'Accès & bordures pavées'],
    image: IMAGES.terrace,
    imageAlt: 'Terrasse en bois naturel et clôture aluminium anthracite dans un jardin résidentiel',
  },
  {
    id: 'platrerie-parquet-creteil',
    title: 'Plâtrerie, peinture intérieure et parquet point de Hongrie',
    city: 'Créteil',
    citySlug: 'creteil',
    category: 'renovation',
    categoryLabel: 'Rénovation complète',
    summary: 'Création de faux plafond avec éclairage encastré, reprise des cloisons et revêtements sols et murs neufs.',
    beforeAfterNote: 'Visuel illustratif — finitions soignées',
    details: ['Faux plafond & spots', 'Peinture mate intérieure', 'Parquet chêne & huisseries'],
    image: IMAGES.interiorWork,
    imageAlt: 'Intérieur rénové avec parquet point de Hongrie, murs blancs et portes anthracite',
  },
];

export const GOOGLE_SATISFACTION_THEMES = [
  {
    title: 'Qualité de réalisation et finitions',
    description: 'Le soin porté aux détails, aux alignements et à la propreté des finitions revient régulièrement dans les retours clients.',
  },
  {
    title: 'Respect des délais et du budget',
    description: 'Un cadrage clair dès le devis permet d’avancer sereinement sur le calendrier convenu et le montant annoncé.',
  },
  {
    title: 'Communication et conseils',
    description: 'Un suivi régulier de l’avancement des travaux et des conseils pratiques sur les matériaux et aménagements.',
  },
  {
    title: 'Polyvalence sur les lots',
    description: 'Une capacité à intervenir sur plusieurs corps de rénovation complémentaires selon la nature du logement ou du local.',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Échange et prise de contact',
    description: 'Appelez le 06 15 98 89 58 ou envoyez votre demande via le formulaire pour présenter votre projet et votre commune.',
  },
  {
    number: '02',
    title: 'Visite et analyse sur place',
    description: 'Découverte des lieux, écoute de vos attentes et évaluation technique des travaux à prévoir (intérieur, façade ou extérieur).',
  },
  {
    number: '03',
    title: 'Devis clair et planification',
    description: 'Présentation détaillée des prestations, matériaux retenus et calendrier prévisionnel avant tout lancement de chantier.',
  },
  {
    number: '04',
    title: 'Travaux, suivi et réception',
    description: 'Exécution soignée de la préparation jusqu’aux finitions, puis visite de réception finale avec vous.',
  },
];

export const HOME_FAQS = [
  {
    question: 'Quels types de travaux réalise SKartRenov ?',
    answer:
      'SKartRenov intervient sur les travaux de rénovation intérieure (rénovation complète, salle de bains, plomberie, électricité, plâtrerie, revêtements de sols et murs, menuiseries, isolation, cuisine sur mesure) ainsi que sur les extérieurs (ravalement de façade, isolation thermique par l’extérieur ITE, terrasses, clôtures, portails et portes de garage).',
  },
  {
    question: 'Travaillez-vous pour les particuliers et les professionnels ?',
    answer:
      'Oui. SKartRenov accompagne aussi bien les particuliers (propriétaires occupants ou bailleurs pour appartements et maisons) que les professionnels (commerces, bureaux et locaux d’activité).',
  },
  {
    question: 'Dans quel secteur intervenez-vous autour de Boissy-Saint-Léger ?',
    answer:
      'Le siège social de SKartRenov est situé au 5 allée des Hêtres à Boissy-Saint-Léger (94470). L’entreprise intervient à Boissy-Saint-Léger, Sucy-en-Brie et dans les communes voisines du Val-de-Marne (94). Contactez-nous pour confirmer la faisabilité selon votre adresse.',
  },
  {
    question: 'Comment obtenir un devis et quels sont vos horaires ?',
    answer:
      'Vous pouvez nous joindre du lundi au vendredi de 08h00 à 19h00 et le samedi de 08h00 à 18h00 (fermé le dimanche) par téléphone au 06 15 98 89 58, par e-mail à sergiy2476@gmail.com ou via le formulaire de devis en ligne.',
  },
  {
    question: 'Puis-je consulter les avis clients et l’identité légale de l’entreprise ?',
    answer:
      'Oui. Les mentions légales complètes (EURL SKARTRENOV, SIREN 880 842 380, créée le 21 janvier 2020) sont accessibles dans le pied de page, et les avis clients évolutifs sont consultables directement sur notre fiche Google.',
  },
];

export const CLIENT_PROFILES = [
  {
    title: 'Particuliers',
    subtitle: 'Maisons, appartements & extérieurs',
    description:
      'Rénovation d’appartement ou de pavillon, cuisine sur mesure, salle de bains, revêtements, façade ou aménagement de jardin.',
    items: [
      'Rénovation complète ou par pièce',
      'Remise en état et modernisation avant relocation',
      'Création de terrasse, clôture ou portail',
    ],
  },
  {
    title: 'Professionnels',
    subtitle: 'Commerces, bureaux & locaux',
    description:
      'Travaux d’aménagement et de rénovation de vos espaces d’accueil, boutiques ou bureaux dans le Val-de-Marne.',
    items: [
      'Cloisons, faux plafonds et revêtements sols / murs',
      'Électricité, plomberie et aménagements fonctionnels',
      'Ravalement et mise en valeur de devantures',
    ],
  },
];
