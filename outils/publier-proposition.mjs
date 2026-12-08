/* Publication d'une proposition validée (lancé par .github/workflows/publier-proposition.yml).
   Lit le bloc de données du ticket (variable TICKET), range le fichier dans bibliotheque/modeles/<appli>/
   et ajoute la fiche en tête de la liste « modeles » de bibliotheque/catalogue.js.
   Écrit le chemin publié dans $GITHUB_OUTPUT (fichier=…, titre=…). */
import fs from 'node:fs';
const corps = process.env.TICKET || '', RACINE = process.env.RACINE || '.';
const m = /<!-- proposition-vinzneuron v1 -->[\s\S]*?```json\r?\n([\s\S]*?)\r?\n```/.exec(corps);
if (!m) throw new Error('Bloc de données introuvable dans le ticket');
const p = JSON.parse(m[1]), f = p.fiche || {}, fi = p.fichier || {};
const CAT = RACINE + '/bibliotheque/catalogue.js', cat = fs.readFileSync(CAT, 'utf8');
if (!/^[a-z0-9_]{2,30}$/.test(p.app) || !new RegExp('\\n\\s{4}' + p.app + ':\\s*\\{').test(cat)) throw new Error('Appli inconnue du catalogue : ' + p.app);
if (!f.titre || !f.auteur) throw new Error('Titre ou auteur manquant');
const ext = (/\.(json)$/i.exec(fi.nom || '') || [])[1];
if (!ext) throw new Error('Seuls les fichiers .json sont acceptés');
const slug = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Za-z0-9]+/g, '_').replace(/^_|_$/g, '').slice(0, 60) || 'modele';
const dos = RACINE + '/bibliotheque/modeles/' + p.app; fs.mkdirSync(dos, { recursive: true });
let nom = slug(f.titre) + '.' + ext.toLowerCase(), k = 2;
while (fs.existsSync(dos + '/' + nom)) nom = slug(f.titre) + '_' + k++ + '.' + ext.toLowerCase();
const octets = fi.encodage === 'base64' ? Buffer.from(fi.contenu, 'base64') : Buffer.from(String(fi.contenu), 'utf8');
if (octets.length > 200000) throw new Error('Fichier trop volumineux');
const dat = JSON.parse(octets.toString('utf8'));                  // doit être un JSON valide
if (/"(eleves?|élèves?|prenoms?|prénoms?|noms?_?eleve|players|joueurs|classe)"\s*:/i.test(JSON.stringify(dat).replace(/"(nom)"\s*:/g, ''))) throw new Error('Données d\'élèves possibles : à vérifier à la main avant publication');
fs.writeFileSync(dos + '/' + nom, octets);
const s = v => JSON.stringify(String(v || '').trim());
/* Rubrique (StepEPS) : un modèle avec une séance va dans « Séances », sinon dans « Enchaînements & blocs » */
let rub = ''; if (p.app === 'stepeps') { try { rub = (JSON.parse(octets.toString('utf8')).seances || []).length ? 'seances' : 'enchainements'; } catch { } }
const fiche = `    { app: '${p.app}', titre: ${s(f.titre)}, fichier: 'modeles/${p.app}/${nom}',${rub ? ` rubrique: '${rub}',` : ''}\n      activite: ${s(f.activite)}, niveau: ${s(f.niveau)}, auteur: ${s(f.auteur)}, date: '${new Date().toISOString().slice(0, 10)}',\n      desc: ${s(f.desc)} },\n\n`;
if (!/\n  modeles: \[\n/.test(cat)) throw new Error('Liste « modeles » introuvable dans catalogue.js');
fs.writeFileSync(CAT, cat.replace(/\n  modeles: \[\n/, '\n  modeles: [\n' + fiche));
new Function(fs.readFileSync(CAT, 'utf8'));                       // le catalogue doit rester un JavaScript valide
const sortie = `fichier=bibliotheque/modeles/${p.app}/${nom}\ntitre=${String(f.titre).replace(/\n/g, ' ')}\n`;
if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, sortie); else process.stdout.write(sortie);
