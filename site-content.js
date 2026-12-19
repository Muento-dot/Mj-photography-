window.SITE_CONTENT = {
  services: [
    {
      id: "portrait",
      title: "Séance Portrait",
      description: "Idéal pour réseaux sociaux, CV, anniversaire ou book personnel.",
      price: 70,
      price_label: "",
      currency: "$",
      price_unit: "/ séance",
      details: [
        "1 h 30 de prise de vue",
        "Studio ou extérieur",
        "2 tenues au choix",
        "15 photos retouchées en haute définition"
      ],
      featured: false,
      active: true,
      button_label: "Réserver ce pack",
      sort_order: 1
    },
    {
      id: "evenement",
      title: "Événements & Grades",
      description: "Collation de grades, anniversaire, baptême ou événement corporate.",
      price: 230,
      price_label: "",
      currency: "$",
      price_unit: "/ demi-journée",
      details: [
        "Couverture jusqu’à 4 heures",
        "Photos illimitées triées et étalonnées",
        "10 portraits clés retouchés en détail",
        "Galerie en ligne partageable",
        "Clé USB personnalisée incluse"
      ],
      featured: true,
      active: true,
      button_label: "Réserver ce pack",
      sort_order: 2
    },
    {
      id: "mariage",
      title: "Reportage Mariage",
      description: "Couverture complète des préparatifs jusqu’à la soirée.",
      price: null,
      price_label: "Sur devis",
      currency: "$",
      price_unit: "",
      details: [
        "Équipe de 2 photographes dédiés",
        "Séance engagement offerte",
        "Toutes les photos traitées en haute définition",
        "Album photo prestige 30 × 30 cm"
      ],
      featured: false,
      active: true,
      button_label: "Demander un devis",
      sort_order: 3
    }
  ],
  albums: [
    {
      id: "mariage-drive",
      title: "Mariage",
      category: "mariage",
      categoryLabel: "Mariage",
      date: "2026",
      description: "Sélection de photos de mariage.",
      photos: [
        {
          src: "https://drive.google.com/thumbnail?id=1BSm1qbZzuO3XkeBIk5_FSjIYwPZtSvww&sz=w1600",
          alt: "Photo de mariage 1"
        },
        {
          src: "https://drive.google.com/thumbnail?id=1xXGzKNhACdMpB7h6GYfi_1EIB8EN6D9q&sz=w1600",
          alt: "Photo de mariage 2"
        },
        {
          src: "https://drive.google.com/thumbnail?id=1HYyilMSja3gTxAeRxB256WKdsDun7QgW&sz=w1600",
          alt: "Photo de mariage 3"
        }
      ]
    }
  ]
};
