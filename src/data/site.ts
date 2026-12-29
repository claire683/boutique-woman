// Toutes les informations de la boutique au même endroit.
// Pour changer un horaire, un texte ou une photo : c'est ici.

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

export const horaires = [
  { jour: 'Lundi', heures: ['14h à 19h'] },
  { jour: 'Mardi au samedi', heures: ['10h à 12h30', '14h à 19h'] },
  { jour: 'Dimanche', heures: ['Fermé'] },
];

// Pour la pastille « Ouvert jusqu'à » : par jour (0 = dimanche), en minutes depuis minuit.
const semaine = [[600, 750], [840, 1140]];
export const ouvertures: Record<number, number[][]> = { 0: [], 1: [[840, 1140]], 2: semaine, 3: semaine, 4: semaine, 5: semaine, 6: semaine };
// Journées particulières : date au format AAAA-MM-JJ, [] = fermé.
export const exceptions: Record<string, number[][]> = {
  '2026-12-31': [[600, 750], [840, 1020]],
  '2027-01-01': [],
};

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
export const semaineEnBoutique = [
  { nom: 'Le manteau rouge', photo: photo('piece-1.webp'), cadrage: '50% 60%', alt: 'Femme souriante en long manteau rouge, écharpe rouge et bottes noires' },
  { nom: 'Le tailleur pantalon gris et marine', photo: photo('piece-2.webp'), cadrage: '50% 50%', alt: 'Femme brune en tailleur pantalon gris et marine, manteau sur l’épaule' },
  { nom: 'Le blazer vert émeraude', photo: photo('piece-3.webp'), cadrage: '50% 60%', alt: 'Femme souriante en blazer vert émeraude et pantalon noir, grand sac kaki à la main' },
  { nom: 'Le sac en tweed', photo: photo('piece-4.webp'), cadrage: '50% 50%', alt: 'Sac en tweed gris à chaîne porté sur un manteau rouge' },
];

export const avis = [
  { texte: 'La gérante est disponible, accueillante et de très bon conseil.', auteur: 'Emilie' },
  { texte: 'Une boutique incontournable à Belfort où l’on revient avec plaisir.', auteur: 'Alexandra' },
  { texte: 'Le magasin est agréable et on s’y sent tout de suite bien.', auteur: 'Sandrine' },
];

export const questions = ['Avez-vous ma taille ?', 'Puis-je passer ce midi ?', 'Pouvez-vous me conseiller une tenue ?', 'Je cherche une idée cadeau'];
