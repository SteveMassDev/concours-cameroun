/** Code d'une série de baccalauréat ou d'un diplôme équivalent (GCE A Level…). */
export type CodeSerie = string;

export type SousSysteme = 'francophone' | 'anglophone';
export type Enseignement = 'general' | 'technique';

export interface Serie {
  code: CodeSerie;
  libelle: string;
  sousSysteme: SousSysteme;
  enseignement: Enseignement;
}

export type Domaine =
  | 'ingenierie'
  | 'sante'
  | 'enseignement'
  | 'agronomie'
  | 'commerce-gestion'
  | 'travaux-publics'
  | 'numerique'
  | 'technologie';

export type TypeEtablissement = 'grande_ecole' | 'faculte' | 'institut' | 'ecole_privee';

export interface Etablissement {
  id: string;
  sigle: string;
  nom: string;
  ville: string;
  region: string;
  /** Université ou ministère de tutelle. */
  tutelle: string;
  type: TypeEtablissement;
  siteWeb?: string;
}

export interface Filiere {
  nom: string;
  places?: number;
}

export interface Epreuve {
  matiere: string;
  coefficient?: number;
  duree?: string;
}

/** Dates au format ISO (AAAA-MM-JJ). Une date absente n'est pas connue. */
export interface DatesConcours {
  ouverture?: string;
  cloture?: string;
  /** Première journée d'épreuves (ou de sélection sur dossier). */
  epreuves?: string;
  /** Dernière journée d'épreuves, si l'examen dure plusieurs jours. */
  epreuvesFin?: string;
  resultats?: string;
}

export type TypeSource = 'officielle' | 'secondaire';

export interface Source {
  libelle: string;
  url: string;
  type: TypeSource;
}

/**
 * - `verifiee` : chaque champ affiché provient d'un texte officiel MINESUP.
 * - `partielle` : la date et les conditions sont officielles, certains détails viennent d'une source secondaire.
 * - `a_verifier` : seules quelques informations sont confirmées ; consulter le texte officiel.
 */
export type Fiabilite = 'verifiee' | 'partielle' | 'a_verifier';

export type ModeSelection = 'ecrit' | 'dossier' | 'ecrit_et_dossier';

export interface Concours {
  slug: string;
  nom: string;
  etablissementId: string;
  /** Année académique visée, ex. « 2026-2027 ». */
  session: string;
  niveau: '1ere_annee';
  domaines: Domaine[];
  /** Séries admises. Vide si le texte n'a pas encore pu être lu : voir `seriesAConfirmer`. */
  seriesAdmises: CodeSerie[];
  seriesAConfirmer?: boolean;
  /** Conditions supplémentaires (âge, nationalité, diplômes équivalents…). */
  conditions: string[];
  modeSelection: ModeSelection;
  placesTotal?: number;
  filieres: Filiere[];
  dates: DatesConcours;
  fraisFcfa?: number;
  pieces: string[];
  epreuves: Epreuve[];
  centres: string[];
  referenceTexte?: string;
  sources: Source[];
  fiabilite: Fiabilite;
  /** Date ISO de la dernière vérification des informations. */
  derniereVerification: string;
  remarques?: string[];
}

export type Statut = 'a_venir' | 'ouvert' | 'publie' | 'epreuves_a_venir' | 'termine' | 'inconnu';
