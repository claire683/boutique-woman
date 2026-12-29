// Toutes les informations de la boutique au même endroit.
// Pour changer un texte ou une photo : c'est ici. Exceptions : « Cette semaine en boutique », les horaires
// et les fermetures vivent dans src/contenu/*.json, que Natacha modifie depuis son Atelier (ebdcm.link).
import semaineJson from '../contenu/semaine.json';
import horairesJson from '../contenu/horaires.json';

/** Préfixe les liens internes avec le dossier du site (utile si le site n'est pas à la racine) */
export const lien = (chemin: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + chemin;
const photo = (nom: string) => lien(`/photos/${nom}`);

export const boutique = {
  nom: 'woman',
  adresse: '36 faubourg des Ancêtres',
  codePostal: '90000',
  ville: 'Belfort',
  telephone: '09 53 12 61 74',
  telephoneLien: 'tel:+33953126174',
  whatsapp: '33616104439',
  email: 'contact@boutique-woman.fr',
  instagram: 'https://www.instagram.com/woman.belfort/',
  facebook: 'https://www.facebook.com/p/Boutique-Woman-61566639387705/',
  itineraire: 'https://www.google.com/maps/dir/?api=1&destination=Woman+36+Faubourg+des+Anc%C3%AAtres+90000+Belfort',
};

export const navigation = [
  { ancre: 'semaine', texte: 'Cette semaine' },
  { ancre: 'rendez-vous', texte: 'L’essayage' },
  { ancre: 'after', texte: 'L’after' },
  { ancre: 'venir', texte: 'Venir' },
];

// Horaires : tirés de src/contenu/horaires.json (« 14:00 », du dimanche au samedi).
type Plage = string[];
const semaineType = horairesJson.semaine as Plage[][];
const enMinutes = (p: Plage[]) => p.map((x) => x.map((h) => Number(h.slice(0, 2)) * 60 + Number(h.slice(3))));
const heure = (h: string) => `${Number(h.slice(0, 2))}h${h.slice(3) === '00' ? '' : h.slice(3)}`;
const nomsJours = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];

// Pour la pastille « Ouvert jusqu'à » : par jour (0 = dimanche), en minutes depuis minuit.
export const ouvertures: Record<number, number[][]> = Object.fromEntries(semaineType.map((p, i) => [i, enMinutes(p)]));

// Tableau « Venir » : du lundi au dimanche, les jours identiques qui se suivent sont regroupés.
export const horaires = [1, 2, 3, 4, 5, 6, 0].reduce<{ de: number; a: number; heures: string[] }[]>((liste, j) => {
  const heures = semaineType[j].length ? semaineType[j].map(([d, f]) => `${heure(d)} à ${heure(f)}`) : ['Fermé'];
  const avant = liste.at(-1);
  if (avant && avant.heures.join() === heures.join()) avant.a = j;
  else liste.push({ de: j, a: j, heures });
  return liste;
}, []).map(({ de, a, heures }) => ({ jour: de === a ? nomsJours[de] : `${nomsJours[de]} ${(a || 7) - de === 1 ? 'et' : 'au'} ${nomsJours[a].toLowerCase()}`, heures }));

// Journées particulières : date au format AAAA-MM-JJ, [] = fermé. Une fermeture du 1er au 15 donne une entrée par jour.
export const exceptions: Record<string, number[][]> = Object.fromEntries((horairesJson.particuliers as { du: string; au: string; plages: Plage[] }[]).flatMap((x) => {
  const jours: [string, number[][]][] = [];
  for (let t = Date.parse(x.du); t <= Date.parse(x.au); t += 864e5) jours.push([new Date(t).toISOString().slice(0, 10), enMinutes(x.plages)]);
  return jours;
}));

// Bandeau des soldes : il apparaît et disparaît seul. Avant le début, il annonce ; pendant, il invite à venir.
export const soldes = { annonce: '2026-12-28', debut: '2027-01-06', fin: '2027-02-09', titre: 'Soldes d’hiver', dateLisible: 'mercredi 6 janvier' };

export const stories = [
  { src: photo('story-6.webp'), alt: 'Femme en fausse fourrure et bottes hautes, haltères en main' },
  { src: photo('story-7.webp'), alt: 'Femme en tailleur pantalon gris et bleu, sac à la main' },
  { src: photo('story-1.webp'), alt: 'Trois femmes en manteaux d’hiver rient devant les remparts de Belfort' },
  { src: photo('story-2.webp'), alt: 'Trois femmes en manteaux et pantalons larges, sacs noirs à la main' },
  { src: photo('story-3.webp'), alt: 'Femme en gilet de fausse fourrure et robe longue fleurie' },
  { src: photo('story-4.webp'), alt: 'Femme souriante à lunettes, manteau chocolat et pull jacquard, devant la boutique' },
  { src: photo('story-5.webp'), alt: 'Trois femmes complices en robes noires de soirée' },
];
export const storyOuvert = { src: photo('ouvert.webp'), alt: 'C’est ouvert aujourd’hui chez woman' };

// « Cette semaine en boutique » : les coups de cœur de Natacha
const cadrages: Record<string, string> = { haut: '50% 0%', centre: '50% 50%', bas: '50% 100%' };
export const semaineEnBoutique = semaineJson.pieces.map((p) => ({ nom: p.nom, photo: photo(p.photo), cadrage: cadrages[p.cadrage] ?? cadrages.centre, alt: p.alt }));

export const avis = [
  { texte: 'La gérante est disponible, accueillante et de très bon conseil.', auteur: 'Emilie' },
  { texte: 'Une boutique incontournable à Belfort où l’on revient avec plaisir.', auteur: 'Alexandra' },
  { texte: 'Le magasin est agréable et on s’y sent tout de suite bien.', auteur: 'Sandrine' },
];

export const questions = ['Avez-vous ma taille ?', 'Puis-je passer ce midi ?', 'Pouvez-vous me conseiller une tenue ?', 'Je cherche une idée cadeau'];
