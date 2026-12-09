import { Serie } from '../core/models';

/**
 * Séries du baccalauréat camerounais et diplômes anglophones équivalents.
 * Les libellés des séries techniques sont simplifiés : se référer à l'OBC pour l'intitulé exact.
 */
export const SERIES: Serie[] = [
  {
    code: 'A',
    libelle: 'Lettres / Philosophie (A1 à A5)',
    sousSysteme: 'francophone',
    enseignement: 'general',
  },
  {
    code: 'C',
    libelle: 'Mathématiques et sciences physiques',
    sousSysteme: 'francophone',
    enseignement: 'general',
  },
  {
    code: 'D',
    libelle: 'Mathématiques et sciences de la vie et de la terre',
    sousSysteme: 'francophone',
    enseignement: 'general',
  },
  {
    code: 'E',
    libelle: 'Mathématiques et techniques',
    sousSysteme: 'francophone',
    enseignement: 'general',
  },
  {
    code: 'TI',
    libelle: "Technologies de l'information",
    sousSysteme: 'francophone',
    enseignement: 'general',
  },
  {
    code: 'F1',
    libelle: 'Construction mécanique',
    sousSysteme: 'francophone',
    enseignement: 'technique',
  },
  { code: 'F2', libelle: 'Électronique', sousSysteme: 'francophone', enseignement: 'technique' },
  {
    code: 'F3',
    libelle: 'Électrotechnique',
    sousSysteme: 'francophone',
    enseignement: 'technique',
  },
  { code: 'F4', libelle: 'Génie civil', sousSysteme: 'francophone', enseignement: 'technique' },
  {
    code: 'F5',
    libelle: 'Froid et climatisation',
    sousSysteme: 'francophone',
    enseignement: 'technique',
  },
  { code: 'F6', libelle: 'Chimie', sousSysteme: 'francophone', enseignement: 'technique' },
  { code: 'F7', libelle: 'Biochimie', sousSysteme: 'francophone', enseignement: 'technique' },
  {
    code: 'F8',
    libelle: 'Sciences médico-sociales',
    sousSysteme: 'francophone',
    enseignement: 'technique',
  },
  {
    code: 'G1',
    libelle: 'Techniques administratives',
    sousSysteme: 'francophone',
    enseignement: 'technique',
  },
  {
    code: 'G2',
    libelle: 'Techniques quantitatives de gestion',
    sousSysteme: 'francophone',
    enseignement: 'technique',
  },
  {
    code: 'G3',
    libelle: 'Techniques commerciales',
    sousSysteme: 'francophone',
    enseignement: 'technique',
  },
  {
    code: 'GCE-AL-MP',
    libelle: 'GCE A Level : Mathematics + Physics ou Chemistry',
    sousSysteme: 'anglophone',
    enseignement: 'general',
  },
  {
    code: 'GCE-AL-BIO',
    libelle: 'GCE A Level : deux sciences dont Biology',
    sousSysteme: 'anglophone',
    enseignement: 'general',
  },
  {
    code: 'GCE-AL-ARTS',
    libelle: 'GCE A Level : Arts',
    sousSysteme: 'anglophone',
    enseignement: 'general',
  },
];

export const SERIES_F = ['F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8'];
