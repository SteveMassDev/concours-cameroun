import { Concours, Domaine, Statut } from './models';

/** Nombre de jours pendant lesquels une annonce sans date limite reste « publiée ». */
const DUREE_PUBLICATION_JOURS = 60;

export function aujourdhuiIso(date = new Date()): string {
  return date.toISOString().slice(0, 10);
}

function ajouterJours(iso: string, jours: number): string {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + jours);
  return d.toISOString().slice(0, 10);
}

/** Calcule le statut d'un concours à une date donnée (ISO), à partir de ses seules dates. */
export function statutConcours(c: Concours, aujourdhui: string): Statut {
  const { ouverture, cloture, epreuves, epreuvesFin } = c.dates;
  const finEpreuves = epreuvesFin ?? epreuves;

  if (ouverture && ouverture > aujourdhui) return 'a_venir';
  if (cloture && cloture >= aujourdhui) return 'ouvert';
  if (finEpreuves && finEpreuves >= aujourdhui) return 'epreuves_a_venir';
  if (finEpreuves || cloture) return 'termine';
  if (ouverture) {
    return ajouterJours(ouverture, DUREE_PUBLICATION_JOURS) >= aujourdhui ? 'publie' : 'termine';
  }
  return 'inconnu';
}

export interface Filtres {
  serie?: string;
  domaine?: Domaine;
  region?: string;
  /** Masquer les concours dont la session est terminée. */
  masquerTermines?: boolean;
}

export interface ResultatFiltre {
  /** Concours dont les séries admises sont connues et incluent la série choisie. */
  accessibles: Concours[];
  /** Concours dont les séries admises n'ont pas encore été saisies. */
  aVerifier: Concours[];
}

export function filtrerConcours(
  concours: Concours[],
  filtres: Filtres,
  aujourdhui: string,
  regionDe: (etablissementId: string) => string | undefined,
): ResultatFiltre {
  const base = concours.filter(
    (c) =>
      (!filtres.domaine || c.domaines.includes(filtres.domaine)) &&
      (!filtres.region || regionDe(c.etablissementId) === filtres.region) &&
      (!filtres.masquerTermines || statutConcours(c, aujourdhui) !== 'termine'),
  );
  const tries = trierParPertinence(base, aujourdhui);

  if (!filtres.serie)
    return {
      accessibles: tries.filter((c) => !c.seriesAConfirmer),
      aVerifier: tries.filter((c) => c.seriesAConfirmer),
    };

  return {
    accessibles: tries.filter((c) => c.seriesAdmises.includes(filtres.serie!)),
    aVerifier: tries.filter((c) => c.seriesAConfirmer),
  };
}

const ORDRE_STATUT: Record<Statut, number> = {
  ouvert: 0,
  publie: 1,
  a_venir: 2,
  epreuves_a_venir: 3,
  inconnu: 4,
  termine: 5,
};

/** Date de référence pour le tri chronologique : la prochaine échéance connue. */
export function dateCle(c: Concours): string {
  return c.dates.cloture ?? c.dates.epreuves ?? c.dates.ouverture ?? '9999-12-31';
}

export function trierParPertinence(concours: Concours[], aujourdhui: string): Concours[] {
  return [...concours].sort((a, b) => {
    const sa = ORDRE_STATUT[statutConcours(a, aujourdhui)];
    const sb = ORDRE_STATUT[statutConcours(b, aujourdhui)];
    if (sa !== sb) return sa - sb;
    // Les concours actifs : échéance la plus proche d'abord. Les terminés : les plus récents d'abord.
    return sa === ORDRE_STATUT.termine
      ? dateCle(b).localeCompare(dateCle(a))
      : dateCle(a).localeCompare(dateCle(b));
  });
}

export function trierParDate(concours: Concours[]): Concours[] {
  return [...concours].sort((a, b) => dateCle(a).localeCompare(dateCle(b)));
}
