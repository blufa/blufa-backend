// Valeurs de départ, reprises telles quelles du contenu actuel de blufa-site.
// Utilisées à la fois par le service (création du singleton au premier accès)
// et par le script de seed, pour qu'il n'existe qu'une seule source de vérité.

export const SITE_CONTENT_DEFAULTS = {
  home: {
    heroKicker: 'Blufa Group',
    heroTitleLine1: 'Voir loin.',
    heroTitleLine2: 'Bâtir solide.',
    heroDescription:
      'Groupe guinéen fondé à Coyah, Blufa Group conçoit des solutions numériques pour les entreprises et les institutions, forme les compétences de demain et prépare ses futurs pôles d’activité.',
    heroImage: 'https://images.unsplash.com/photo-1573164574572-cb89e39749b4?auto=format&fit=crop&w=1600&q=70',
    groupeTeaser:
      'Blufa Group est une société guinéenne fondée par un ingénieur informaticien. Son activité est aujourd’hui le numérique : logiciels, infrastructures, conseil et formation. Le groupe se structure pour accueillir de nouveaux pôles dans les années à venir.',
    groupeImageMain: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=70',
    groupeImageSecondary:
      'https://images.unsplash.com/photo-1573167101669-476636b96cea?auto=format&fit=crop&w=900&q=70',
    polesIntro:
      'Les statuts de Blufa Group prévoient son développement dans d’autres secteurs. Ces activités ne sont pas encore lancées ; elles seront ouvertes progressivement.',
    poles: [
      { title: 'Agriculture', description: 'Production végétale et intrants.' },
      { title: 'Élevage', description: 'Aviculture, bétail, pisciculture.' },
      { title: 'Agro-transformation', description: 'Transformation et distribution.' },
      { title: 'Énergie', description: 'Solaire et énergies renouvelables.' },
    ],
  },
  groupe: {
    heroTitle: 'Une entreprise guinéenne construite pour durer.',
    heroDescription:
      'Blufa Group est née du métier de son fondateur, l’ingénierie informatique. Son ambition : bâtir un groupe diversifié au service de l’économie guinéenne.',
    heroImage: 'https://images.unsplash.com/photo-1622295023825-6e319464b810?auto=format&fit=crop&w=1800&q=70',
    introImage: 'https://images.unsplash.com/photo-1622295023825-6e319464b810?auto=format&fit=crop&w=1600&q=70',
    mission:
      'Apporter aux entreprises et aux institutions des solutions numériques fiables, et former les compétences dont le pays a besoin.',
    vision:
      'Devenir un groupe multisectoriel de référence en Guinée, présent dans le numérique, l’agriculture, l’élevage et les services, avec la même exigence de méthode dans chaque métier.',
    devise: 'Voir loin. Bâtir solide.',
    direction: {
      nom: 'Jean Claude CAMARA',
      titre: 'Fondateur et Gérant',
      sousTitre: 'Ingénieur informaticien',
      photoUrl: null,
    },
    legal: [
      { label: 'Dénomination', value: 'BLUFA GROUP SARLU' },
      { label: 'Forme', value: 'SARL unipersonnelle (OHADA)' },
      { label: 'Capital social', value: '1 000 000 GNF' },
      { label: 'Siège', value: 'Quartier Somayah, Commune de Coyah' },
      { label: 'Durée', value: '99 ans' },
      { label: 'Gérant', value: 'M. Jean Claude CAMARA' },
    ],
  },
  expertises: {
    heroTitle: 'Solutions numériques pour les organisations.',
    heroDescription:
      'Logiciels sur mesure, ERP, infrastructures, conseil et formation, pour les entreprises privées comme pour le secteur public.',
    heroImage: 'https://images.unsplash.com/photo-1573164574397-dd250bc8a598?auto=format&fit=crop&w=1800&q=70',
  },
  carrieres: {
    heroTitle: 'Rejoindre Blufa Group',
    heroDescription:
      'Développeurs, techniciens réseaux, formateurs : nous recrutons au rythme de notre croissance.',
    heroImage: 'https://images.unsplash.com/photo-1573164574511-73c773193279?auto=format&fit=crop&w=1800&q=70',
    intro:
      'Nous recrutons au fil du développement du groupe : développeurs, techniciens réseaux, formateurs, profils administratifs. Aucune offre n’est ouverte pour le moment ; les candidatures spontanées sont étudiées.',
    email: 'jeccam38@gmail.com',
  },
  contact: {
    heroTitle: 'Parlons de votre projet',
    heroDescription: 'Devis, appel d’offres, partenariat ou formation : réponse sous 48 heures ouvrées.',
    heroImage: 'https://images.unsplash.com/photo-1622295023876-0cdf583c41f6?auto=format&fit=crop&w=1800&q=70',
    intro:
      'Demande de devis, appel d’offres, partenariat ou question sur une formation : nous répondons à chaque message.',
    phone: '+224 614 32 42 99',
    whatsapp: '224614324299',
    email: 'jeccam38@gmail.com',
    address: 'Quartier Somayah, Commune de Coyah\nRépublique de Guinée',
    mapImage: '',
  },
  formations: {
    heroTitle: 'Formations et événements',
    heroDescription:
      'Sessions en petits groupes au siège de Coyah, conférences et ateliers. Inscription en ligne ; paiement par Orange Money, MTN MoMo, virement ou au siège.',
    heroImage: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1800&q=70',
  },
  actualites: {
    heroTitle: 'Actualités',
    heroDescription: 'La vie du groupe : projets, formations, événements et annonces.',
    heroImage: 'https://images.unsplash.com/photo-1758876202167-f81c995c3fdc?auto=format&fit=crop&w=1800&q=70',
  },
  projets: {
    heroTitle: 'Projets réalisés',
    heroDescription: 'Une sélection de missions menées pour nos clients publics et privés.',
    heroImage: 'https://images.unsplash.com/photo-1758270705317-3ef6142d306f?auto=format&fit=crop&w=1800&q=70',
  },
  footer: {
    ctaTitle: 'Un projet, un appel d’offres, un partenariat ?',
    legalLine: 'BLUFA GROUP SARLU · Capital social : 1 000 000 GNF · Siège : Quartier Somayah, Coyah, Guinée',
  },
};
