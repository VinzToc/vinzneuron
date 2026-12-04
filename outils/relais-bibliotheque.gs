/* ═══════════════════════════════════════════════════════════════
   Relais de la bibliothèque VinZ'Neuron — Google Apps Script
   ───────────────────────────────────────────────────────────────
   Reçoit les propositions de modèles (formulaire du site, applis)
   et crée un ticket « proposition » dans le dépôt GitHub. Rien n'est
   publié tant que l'administrateur n'a pas ajouté l'étiquette
   « publier » au ticket (voir .github/workflows/publier-proposition.yml).
   Installation : voir LISEZMOI.txt, partie « PUBLICATION SUR VALIDATION ».
   La clé GitHub est rangée dans Propriétés du script → GITHUB_TOKEN
   (jamais dans ce fichier).
   ═══════════════════════════════════════════════════════════════ */
const DEPOT = 'VinzToc/vinzneuron';
const MAX_CONTENU = 60000;          // caractères (un ticket GitHub accepte 65 536 au maximum)
const MAX_PAR_HEURE = 30;           // garde-fou contre les envois en rafale

function doGet() { return rep({ ok: true, service: "Relais de la bibliothèque VinZ'Neuron" }); }

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.piege) return rep({ ok: true });                       // champ caché rempli = robot
    const p = valider(d);
    limiter();
    const r = UrlFetchApp.fetch('https://api.github.com/repos/' + DEPOT + '/issues', {
      method: 'post', contentType: 'application/json', muteHttpExceptions: true,
      headers: { Authorization: 'Bearer ' + PropertiesService.getScriptProperties().getProperty('GITHUB_TOKEN'), Accept: 'application/vnd.github+json' },
      payload: JSON.stringify({ title: 'Proposition : ' + p.fiche.titre + ' (' + p.app + ')', body: corps(p), labels: ['proposition'] })
    });
    if (r.getResponseCode() !== 201) throw new Error('GitHub a refusé la demande (' + r.getResponseCode() + ')');
    return rep({ ok: true, numero: JSON.parse(r.getContentText()).number });
  } catch (err) { return rep({ ok: false, erreur: String(err && err.message || err) }); }
}

/* Vérifie et nettoie la proposition */
function valider(d) {
  const t = (v, n) => String(v == null ? '' : v).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, n);
  const app = t(d.app, 30), f = d.fiche || {}, fi = d.fichier || {};
  if (!/^[a-z0-9_]{2,30}$/.test(app)) throw new Error('appli inconnue');
  const fiche = { titre: t(f.titre, 90), activite: t(f.activite, 40), niveau: t(f.niveau, 30), auteur: t(f.auteur, 40), desc: t(f.desc, 400) };
  if (!fiche.titre || !fiche.auteur || !fiche.desc) throw new Error('titre, nom à afficher et présentation sont obligatoires');
  if (!d.licence) throw new Error('la réutilisation libre doit être acceptée');
  const nom = t(fi.nom, 120).replace(/[^\w.\- ]+/g, '_'), contenu = String(fi.contenu || ''), encodage = fi.encodage === 'base64' ? 'base64' : 'texte';
  if (!/\.(json|csv|xlsx)$/i.test(nom)) throw new Error('type de fichier non accepté (.json, .csv ou .xlsx)');
  if (!contenu || contenu.length > MAX_CONTENU) throw new Error('fichier vide ou trop lourd');
  if (/\.json$/i.test(nom)) JSON.parse(contenu);                 // doit être un JSON valide
  return { app: app, fiche: fiche, fichier: { nom: nom, encodage: encodage, contenu: contenu }, origine: t(d.origine, 60) };
}

function limiter() {
  const c = CacheService.getScriptCache(), k = 'n' + Math.floor(Date.now() / 3600000), n = +(c.get(k) || 0);
  if (n >= MAX_PAR_HEURE) throw new Error('trop de propositions pour le moment, réessayez plus tard');
  c.put(k, String(n + 1), 3700);
}

/* Texte du ticket : lisible par l'administrateur + bloc de données lu par l'automatisme de publication */
function corps(p) {
  const f = p.fiche, l = (k, v) => '| ' + k + ' | ' + String(v || '—').replace(/\|/g, '/') + ' |';
  return ['<!-- proposition-vinzneuron v1 -->',
    '## 📚 ' + f.titre, '',
    '| | |', '|---|---|', l('Appli', p.app), l('Activité', f.activite), l('Niveau', f.niveau), l('Auteur', f.auteur), l('Fichier', p.fichier.nom), l('Envoyé depuis', p.origine || 'site VinZ\'Neuron'), '',
    '> ' + f.desc, '',
    '**Pour publier** : ajoutez l\'étiquette `publier` à ce ticket (vous pouvez d\'abord corriger la partie `fiche` du bloc ci-dessous : titre, niveau…).  ',
    '**Pour refuser** : fermez simplement le ticket.', '',
    '<details><summary>Données de la proposition (lues par la publication automatique)</summary>', '',
    '```json', JSON.stringify(p, null, 1), '```', '</details>'].join('\n');
}

function rep(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
