// Le site est statique ; ce Worker ne traite que la demande d'essayage :
// il la vérifie, l'envoie par e-mail à la boutique et n'en garde aucune trace.
import { EmailMessage } from 'cloudflare:email';

const LIBELLES = {
  envie: 'Envie', occasion: 'Occasion', pieces: 'À préparer', couleurs: 'Couleurs', taille: 'Taille', pointure: 'Pointure',
  budget: 'Budget', jour: 'Jour', moment: 'Moment', message: 'Précisions',
};
const json = (status, corps) => new Response(JSON.stringify(corps), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
const b64 = (t) => { let s = ''; for (const o of new TextEncoder().encode(t)) s += String.fromCharCode(o); return btoa(s); };
const enMime = (t) => `=?UTF-8?B?${b64(t)}?=`;
const lignes76 = (t) => t.match(/.{1,76}/g).join('\r\n');
const uneLigne = (v) => v.replace(/[\r\n\t]+/g, ' ').trim();

export function lireDemande(brut) {
  if (!brut || typeof brut !== 'object') return null;
  const d = {};
  for (const cle of ['prenom', 'telephone', 'site', ...Object.keys(LIBELLES)]) {
    const v = brut[cle] ?? '';
    if (typeof v !== 'string' || v.length > (cle === 'message' ? 600 : 300)) return null;
    d[cle] = cle === 'message' ? v.trim() : uneLigne(v);
  }
  d.telephone = d.telephone.replace(/[\s.\-()]/g, '').replace(/^(\+33|0033)/, '0');
  if (!d.prenom || d.prenom.length > 60 || !/^0[1-9]\d{8}$/.test(d.telephone)) return null;
  if (d.jour && !/^\d{4}-\d{2}-\d{2}$/.test(d.jour)) return null;
  return d;
}

export function composer(d) {
  const tel = d.telephone.replace(/(\d{2})(?=\d)/g, '$1 ');
  const jour = d.jour ? new Date(d.jour + 'T12:00Z').toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }) : '';
  const details = Object.entries(LIBELLES).map(([c, l]) => [l, c === 'jour' ? jour : d[c]]).filter(([, v]) => v).map(([l, v]) => `${l} : ${v}`);
  return {
    objet: `Essayage : ${d.prenom}${jour ? `, ${jour}` : ', à rappeler'}`,
    corps: ['Bonjour Natacha,', '', 'Nouvelle demande d’essayage depuis www.boutique-woman.fr.', '', `Prénom : ${d.prenom}`, `Téléphone : ${tel}`, ...details, '', 'Rien n’est réservé tant que tu n’as pas rappelé cette personne pour confirmer.'].join('\r\n'),
  };
}

async function essayage(request, env) {
  if (request.method !== 'POST') return json(405, { ok: false });
  if (request.headers.get('Origin') !== new URL(request.url).origin) return json(403, { ok: false });
  const texte = await request.text();
  if (texte.length > 6000) return json(413, { ok: false });
  let brut;
  try { brut = JSON.parse(texte); } catch { return json(400, { ok: false }); }
  const d = lireDemande(brut);
  if (!d) return json(400, { ok: false });
  if (d.site) return json(200, { ok: true }); // piège à robots
  const { objet, corps } = composer(d);
  const mail = [
    `From: ${enMime('Site woman')} <${env.EXPEDITEUR}>`, `To: <${env.DESTINATAIRE}>`, `Subject: ${enMime(objet)}`,
    `Date: ${new Date().toUTCString().replace('GMT', '+0000')}`, `Message-ID: <${crypto.randomUUID()}@${env.EXPEDITEUR.split('@')[1]}>`,
    'MIME-Version: 1.0', 'Content-Type: text/plain; charset=UTF-8', 'Content-Transfer-Encoding: base64', '', lignes76(b64(corps)),
  ].join('\r\n');
  try {
    await env.MAIL.send(new EmailMessage(env.EXPEDITEUR, env.DESTINATAIRE, mail));
  } catch {
    return json(502, { ok: false }); // la page affiche alors le téléphone de la boutique
  }
  return json(200, { ok: true });
}

export default {
  fetch(request, env) {
    if (new URL(request.url).pathname.replace(/\/$/, '') === '/api/essayage') return essayage(request, env);
    return env.ASSETS.fetch(request);
  },
};
