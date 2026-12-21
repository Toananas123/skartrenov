import { IMAGES } from './siteData';

export interface CitySeoPage {
  slug: string;
  route: string;
  name: string;
  postalCode: string;
  department: string;
  distanceFromBase: string;
  driveTime: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  targetKeywords: string[];
  heroIntro: string;
  localContextTitle: string;
  localContextBody: string;
  housingTypes: string;
  neighborhoods: string[];
  priorityServices: {
    title: string;
    detail: string;
    targetRoute: string;
  }[];
  localProject: {
    title: string;
    description: string;
    image: string;
    imageAlt: string;
  };
  faqs: {
    question: string;
    answer: string;
  }[];
  nearbySlugs: string[];
  mapPos: { x: number; y: number };
}

export const CITIES: CitySeoPage[] = [
  {
    slug: 'boissy-saint-leger',
    route: '/renovation-boissy-saint-leger',
    name: 'Boissy-Saint-Léger',
    postalCode: '94470',
    department: 'Val-de-Marne (94)',
    distanceFromBase: 'Siège social',
    driveTime: 'Sur place',
    seoTitle: 'Entreprise de rénovation à Boissy-Saint-Léger (94470) | SKartRenov',
    metaDescription:
      'SKartRenov, entreprise de rénovation basée au 5 allée des Hêtres à Boissy-Saint-Léger (94470) : rénovation complète, cuisine, salle de bains, façade, ITE et extérieurs. 06 15 98 89 58.',
    h1: 'Entreprise de rénovation à Boissy-Saint-Léger (94470)',
    targetKeywords: [
      'entreprise de rénovation Boissy-Saint-Léger',
      'rénovation complète Boissy-Saint-Léger',
      'salle de bains Boissy-Saint-Léger',
      'terrasse clôture Boissy-Saint-Léger',
    ],
    heroIntro:
      'Implantée au 5 allée des Hêtres à Boissy-Saint-Léger, SKartRenov accompagne les particuliers et les professionnels de la commune pour leurs projets de rénovation intérieure, façade, ITE et aménagements extérieurs.',
    localContextTitle: 'Un acteur de proximité au cœur de Boissy-Saint-Léger',
    localContextBody:
      'Des appartements du secteur de la gare RER A aux pavillons résidentiels de la Haie-Griselle et de la Ferme, les besoins de rénovation à Boissy-Saint-Léger varient entre remise à neuf complète, modernisation de salle de bains ou cuisine, isolation et aménagement de terrasses ou clôtures. Nous adaptons chaque intervention à la configuration exacte du bien.',
    housingTypes: 'Appartements résidentiels, pavillons familiaux, maisons de ville, commerces et bureaux.',
    neighborhoods: ['Centre-ville', 'La Haie-Griselle', 'La Ferme', 'Gare RER A', 'Le Bois de Grosbois'],
    priorityServices: [
      {
        title: 'Rénovation complète d’appartement et maison',
        detail: 'Travaux du sol au plafond : cloisons, revêtements, peinture, parquet, électricité et plomberie.',
        targetRoute: '/renovation-interieure',
      },
      {
        title: 'Cuisine sur mesure et salle de bains',
        detail: 'Création de douche à l’italienne, sanitaires, pose de cuisine complète et raccordements techniques.',
        targetRoute: '/renovation-interieure',
      },
      {
        title: 'Ravalement de façade et ITE',
        detail: 'Embellissement des murs extérieurs et étude d’isolation thermique par l’extérieur.',
        targetRoute: '/facade-exterieurs',
      },
      {
        title: 'Terrasses, clôtures et portails',
        detail: 'Création de terrasses bois ou dalles, pose de clôtures, portails électriques et portes de garage.',
        targetRoute: '/facade-exterieurs',
      },
    ],
    localProject: {
      title: 'Rénovation intérieure lumineuse à Boissy-Saint-Léger',
      description:
        'Exemple de réaménagement complet d’un espace de vie : sols en parquet chêne, murs lissés blanc mat et ouvertures modernes vers l’extérieur.',
      image: IMAGES.heroInterior,
      imageAlt: 'Espace de vie rénové avec parquet chêne et baies vitrées à Boissy-Saint-Léger',
    },
    faqs: [
      {
        question: 'Où est située l’entreprise SKartRenov à Boissy-Saint-Léger ?',
        answer:
          'Le siège social de SKartRenov (EURL SKARTRENOV, SIREN 880 842 380) est domicilié au 5 allée des Hêtres, 94470 Boissy-Saint-Léger. Les visites de chantier se font sur rendez-vous.',
      },
      {
        question: 'Quels projets prenez-vous en charge à Boissy-Saint-Léger ?',
        answer:
          'Nous intervenons pour des travaux ciblés (salle de bains, cuisine, peinture, carrelage, terrasse, clôture) comme pour des rénovations complètes de logements ou locaux professionnels.',
      },
      {
        question: 'Comment demander un devis à Boissy-Saint-Léger ?',
        answer:
          'Appelez directement le 06 15 98 89 58 (lun–ven 08h–19h, sam 08h–18h), écrivez à sergiy2476@gmail.com ou utilisez notre formulaire en ligne.',
      },
    ],
    nearbySlugs: ['sucy-en-brie', 'limeil-brevannes', 'marolles-en-brie', 'villecresnes'],
    mapPos: { x: 265, y: 185 },
  },
  {
    slug: 'sucy-en-brie',
    route: '/renovation-sucy-en-brie',
    name: 'Sucy-en-Brie',
    postalCode: '94370',
    department: 'Val-de-Marne (94)',
    distanceFromBase: '3 km de Boissy',
    driveTime: '8 min',
    seoTitle: 'Rénovation intérieure et extérieure à Sucy-en-Brie (94370) | SKartRenov',
    metaDescription:
      'Entreprise de rénovation à Sucy-en-Brie (94370) : rénovation complète, salle de bains, cuisine, menuiseries, façade / ITE et terrasses. Contact SKartRenov : 06 15 98 89 58.',
    h1: 'Entreprise de rénovation à Sucy-en-Brie (94370)',
    targetKeywords: [
      'rénovation Sucy-en-Brie',
      'rénovation maison Sucy-en-Brie',
      'salle de bains Sucy-en-Brie',
      'façade ITE Sucy-en-Brie',
    ],
    heroIntro:
      'Voisine immédiate de Boissy-Saint-Léger, Sucy-en-Brie fait partie des secteurs prioritaires de SKartRenov pour vos projets de rénovation intérieure, salle de bains, cuisine, façade et extérieurs.',
    localContextTitle: 'Des solutions sur mesure pour le bâti de Sucy-en-Brie',
    localContextBody:
      'Entre les maisons familiales du Coteau, du Grand Val, des Bruyères et le centre-ville ancien, les propriétaires sucyciens recherchent des finitions soignées respectant le caractère de leur logement. SKartRenov accompagne aussi bien la modernisation intérieure que la mise en valeur des façades et terrasses.',
    housingTypes: 'Pavillons de standing, maisons anciennes, appartements familiaux et locaux commerciaux.',
    neighborhoods: ['Centre-ville', 'Le Coteau', 'Les Bruyères', 'Grand Val', 'La Cité Verte', 'Gare de Sucy-Bonneuil'],
    priorityServices: [
      {
        title: 'Rénovation salle de bains et plomberie',
        detail: 'Installation de douche à l’italienne, sanitaires, carrelage, faïence et chauffe-eau.',
        targetRoute: '/renovation-interieure',
      },
      {
        title: 'Cuisine sur mesure de A à Z',
        detail: 'Pose des meubles, plan de travail, évier, évacuations et raccordements électriques.',
        targetRoute: '/renovation-interieure',
      },
      {
        title: 'Revêtements, plâtrerie et menuiseries',
        detail: 'Parquet, carrelage, peinture, cloisons, faux plafonds, fenêtres et volets roulants.',
        targetRoute: '/renovation-interieure',
      },
      {
        title: 'Façade, ITE et aménagements extérieurs',
        detail: 'Ravalement, isolation extérieure, terrasses bois ou dalles, portails et clôtures.',
        targetRoute: '/facade-exterieurs',
      },
    ],
    localProject: {
      title: 'Rénovation de salle de bains contemporaine à Sucy-en-Brie',
      description:
        'Aménagement épuré associant grès cérame clair, douche à l’italienne vitrée et meuble vasque suspendu en chêne.',
      image: IMAGES.bathroom,
      imageAlt: 'Salle de bains rénovée avec douche à l’italienne à Sucy-en-Brie',
    },
    faqs: [
      {
        question: 'Intervenez-vous régulièrement à Sucy-en-Brie ?',
        answer:
          'Oui, Sucy-en-Brie est limitrophe de Boissy-Saint-Léger et représente un secteur historique de SKartRenov pour les rénovations intérieures et extérieures.',
      },
      {
        question: 'Peut-on confier la rénovation d’une salle de bains complète ?',
        answer:
          'Oui, de la plomberie et pose de douche à l’italienne jusqu’aux revêtements carrelés, faïences, éclairages et finitions.',
      },
      {
        question: 'Proposez-vous des devis pour les commerces à Sucy-en-Brie ?',
        answer:
          'Oui, nous intervenons également auprès des professionnels pour les bureaux, boutiques et locaux d’activité.',
      },
    ],
    nearbySlugs: ['boissy-saint-leger', 'bonneuil-sur-marne', 'marolles-en-brie', 'creteil'],
    mapPos: { x: 255, y: 100 },
  },
  {
    slug: 'limeil-brevannes',
    route: '/renovation-limeil-brevannes',
    name: 'Limeil-Brévannes',
    postalCode: '94450',
    department: 'Val-de-Marne (94)',
    distanceFromBase: '2,5 km de Boissy',
    driveTime: '7 min',
    seoTitle: 'Rénovation appartement et maison Limeil-Brévannes (94450) | SKartRenov',
    metaDescription:
      'SKartRenov intervient à Limeil-Brévannes (94450) pour vos travaux de rénovation intérieure, cuisine, salle de bains, sols/murs, façade et extérieurs. 06 15 98 89 58.',
    h1: 'Travaux de rénovation à Limeil-Brévannes (94450)',
    targetKeywords: [
      'rénovation Limeil-Brévannes',
      'cuisine sur mesure Limeil-Brévannes',
      'rénovation appartement 94450',
    ],
    heroIntro:
      'À seulement quelques minutes de Boissy-Saint-Léger, SKartRenov accompagne vos chantiers de rénovation intérieure, cuisine, salle de bains et aménagements extérieurs à Limeil-Brévannes.',
    localContextTitle: 'Un accompagnement fiable pour les logements de Limeil-Brévannes',
    localContextBody:
      'Que ce soit pour remettre à neuf un appartement avant relocation, installer une cuisine fonctionnelle ou moderniser un pavillon des quartiers Saint-Martin ou des Temps Durables, nous cadrons chaque lot avec clarté et soin des finitions.',
    housingTypes: 'Appartements récents ou anciens, pavillons individuels et locaux professionnels.',
    neighborhoods: ['Centre-ville', 'Saint-Martin', 'Les Temps Durables', 'Le Parc', 'Brévannes'],
    priorityServices: [
      {
        title: 'Cuisine sur mesure et raccordements',
        detail: 'Implantation, pose de meubles, plan de travail, évier, plomberie et électricité dédiée.',
        targetRoute: '/renovation-interieure',
      },
      {
        title: 'Rénovation de sols et murs',
        detail: 'Peinture, carrelage, parquet, PVC/lino, faïence et enduits décoratifs.',
        targetRoute: '/renovation-interieure',
      },
      {
        title: 'Plâtrerie, électricité et plomberie',
        detail: 'Création de cloisons, faux plafonds, mise à niveau de tableaux et équipements sanitaires.',
        targetRoute: '/renovation-interieure',
      },
      {
        title: 'Terrasses et clôtures extérieures',
        detail: 'Aménagement de terrasses bois/dalles, portails et clôtures sur mesure.',
        targetRoute: '/facade-exterieurs',
      },
    ],
    localProject: {
      title: 'Aménagement de cuisine sur mesure à Limeil-Brévannes',
      description:
        'Coordination de la pose des meubles, du plan de travail quartz et de l’ensemble des raccordements techniques.',
      image: IMAGES.kitchen,
      imageAlt: 'Cuisine sur mesure installée à Limeil-Brévannes',
    },
    faqs: [
      {
        question: 'Prenez-vous en charge les rénovations avant relocation à Limeil-Brévannes ?',
        answer:
          'Oui, nous accompagnons les propriétaires bailleurs pour la remise en état des sols, murs, cuisines et salles de bains.',
      },
      {
        question: 'Quel est le délai pour convenir d’un rendez-vous sur place ?',
        answer:
          'Étant basés à Boissy-Saint-Léger, nous planifions facilement une visite selon vos disponibilités du lundi au samedi.',
      },
    ],
    nearbySlugs: ['boissy-saint-leger', 'bonneuil-sur-marne', 'villecresnes', 'creteil'],
    mapPos: { x: 155, y: 210 },
  },
  {
    slug: 'marolles-en-brie',
    route: '/renovation-marolles-en-brie',
    name: 'Marolles-en-Brie',
    postalCode: '94440',
    department: 'Val-de-Marne (94)',
    distanceFromBase: '4 km de Boissy',
    driveTime: '9 min',
    seoTitle: 'Entreprise de rénovation Marolles-en-Brie (94440) | SKartRenov',
    metaDescription:
      'SKartRenov réalise vos travaux de rénovation intérieure, ravalement de façade, isolation extérieure (ITE) et terrasses à Marolles-en-Brie (94440). 06 15 98 89 58.',
    h1: 'Rénovation de maison et façade à Marolles-en-Brie (94440)',
    targetKeywords: ['rénovation Marolles-en-Brie', 'ravalement façade Marolles-en-Brie', 'ITE 94440'],
    heroIntro:
      'Commune voisine de Boissy-Saint-Léger, Marolles-en-Brie rassemble des maisons individuelles et résidences familiales pour lesquelles SKartRenov propose des travaux intérieurs et extérieurs soignés.',
    localContextTitle: 'Valorisation intérieure et extérieure des maisons marollaises',
    localContextBody:
      'Le bâti pavillonnaire de Marolles-en-Brie se prête particulièrement aux projets de ravalement de façade, d’isolation thermique par l’extérieur (ITE), de création de terrasse bois et de modernisation intérieure des pièces de vie.',
    housingTypes: 'Pavillons familiaux, maisons de caractère et propriétés avec jardin.',
    neighborhoods: ['Centre-village', 'La Forêt', 'Les Buissons', 'Secteur Grosbois'],
    priorityServices: [
      {
        title: 'Ravalement de façade et ITE',
        detail: 'Remise en état des murs extérieurs et étude d’isolation thermique par l’extérieur.',
        targetRoute: '/facade-exterieurs',
      },
      {
        title: 'Terrasses, portails et clôtures',
        detail: 'Création d’espaces extérieurs durables et sécurisation des accès.',
        targetRoute: '/facade-exterieurs',
      },
      {
        title: 'Rénovation complète intérieure',
        detail: 'Modernisation de séjour, cuisine, salle de bains, sols, peintures et menuiseries.',
        targetRoute: '/renovation-interieure',
      },
      {
        title: 'Isolation et menuiseries',
        detail: 'Fenêtres, baies vitrées, volets roulants et isolation des combles ou murs.',
        targetRoute: '/renovation-interieure',
      },
    ],
    localProject: {
      title: 'Ravalement clair et menuiseries à Marolles-en-Brie',
      description:
        'Embellissement complet de la façade avec enduit minéral clair contrasté par des volets anthracite.',
      image: IMAGES.facadeIte,
      imageAlt: 'Maison rénovée avec ravalement de façade et ITE à Marolles-en-Brie',
    },
    faqs: [
      {
        question: 'Réalisez-vous le ravalement de façade et l’ITE à Marolles-en-Brie ?',
        answer:
          'Oui, nous étudions votre projet de façade et d’isolation thermique par l’extérieur lors de la visite technique afin de définir le système et les finitions adaptés.',
      },
      {
        question: 'Faites-vous aussi les terrasses et clôtures ?',
        answer:
          'Oui, la création de terrasses bois ou dalles ainsi que la pose de clôtures, portails et portes de garage font partie de nos prestations extérieures.',
      },
    ],
    nearbySlugs: ['boissy-saint-leger', 'sucy-en-brie', 'santeny', 'villecresnes'],
    mapPos: { x: 385, y: 155 },
  },
  {
    slug: 'villecresnes',
    route: '/renovation-villecresnes',
    name: 'Villecresnes',
    postalCode: '94440',
    department: 'Val-de-Marne (94)',
    distanceFromBase: '4,5 km de Boissy',
    driveTime: '10 min',
    seoTitle: 'Rénovation intérieure et extérieurs à Villecresnes (94440) | SKartRenov',
    metaDescription:
      'Travaux de rénovation à Villecresnes (94440) : terrasses, clôtures, portails, rénovation de maison, salle de bains et cuisine. Contact SKartRenov : 06 15 98 89 58.',
    h1: 'Travaux de rénovation et extérieurs à Villecresnes (94440)',
    targetKeywords: ['rénovation Villecresnes', 'terrasse bois Villecresnes', 'clôture portail 94440'],
    heroIntro:
      'À 10 minutes de notre siège de Boissy-Saint-Léger, SKartRenov accompagne vos projets de rénovation intérieure et d’aménagements extérieurs à Villecresnes.',
    localContextTitle: 'Des aménagements pensés pour les pavillons de Villecresnes',
    localContextBody:
      'Entre le plateau de Villecresnes, le centre et les quartiers verdoyants, les propriétaires investissent régulièrement dans des terrasses bois, clôtures modernes, rénovations de cuisine ou salle de bains et reprises de façade.',
    housingTypes: 'Pavillons individuels avec jardin, maisons de ville et commerces de proximité.',
    neighborhoods: ['Centre-ville', 'Le Bois d’Auteuil', 'Le Réveillon', 'Les Écoles'],
    priorityServices: [
      {
        title: 'Terrasses bois et dalles',
        detail: 'Aménagement de terrasses sur mesure prolongement naturel de votre séjour.',
        targetRoute: '/facade-exterieurs',
      },
      {
        title: 'Portails électriques et clôtures',
        detail: 'Installation de clôtures aluminium, portails motorisés et portes de garage.',
        targetRoute: '/facade-exterieurs',
      },
      {
        title: 'Rénovation intérieure et revêtements',
        detail: 'Plâtrerie, peinture, carrelage, parquet, électricité et plomberie.',
        targetRoute: '/renovation-interieure',
      },
      {
        title: 'Façade et isolation extérieure',
        detail: 'Ravalement et solutions d’isolation thermique par l’extérieur.',
        targetRoute: '/facade-exterieurs',
      },
    ],
    localProject: {
      title: 'Terrasse bois et clôture anthracite à Villecresnes',
      description:
        'Aménagement complet d’un extérieur familial avec platelage bois et clôture à lames horizontales coordonnées.',
      image: IMAGES.terrace,
      imageAlt: 'Terrasse bois et clôture aluminium moderne à Villecresnes',
    },
    faqs: [
      {
        question: 'Installez-vous des portails électriques et portes de garage à Villecresnes ?',
        answer:
          'Oui, la pose de portails électriques, clôtures et portes de garage fait partie de nos aménagements extérieurs sur mesure.',
      },
      {
        question: 'Peut-on associer une terrasse extérieure et une rénovation intérieure ?',
        answer:
          'Oui, SKartRenov peut planifier l’enchaînement des travaux intérieurs et extérieurs selon votre calendrier.',
      },
    ],
    nearbySlugs: ['boissy-saint-leger', 'marolles-en-brie', 'santeny', 'limeil-brevannes'],
    mapPos: { x: 315, y: 275 },
  },
  {
    slug: 'santeny',
    route: '/renovation-santeny',
    name: 'Santeny',
    postalCode: '94440',
    department: 'Val-de-Marne (94)',
    distanceFromBase: '6 km de Boissy',
    driveTime: '12 min',
    seoTitle: 'Entreprise de rénovation à Santeny (94440) | SKartRenov',
    metaDescription:
      'SKartRenov intervient à Santeny (94440) pour la rénovation de maison, salle de bains, cuisine, façade, ITE et aménagements extérieurs. 06 15 98 89 58.',
    h1: 'Entreprise de rénovation à Santeny (94440)',
    targetKeywords: ['rénovation Santeny', 'entreprise bâtiment Santeny', 'ravalement Santeny'],
    heroIntro:
      'En limite immédiate de Marolles-en-Brie et Villecresnes, Santeny est desservie par SKartRenov pour vos travaux de rénovation intérieure, façade et extérieurs.',
    localContextTitle: 'Un savoir-faire polyvalent pour les propriétés de Santeny',
    localContextBody:
      'Maisons de village, pavillons récents ou bâtisses sur terrain arboré : nous adaptons les matériaux, revêtements et finitions à l’identité de chaque habitation à Santeny.',
    housingTypes: 'Maisons individuelles sur parcelles arborées, bâtisses anciennes et résidences calmes.',
    neighborhoods: ['Centre-village', 'La Croix de Santeny', 'Secteur Marolles / Servon'],
    priorityServices: [
      {
        title: 'Rénovation complète de maison',
        detail: 'Réaménagement intérieur, cloisons, sols, peintures, plomberie et électricité.',
        targetRoute: '/renovation-interieure',
      },
      {
        title: 'Salles de bains et cuisines',
        detail: 'Rénovation esthétique et fonctionnelle avec finitions soignées.',
        targetRoute: '/renovation-interieure',
      },
      {
        title: 'Façade et isolation extérieure',
        detail: 'Ravalement et amélioration thermique des murs extérieurs.',
        targetRoute: '/facade-exterieurs',
      },
      {
        title: 'Terrasses et clôtures',
        detail: 'Création de terrasses bois ou dalles et pose de portails.',
        targetRoute: '/facade-exterieurs',
      },
    ],
    localProject: {
      title: 'Réfection complète d’intérieur à Santeny',
      description:
        'Valorisation des volumes intérieurs par un parquet en chêne, des peintures mates et des huisseries contrastées.',
      image: IMAGES.heroInterior,
      imageAlt: 'Rénovation complète de séjour lumineux à Santeny',
    },
    faqs: [
      {
        question: 'Le secteur de Santeny fait-il partie de votre zone d’intervention ?',
        answer:
          'Oui, Santeny est située à proximité de Boissy-Saint-Léger. Contactez-nous au 06 15 98 89 58 pour confirmer les disponibilités selon la nature de votre projet.',
      },
    ],
    nearbySlugs: ['marolles-en-brie', 'villecresnes', 'boissy-saint-leger', 'sucy-en-brie'],
    mapPos: { x: 445, y: 245 },
  },
  {
    slug: 'bonneuil-sur-marne',
    route: '/renovation-bonneuil-sur-marne',
    name: 'Bonneuil-sur-Marne',
    postalCode: '94380',
    department: 'Val-de-Marne (94)',
    distanceFromBase: '4,5 km de Boissy',
    driveTime: '11 min',
    seoTitle: 'Rénovation intérieure et locaux à Bonneuil-sur-Marne (94380) | SKartRenov',
    metaDescription:
      'Travaux de rénovation à Bonneuil-sur-Marne (94380) pour particuliers et professionnels : appartements, maisons, bureaux, sols, murs et façade. 06 15 98 89 58.',
    h1: 'Rénovation de logements et locaux à Bonneuil-sur-Marne',
    targetKeywords: ['rénovation Bonneuil-sur-Marne', 'rénovation locaux professionnels 94380'],
    heroIntro:
      'Proche de Boissy-Saint-Léger et Sucy-en-Brie, Bonneuil-sur-Marne compte à la fois des logements familiaux et de nombreux espaces professionnels accompagnés par SKartRenov.',
    localContextTitle: 'Habitat résidentiel et espaces d’activité à Bonneuil',
    localContextBody:
      'Nous intervenons aussi bien sur des rénovations d’appartements et de maisons que sur la remise en état ou l’aménagement de bureaux, commerces et locaux professionnels à Bonneuil-sur-Marne.',
    housingTypes: 'Appartements, maisons de ville, commerces, bureaux et locaux d’activité.',
    neighborhoods: ['Centre-ville', 'Le Port', 'Cité Fabien', 'Secteur Marne / N19'],
    priorityServices: [
      {
        title: 'Locaux professionnels et bureaux',
        detail: 'Cloisons, faux plafonds, revêtements durables, électricité et plomberie.',
        targetRoute: '/renovation-interieure',
      },
      {
        title: 'Revêtements de sols et murs',
        detail: 'Peinture, carrelage, parquet, PVC/lino et remise en état complète.',
        targetRoute: '/renovation-interieure',
      },
      {
        title: 'Salles de bains et cuisines',
        detail: 'Installation sanitaire, douche à l’italienne et cuisine équipée.',
        targetRoute: '/renovation-interieure',
      },
      {
        title: 'Façades et menuiseries',
        detail: 'Ravalement extérieur, fenêtres et volets roulants.',
        targetRoute: '/facade-exterieurs',
      },
    ],
    localProject: {
      title: 'Sols, plâtrerie et peinture à Bonneuil-sur-Marne',
      description:
        'Travaux de finition intérieure associant cloisons neuves, éclairages encastrés et parquet chêne.',
      image: IMAGES.interiorWork,
      imageAlt: 'Travaux de plâtrerie, peinture et parquet à Bonneuil-sur-Marne',
    },
    faqs: [
      {
        question: 'Intervenez-vous pour les professionnels à Bonneuil-sur-Marne ?',
        answer:
          'Oui, nous réalisons l’aménagement et la rénovation de bureaux, commerces et locaux d’activité dans le Val-de-Marne.',
      },
    ],
    nearbySlugs: ['sucy-en-brie', 'limeil-brevannes', 'creteil', 'boissy-saint-leger'],
    mapPos: { x: 145, y: 110 },
  },
  {
    slug: 'creteil',
    route: '/renovation-creteil',
    name: 'Créteil',
    postalCode: '94000',
    department: 'Val-de-Marne (94)',
    distanceFromBase: '7 km de Boissy',
    driveTime: '15 min',
    seoTitle: 'Rénovation appartement et bureaux à Créteil (94000) | SKartRenov',
    metaDescription:
      'SKartRenov intervient à Créteil (94000) : rénovation complète d’appartements, salle de bains, cuisine, revêtements sols/murs et locaux professionnels. 06 15 98 89 58.',
    h1: 'Entreprise de rénovation à Créteil (94000)',
    targetKeywords: ['rénovation appartement Créteil', 'rénovation salle de bains Créteil', 'bureaux Créteil 94'],
    heroIntro:
      'Directement reliée à Boissy-Saint-Léger par l’axe N19 et le RER A, Créteil bénéficie de l’intervention de SKartRenov pour vos projets de rénovation intérieure et de locaux professionnels.',
    localContextTitle: 'Modernisation d’appartements et espaces pros à Créteil',
    localContextBody:
      'Des résidences des bords de Marne aux appartements familiaux et bureaux du secteur Échat et Préfecture, SKartRenov prend en charge les travaux de rénovation complète, revêtements, salles de bains et cuisines avec soin et méthode.',
    housingTypes: 'Appartements résidentiels, maisons de ville, bureaux et commerces.',
    neighborhoods: ['Bords de Marne', 'Village', 'Échat', 'Préfecture', 'Mont-Mesly', 'Pointe du Lac'],
    priorityServices: [
      {
        title: 'Rénovation d’appartement à Créteil',
        detail: 'Remise en état globale, cloisons, peinture, sols et mise à niveau électrique/plomberie.',
        targetRoute: '/renovation-interieure',
      },
      {
        title: 'Revêtements sols et murs',
        detail: 'Carrelage, parquet, PVC/lino, faïence et peintures soignées.',
        targetRoute: '/renovation-interieure',
      },
      {
        title: 'Cuisines et salles de bains',
        detail: 'Pose de cuisine complète, douche à l’italienne et sanitaires.',
        targetRoute: '/renovation-interieure',
      },
      {
        title: 'Rénovation de bureaux et boutiques',
        detail: 'Adaptation des volumes et rafraîchissement des espaces professionnels.',
        targetRoute: '/renovation-interieure',
      },
    ],
    localProject: {
      title: 'Plâtrerie, peinture et parquet point de Hongrie à Créteil',
      description:
        'Reprise complète des surfaces murales, faux plafond lumineux et pose de parquet chêne dans un appartement familial.',
      image: IMAGES.interiorWork,
      imageAlt: 'Rénovation intérieure moderne avec parquet point de Hongrie à Créteil',
    },
    faqs: [
      {
        question: 'Vous déplacez-vous jusqu’à Créteil pour un projet de rénovation ?',
        answer:
          'Oui, Créteil est à une quinzaine de minutes de Boissy-Saint-Léger. Appelez-nous au 06 15 98 89 58 pour échanger sur votre projet.',
      },
    ],
    nearbySlugs: ['bonneuil-sur-marne', 'limeil-brevannes', 'sucy-en-brie', 'boissy-saint-leger'],
    mapPos: { x: 75, y: 155 },
  },
];

export function getCityByRoute(route: string): CitySeoPage | undefined {
  return CITIES.find((c) => c.route === route);
}

export function getCityBySlug(slug: string): CitySeoPage | undefined {
  return CITIES.find((c) => c.slug === slug);
}
