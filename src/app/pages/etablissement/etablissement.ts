import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { aujourdhuiIso, trierParPertinence } from '../../core/concours.logic';
import { ConcoursService } from '../../core/concours.service';
import { LIBELLES_TYPE_ETABLISSEMENT } from '../../core/libelles';
import { ConcoursCard } from '../../shared/concours-card';

@Component({
  selector: 'app-etablissement',
  imports: [RouterLink, ConcoursCard],
  template: `
    @if (e(); as e) {
      <p class="fil"><a routerLink="/">Concours</a> › {{ e.sigle }}</p>
      <h1>{{ e.nom }}</h1>
      <p class="meta">{{ libType[e.type] }} · {{ e.ville }} ({{ e.region }}) · {{ e.tutelle }}</p>
      @if (e.siteWeb) {
        <p><a [href]="e.siteWeb" target="_blank" rel="noopener">Site officiel</a></p>
      }
      <h2>Concours</h2>
      @for (c of concours(); track c.slug) {
        <app-concours-card [concours]="c" />
      }
    } @else {
      <h1>Établissement introuvable</h1>
      <p><a routerLink="/">Retour à la liste des concours</a></p>
    }
  `,
})
export class EtablissementPage {
  private readonly service = inject(ConcoursService);
  readonly id = input.required<string>();

  protected readonly e = computed(() => this.service.etablissement(this.id()));
  protected readonly concours = computed(() =>
    trierParPertinence(this.service.concoursDe(this.id()), aujourdhuiIso()),
  );
  protected readonly libType = LIBELLES_TYPE_ETABLISSEMENT;
}
