/* ═══════════════════════════════════════════════════════════════
   videos.js — LES TUTOS VIDÉO DE LA CHAÎNE YOUTUBE @vinz_neuron
   ───────────────────────────────────────────────────────────────
   POUR AJOUTER / ACTIVER UNE VIDÉO :
   1. Ouvrez la vidéo sur YouTube et copiez son identifiant :
      https://www.youtube.com/watch?v=AbCdEf12345  →  id: 'AbCdEf12345'
      https://youtu.be/AbCdEf12345                 →  id: 'AbCdEf12345'
   2. Collez-le dans le champ id de la fiche (ou ajoutez une fiche).
   3. Champ app : identifiant de l'appli (le même que dans apps.json du
      portail : compeval, creatournoi, tabatimer, statpanel, suiviprof…)
      ou 'portail-prof' / 'portail-eleves' / 'fabrique'.
      → un badge « ▶ Tuto » apparaît alors sur la carte de l'appli.
   Une fiche sans id s'affiche comme « Vidéo à venir ».
   L'ordre de la liste = l'ordre d'affichage (la 1re est mise en avant).
   ═══════════════════════════════════════════════════════════════ */
window.TUTOS = [
  { id: '6YJv2XZD33A', app: 'portail-prof',   titre: "Bien démarrer avec MesAppsEPS Prof",           duree: '',  desc: "Importer sa liste Pronote, installer le portail, sauvegarder et exporter ses données." },
  { id: '', app: 'portail-eleves', titre: "MesAppsEPS Élève : le partager à sa classe",   duree: '',  desc: "Lien et QR code, identification de l'élève, récupération des fichiers des élèves." },
  { id: '', app: 'compeval',       titre: "CompEval : créer sa grille et évaluer d'un clic", duree: '',  desc: "Compétences, niveaux, barème, évaluation en séance et transfert vers SuiviProf." },
  { id: '', app: 'creatournoi',    titre: "CreaTournoi + TournoiTerrain par QR code",       duree: '',  desc: "Poules autogérées, arbitres désignés, remontée des scores sans réseau." },
  { id: '', app: 'tabatimer',      titre: "TabaTimer : programmer une séance par séries",    duree: '',  desc: "Blocs travail / récup, répétitions, prise de FC, export CSV." },
  { id: '', app: 'statpanel',      titre: "StatPanel : un panneau de stats pour vos élèves", duree: '',  desc: "Créer les boutons, observer en direct, partager les panneaux en .xlsx." },
  { id: '', app: 'suiviprof',      titre: "SuiviProf EPS : le carnet de suivi des séances",  duree: '',  desc: "Appel, tenue, dispenses, performances et bilan par classe." },
  { id: '', app: 'fabrique',       titre: "La Fabrique : créer sa propre appli avec l'IA",   duree: '',  desc: "Du besoin réel à l'appli publiée sur GitHub Pages, en 5 étapes." }
];
