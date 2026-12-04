/* ═══════════════════════════════════════════════════════════════
   catalogue.js — BIBLIOTHÈQUE DE MODÈLES VinZ'Neuron
   ───────────────────────────────────────────────────────────────
   AJOUTER UN MODÈLE (le plus simple : utilisez « Espace auteur » en bas
   de la page bibliotheque.html, qui fabrique la fiche à coller ici) :
   1. Déposez le fichier exporté depuis l'appli dans
      bibliotheque/modeles/<appli>/   (ex. modeles/compeval/ma_grille.json)
   2. Ajoutez une fiche dans la liste « modeles » ci-dessous.
   RÈGLE D'OR : aucun nom d'élève dans un fichier partagé.

   ACTIVER UNE NOUVELLE APPLI : ajoutez-la dans « applis » avec
   statut 'ok' dès qu'elle sait exporter / importer un modèle.
   ═══════════════════════════════════════════════════════════════ */
window.BIBLIO = {

  applis: {
    compeval: {
      nom: 'CompEval', type: 'Grilles d’évaluation', format: '.json', statut: 'ok',
      url: 'https://vinztoc.github.io/CompEval_EPS/',
      icon: 'https://vinztoc.github.io/MesAppsEPS_Prof/icons/icon-192-CompEval.png',
      couleur: '#fc8e01,#025198',
      importer: ['Ouvrez CompEval depuis MesAppsEPS Prof.', 'Onglet « 🧩 Mes grilles ».', 'Bouton « 📂 Importer une grille (.json) », puis choisissez le fichier téléchargé.', 'La grille apparaît dans la liste : modifiez-la librement (indicateurs, barème, note sur…).'],
      exporter: 'Onglet « 🧩 Mes grilles » → bouton « ⤓ Exporter » sur la grille (les résultats des élèves ne sont pas exportés).'
    },
    tabatimer: {
      nom: 'TabaTimer', type: 'Séances minutées', format: '.csv', statut: 'ok',
      url: 'https://vinztoc.github.io/TabaTimer/',
      icon: 'https://vinztoc.github.io/MesAppsEPS_Prof/icons/icon-192-tabatimer.png',
      couleur: '#b030ff,#6a0fd0',
      importer: ['Ouvrez TabaTimer (portail Prof ou Élève).', 'Bouton « Importer CSV » sous le nom de la séance.', 'Choisissez le fichier téléchargé : la séance est ajoutée à votre liste.', 'Sélectionnez-la puis lancez le minuteur.'],
      exporter: 'Choisissez la séance → bouton « Exporter CSV ». Le fichier se modifie aussi dans un tableur.'
    },
    statpanel: {
      nom: 'StatPanel', type: 'Panneaux d’observation', format: '.xlsx', statut: 'ok',
      url: 'https://vinztoc.github.io/StatPanel_Prof/',
      urlEleves: 'https://vinztoc.github.io/StatPanel_Eleves/',
      icon: 'https://vinztoc.github.io/MesAppsEPS_Prof/icons/icon-192-StatPanel-Prof.png',
      couleur: '#3d9bff,#0b2257',
      importer: ['Ouvrez StatPanel Prof (ou StatPanel dans MesAppsEPS Élève).', 'Écran « 🎛️ Mes panneaux ».', 'Bouton « 📥 Importer des panneaux », puis choisissez le fichier .xlsx.', 'Astuce : déposez le même fichier sur l’ENT, vos élèves l’importent dans leur StatPanel.'],
      exporter: '« 🎛️ Mes panneaux » → « 📤 Partager mes panneaux aux élèves (.xlsx) ».'
    },
    creatournoi: {
      nom: 'CreaTournoi', type: 'Formules de tournoi', format: '.json', statut: 'ok',
      url: 'https://vinztoc.github.io/CreaTournoi/',
      icon: 'https://vinztoc.github.io/MesAppsEPS_Prof/icons/icon-192-CreaTournoi.png',
      couleur: '#ffcc1a,#1e4fe0',
      importer: ['Ouvrez CreaTournoi depuis MesAppsEPS Prof.', 'Écran d’accueil : bouton « Importer (tournois ou modèle) ».', 'Choisissez le fichier .creatournoi.json : il rejoint « Mes modèles ».', '« Utiliser » ouvre un nouveau tournoi pré-réglé : ajoutez vos élèves ou importez une classe du portail.'],
      exporter: 'Sur la carte d’un tournoi : bouton « Modèle » → « Enregistrer et télécharger ». Seuls les réglages sont gardés, sans élèves ni scores.'
    },
    multiconvert: {
      nom: 'MultiConvert', type: 'Conversions & barèmes', format: '.json', statut: 'ok',
      url: 'https://vinztoc.github.io/MultiConvert/',
      icon: 'https://vinztoc.github.io/MesAppsEPS_Prof/icons/icon-192-MultiConvert.png',
      couleur: '#ffcc1a,#3d8bff',
      importer: ['Ouvrez MultiConvert depuis MesAppsEPS Prof.', 'Onglet des modèles : bouton « Importer (.json) ».', 'Le modèle apparaît dans la liste : essayez-le dans l’onglet « Tester ».', 'Dans SuiviProf (même navigateur), ajoutez une colonne « 🔁 Conversion MultiConvert » et choisissez ce modèle.'],
      exporter: 'Sur la carte du modèle : bouton « ⬇ .json ».'
    },
    stepeps: {
      nom: 'StepEPS', type: 'Séances & enchaînements de step', format: '.json', statut: 'ok', importLien: true,
      url: 'https://vinztoc.github.io/Step_EPS_Prof/', nomProf: 'StepEPS Prof',
      urlEleves: 'https://vinztoc.github.io/Step_EPS_Eleve/', nomEleves: 'StepCarnet',
      icon: 'https://vinztoc.github.io/Step_EPS_Prof/icons/Icon-192-stepeps-prof.png',
      couleur: '#6d28d9,#ec4899',
      importer: ['Le plus simple : bouton « 📥 Importer dans StepEPS Prof » ci-dessous (ou « dans StepCarnet » sur le téléphone d’un élève).', 'Ou téléchargez le fichier, puis dans StepEPS Prof : onglet « Séances » → « 📂 Importer un modèle » (ou onglet « Enchaînements » → « Importer un modèle »).', 'Les séances rejoignent vos séances imposées, les blocs et enchaînements votre outil d’enchaînement : modifiez-les librement.', 'Projetez le QR code de la séance : les élèves la reçoivent avec son enchaînement dans StepCarnet.'],
      exporter: 'Séance imposée, bloc ou enchaînement → bouton « Partager… » → « Télécharger » ou « 📚 Proposer à la bibliothèque » (aucune donnée d’élève n’est exportée).'
    },
    chronomulti: { nom: 'ChronoMulti', type: 'Réglages de chronos', statut: 'bientot', url: 'https://vinztoc.github.io/ChronoMulti/', icon: 'https://vinztoc.github.io/MesAppsEPS_Prof/icons/icon-192-chronomulti.png', note: 'Export de configurations en préparation.' },
    lancers:     { nom: 'LancerPerf', type: 'Barèmes de lancers', statut: 'bientot', url: 'https://vinztoc.github.io/Lancers_EPS/', icon: 'https://vinztoc.github.io/MesAppsEPS_Prof/icons/icon-192%20-LancerProj-Prof.png', note: 'Partage des barèmes personnalisés en préparation.' },
    grouprun:    { nom: 'GroupRun', type: 'Projets de course', statut: 'bientot', url: 'https://vinztoc.github.io/GroupRun_Prof/', icon: 'https://vinztoc.github.io/MesAppsEPS_Prof/icons/icon-192-GroupRun-Prof.png', note: 'Partage des projets (piste, plots, séries) en préparation.' }
  },

  /* niveaux proposés dans les filtres et l'espace auteur */
  niveaux: ['Cycle 3', 'Cycle 4', 'Lycée GT', 'Lycée Pro', 'Tous niveaux', 'AS-UNSS'],

  modeles: [
    { app: 'stepeps', titre: "Cardio 1", fichier: 'modeles/stepeps/Cardio_1.json',
      activite: "Step", niveau: "Lycée Pro", auteur: "VinZ'NeuroN", date: '2026-12-04',
      desc: "Exagérer les mouvements, regard droit devant, bras fléchis mains remontées vers le buste. Tout arrêt de plus de 15s est pénalisant pour la FC" },

    { app: 'compeval', titre: 'Badminton – AFL1 cycle 4', fichier: 'modeles/compeval/CompEval_grille_Badminton_AFL1_cycle4.json',
      activite: 'Badminton', niveau: 'Cycle 4', auteur: "VinZ'Neuron", date: '2026-11-30',
      desc: '4 compétences (rupture de l’échange, déplacements, analyse, arbitrage) × 4 niveaux, note sur 20.' },
    { app: 'compeval', titre: 'Demi-fond – projet de course', fichier: 'modeles/compeval/CompEval_grille_Demi-fond_projet_de_course.json',
      activite: 'Demi-fond', niveau: 'Lycée GT', auteur: "VinZ'Neuron", date: '2026-11-30',
      desc: 'Écart prévu / réalisé, régularité des allures, analyse de la performance et rôle d’observateur.' },
    { app: 'compeval', titre: 'Acrosport – composition collective', fichier: 'modeles/compeval/CompEval_grille_Acrosport_composition.json',
      activite: 'Acrosport', niveau: 'Cycle 4', auteur: "VinZ'Neuron", date: '2026-11-30',
      desc: 'Composition, exécution, sécurité (parade) et rôle de juge, avec indicateurs pour chaque niveau.' },

    { app: 'stepeps', titre: 'Step – Mémorisation 3 × 7′', fichier: 'modeles/stepeps/StepEPS_Memorisation_3x7.json',
      activite: 'Step', niveau: 'Tous niveaux', auteur: "VinZ'Neuron", date: '2026-12-04',
      desc: '3 séries de 7 min à 70 % pour mémoriser les blocs en gardant une FC moyenne au-dessus de 120 bpm, avec une minute de pouls après chaque série.' },

    { app: 'tabatimer', titre: 'Tabata classique – 2 blocs', fichier: 'modeles/tabatimer/TabaTimer_Tabata_classique.csv',
      activite: 'Renforcement', niveau: 'Tous niveaux', auteur: "VinZ'Neuron", date: '2026-11-30',
      desc: '2 × 8 rounds de 20 s / 10 s séparés d’une récupération active, puis retour au calme.' },
    { app: 'tabatimer', titre: 'Circuit training – 6 ateliers', fichier: 'modeles/tabatimer/TabaTimer_Circuit_training_6_ateliers.csv',
      activite: 'Musculation', niveau: 'Tous niveaux', auteur: "VinZ'Neuron", date: '2026-11-30',
      desc: '3 tours de 6 ateliers nommés (40 s de travail, 20 s pour changer), repos de 90 s entre les tours.' },
    { app: 'tabatimer', titre: 'Demi-fond – 30/30 à VMA', fichier: 'modeles/tabatimer/TabaTimer_Demi-fond_30-30.csv',
      activite: 'Demi-fond', niveau: 'Cycle 4', auteur: "VinZ'Neuron", date: '2026-11-30',
      desc: 'Échauffement, 2 blocs de 8 × 30/30 à 100 % VMA, prises de FC et temps d’analyse.' },
    { app: 'tabatimer', titre: 'Step – 3 séries de 8 min', fichier: 'modeles/tabatimer/TabaTimer_Step_3x8min.csv',
      activite: 'Step', niveau: 'Lycée GT', auteur: "VinZ'Neuron", date: '2026-11-30',
      desc: 'Séries de 8 min avec prise de FC et récupération, à coupler avec StepCarnet.' },

    { app: 'statpanel', titre: 'Volley-ball – bilan d’équipe', fichier: 'modeles/statpanel/StatPanel_Volley_bilan_equipe.xlsx',
      activite: 'Volley-ball', niveau: 'Tous niveaux', auteur: "VinZ'Neuron", date: '2026-11-30',
      desc: '2 zones (nos points / nos fautes), 8 boutons, chrono par set.',
      apercu: { zones: ['Nos points', 'Nos fautes'], boutons: [['Attaque gagnante','+','#16a34a',0],['Service gagnant','+','#22c55e',0],['Contre gagnant','+','#0ea5e9',0],['Faute adverse','+','#64748b',0],['Service raté','-','#f97316',1],['Ballon dehors','-','#ef4444',1],['Filet / touche','-','#ec4899',1],['Ballon tombé chez nous','-','#a855f7',1]] } },
    { app: 'statpanel', titre: 'Rugby flag – bilan du joueur', fichier: 'modeles/statpanel/StatPanel_Rugby_flag_joueur.xlsx',
      activite: 'Rugby', niveau: 'Cycle 3', auteur: "VinZ'Neuron", date: '2026-11-30',
      desc: 'Attaque / défense, essai à 3 points, flag arraché à 2 points, compte à rebours de 7 min.',
      apercu: { zones: ['Attaque', 'Défense'], boutons: [['Essai marqué','+','#16a34a',0],['Avancée avec ballon','+','#22c55e',0],['Passe arrière réussie','+','#0ea5e9',0],['En-avant','-','#ef4444',0],['Ballon perdu','-','#f97316',0],['Flag arraché','+','#6366f1',1],['Interception','+','#8b5cf6',1],['Hors-jeu','-','#ec4899',1]] } },
    { app: 'statpanel', titre: 'Arbitrage – observer l’arbitre', fichier: 'modeles/statpanel/StatPanel_Arbitrage_sports_co.xlsx',
      activite: 'Sports collectifs', niveau: 'AS-UNSS', auteur: "VinZ'Neuron", date: '2026-11-30',
      desc: 'Pour former les jeunes officiels : décisions justes / erronées, gestes et coups de sifflet.',
      apercu: { zones: ['Décisions', 'Attitude'], boutons: [['Décision juste','+','#16a34a',0],['Avantage bien laissé','+','#22c55e',0],['Faute non sifflée','-','#f97316',0],['Décision erronée','-','#ef4444',0],['Geste clair','+','#0ea5e9',1],['Coup de sifflet net','+','#6366f1',1],['Hésitation','-','#a855f7',1]] } },
    { app: 'creatournoi', titre: 'Badminton — poules autogérées + phase finale', fichier: 'modeles/creatournoi/modele-badminton-poules-phase-finale.creatournoi.json',
      activite: 'Badminton', niveau: 'Tous niveaux', auteur: "VinZ'Neuron", date: '2026-11-30',
      desc: '4 poules sur 6 terrains, matchs en 11 points, gestion par les élèves dans TournoiTerrain, 2 qualifiés par poule.' },
    { app: 'creatournoi', titre: 'Tennis de table — championnat en 2 poules', fichier: 'modeles/creatournoi/modele-tennis-de-table-championnat.creatournoi.json',
      activite: 'Tennis de table', niveau: 'Tous niveaux', auteur: "VinZ'Neuron", date: '2026-11-30',
      desc: 'Tout le monde rencontre tout le monde dans sa poule, 8 tables, matchs de 7 min au chrono.' },
    { app: 'creatournoi', titre: 'Handball — équipes, 2 poules + finales', fichier: 'modeles/creatournoi/modele-handball-equipes-poules.creatournoi.json',
      activite: 'Handball', niveau: 'Cycle 4', auteur: "VinZ'Neuron", date: '2026-11-30',
      desc: 'Par équipes sur 2 terrains, matchs de 7 min, observation des tirs, pertes de balle et passes décisives.' },
    { app: 'creatournoi', titre: 'Volley-ball 4×4 — élimination directe', fichier: 'modeles/creatournoi/modele-volley-4x4-elimination.creatournoi.json',
      activite: 'Volley-ball', niveau: 'AS-UNSS', auteur: "VinZ'Neuron", date: '2026-11-30',
      desc: 'Tableau à élimination directe sur 3 terrains, sets en 15 points avec 2 points d’écart.' },

    { app: 'multiconvert', titre: 'Barème VMA → note /20 (filles / garçons)', fichier: 'modeles/multiconvert/multiconvert-bareme-vma-note-filles-garcons.json',
      activite: 'Demi-fond', niveau: 'Lycée GT', auteur: "VinZ'Neuron", date: '2026-11-30',
      desc: 'Barème progressif à deux tables, à utiliser comme colonne de note dans SuiviProf. Exemple à adapter.' },
    { app: 'multiconvert', titre: 'Barème temps au 1000 m → note /20 (filles / garçons)', fichier: 'modeles/multiconvert/multiconvert-bareme-1000m-note-filles-garcons.json',
      activite: 'Demi-fond', niveau: 'Cycle 4', auteur: "VinZ'Neuron", date: '2026-11-30',
      desc: 'Plus le temps est court, meilleure est la note. Saisie au format m:ss. Exemple à adapter.' },
    { app: 'multiconvert', titre: 'Test 6 min → VMA', fichier: 'modeles/multiconvert/multiconvert-test-6-min-vma.json',
      activite: 'Demi-fond', niveau: 'Tous niveaux', auteur: "VinZ'Neuron", date: '2026-11-30',
      desc: 'Distance parcourue en 6 minutes (m) → vitesse moyenne en km/h, estimation de la VMA.' },
    { app: 'multiconvert', titre: 'VMA → temps de passage au 200 m à 90 %', fichier: 'modeles/multiconvert/multiconvert-vma-passage-200m-90pct.json',
      activite: 'Demi-fond', niveau: 'Tous niveaux', auteur: "VinZ'Neuron", date: '2026-11-30',
      desc: 'Temps à réaliser sur 200 m pour courir à 90 % de sa VMA : idéal pour préparer les fractionnés.' }
  ]
};
