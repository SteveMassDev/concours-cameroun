import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { aujourdhuiIso, statutConcours } from '../../core/concours.logic';
import { ConcoursService } from '../../core/concours.service';
import {
  LIBELLES_DOMAINE,
  LIBELLES_FIABILITE,
  LIBELLES_MODE,
  LIBELLES_STATUT,
} from '../../core/libelles';

@Component({
  selector: 'app-concours-detail',
  imports: [RouterLink, DatePipe, DecimalPipe],
  templateUrl: './concours-detail.html',
})
export class ConcoursDetail {
  private readonly service = inject(ConcoursService);
  readonly slug = input.required<string>();

  protected readonly c = computed(() => this.service.concoursParSlug(this.slug()));
  protected readonly etablissement = computed(() => {
    const c = this.c();
    return c ? this.service.etablissement(c.etablissementId) : undefined;
  });
  protected readonly statut = computed(() => {
    const c = this.c();
    return c ? statutConcours(c, aujourdhuiIso()) : 'inconnu';
  });
  protected readonly series = computed(() =>
    (this.c()?.seriesAdmises ?? []).map(
      (code) => this.service.serie(code) ?? { code, libelle: code },
    ),
  );

  protected readonly libStatut = LIBELLES_STATUT;
  protected readonly libFiabilite = LIBELLES_FIABILITE;
  protected readonly libMode = LIBELLES_MODE;
  protected readonly libDomaine = LIBELLES_DOMAINE;
  protected readonly NON_PRECISE = 'Non précisé : voir le texte officiel';
}
