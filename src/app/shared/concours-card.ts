import { DatePipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { aujourdhuiIso, statutConcours } from '../core/concours.logic';
import { ConcoursService } from '../core/concours.service';
import { LIBELLES_FIABILITE, LIBELLES_STATUT } from '../core/libelles';
import { Concours } from '../core/models';

@Component({
  selector: 'app-concours-card',
  imports: [RouterLink, DatePipe],
  template: `
    @let c = concours();
    <article class="carte">
      <header>
        <span class="badge" [attr.data-statut]="statut()">{{ libelleStatut() }}</span>
        @if (c.fiabilite !== 'verifiee') {
          <span class="badge badge-fiabilite">{{ libelleFiabilite() }}</span>
        }
      </header>
      <h3>
        <a [routerLink]="['/concours', c.slug]">{{ etablissement()?.sigle }} : {{ c.nom }}</a>
      </h3>
      <p class="meta">{{ etablissement()?.ville }} · session {{ c.session }}</p>
      <dl>
        @if (c.dates.cloture) {
          <div>
            <dt>Date limite</dt>
            <dd>{{ c.dates.cloture | date: 'd MMMM y' }}</dd>
          </div>
        }
        @if (c.dates.epreuves) {
          <div>
            <dt>Épreuves</dt>
            <dd>{{ c.dates.epreuves | date: 'd MMMM y' }}</dd>
          </div>
        } @else if (c.dates.ouverture) {
          <div>
            <dt>Publié le</dt>
            <dd>{{ c.dates.ouverture | date: 'd MMMM y' }}</dd>
          </div>
        }
        @if (c.placesTotal) {
          <div>
            <dt>Places</dt>
            <dd>{{ c.placesTotal }}</dd>
          </div>
        }
      </dl>
    </article>
  `,
})
export class ConcoursCard {
  private readonly service = inject(ConcoursService);
  readonly concours = input.required<Concours>();

  protected readonly etablissement = computed(() =>
    this.service.etablissement(this.concours().etablissementId),
  );
  protected readonly statut = computed(() => statutConcours(this.concours(), aujourdhuiIso()));
  protected readonly libelleStatut = computed(() => LIBELLES_STATUT[this.statut()]);
  protected readonly libelleFiabilite = computed(
    () => LIBELLES_FIABILITE[this.concours().fiabilite],
  );
}
