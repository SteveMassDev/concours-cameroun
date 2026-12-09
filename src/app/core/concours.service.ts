import { Injectable } from '@angular/core';
import { CONCOURS_2026_2027 } from '../data/concours-2026-2027';
import { ETABLISSEMENTS } from '../data/etablissements';
import { SERIES } from '../data/series';
import { Concours, Etablissement, Serie } from './models';

/**
 * Point d'accès unique aux données. Aujourd'hui elles sont embarquées dans le bundle ;
 * le jour où elles passeront dans une API ou un CMS, seul ce service changera.
 */
@Injectable({ providedIn: 'root' })
export class ConcoursService {
  readonly series: readonly Serie[] = SERIES;
  readonly etablissements: readonly Etablissement[] = ETABLISSEMENTS;
  readonly concours: readonly Concours[] = CONCOURS_2026_2027;

  private readonly parEtablissement = new Map(ETABLISSEMENTS.map((e) => [e.id, e]));
  private readonly parSlug = new Map(CONCOURS_2026_2027.map((c) => [c.slug, c]));
  private readonly parSerie = new Map(SERIES.map((s) => [s.code, s]));

  etablissement(id: string): Etablissement | undefined {
    return this.parEtablissement.get(id);
  }

  concoursParSlug(slug: string): Concours | undefined {
    return this.parSlug.get(slug);
  }

  serie(code: string): Serie | undefined {
    return this.parSerie.get(code);
  }

  concoursDe(etablissementId: string): Concours[] {
    return this.concours.filter((c) => c.etablissementId === etablissementId);
  }

  regions(): string[] {
    return [...new Set(this.etablissements.map((e) => e.region))].sort((a, b) =>
      a.localeCompare(b, 'fr'),
    );
  }
}
