import { Component, computed, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { aujourdhuiIso, filtrerConcours } from '../../core/concours.logic';
import { ConcoursService } from '../../core/concours.service';
import { LIBELLES_DOMAINE } from '../../core/libelles';
import { Domaine } from '../../core/models';
import { ConcoursCard } from '../../shared/concours-card';

/** Les filtres vivent dans l'URL (?serie=C&domaine=sante) pour pouvoir partager une recherche. */
@Component({
  selector: 'app-accueil',
  imports: [ConcoursCard],
  templateUrl: './accueil.html',
})
export class Accueil {
  private readonly service = inject(ConcoursService);
  private readonly router = inject(Router);

  readonly serie = input<string>();
  readonly domaine = input<string>();
  readonly region = input<string>();
  readonly tous = input<string>();

  protected readonly seriesFrancophones = this.service.series.filter(
    (s) => s.sousSysteme === 'francophone',
  );
  protected readonly seriesAnglophones = this.service.series.filter(
    (s) => s.sousSysteme === 'anglophone',
  );
  protected readonly domaines = Object.entries(LIBELLES_DOMAINE) as [Domaine, string][];
  protected readonly regions = this.service.regions();

  protected readonly serieChoisie = computed(() =>
    this.serie() ? this.service.serie(this.serie()!) : undefined,
  );

  protected readonly resultat = computed(() =>
    filtrerConcours(
      [...this.service.concours],
      {
        serie: this.serie(),
        domaine: this.domaine() as Domaine | undefined,
        region: this.region(),
        masquerTermines: this.tous() !== '1',
      },
      aujourdhuiIso(),
      (id) => this.service.etablissement(id)?.region,
    ),
  );

  protected maj(param: 'serie' | 'domaine' | 'region' | 'tous', valeur: string | null): void {
    this.router.navigate([], {
      queryParams: { [param]: valeur || null },
      queryParamsHandling: 'merge',
      replaceUrl: true,
    });
  }
}
