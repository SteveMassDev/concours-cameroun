import { Domaine, Fiabilite, ModeSelection, Statut, TypeEtablissement } from './models';

export const LIBELLES_DOMAINE: Record<Domaine, string> = {
  ingenierie: 'Ingénierie',
  sante: 'Santé',
  enseignement: 'Enseignement',
  agronomie: 'Agronomie',
  'commerce-gestion': 'Commerce et gestion',
  'travaux-publics': 'Travaux publics et architecture',
  numerique: 'Numérique',
  technologie: 'Technologie',
};

export const LIBELLES_STATUT: Record<Statut, string> = {
  a_venir: 'Bientôt ouvert',
  ouvert: 'Inscriptions ouvertes',
  publie: 'Récemment publié',
  epreuves_a_venir: 'Épreuves à venir',
  termine: 'Session terminée',
  inconnu: 'Dates à confirmer',
};

export const LIBELLES_FIABILITE: Record<Fiabilite, string> = {
  verifiee: 'Vérifié sur le texte officiel',
  partielle: 'Partiellement vérifié',
  a_verifier: 'À vérifier sur le texte officiel',
};

export const LIBELLES_MODE: Record<ModeSelection, string> = {
  ecrit: 'Épreuves écrites',
  dossier: 'Étude de dossier',
  ecrit_et_dossier: 'Épreuves écrites et étude de dossier',
};

export const LIBELLES_TYPE_ETABLISSEMENT: Record<TypeEtablissement, string> = {
  grande_ecole: 'Grande école publique',
  faculte: 'Faculté',
  institut: 'Institut universitaire',
  ecole_privee: "Institut privé d'enseignement supérieur",
};
