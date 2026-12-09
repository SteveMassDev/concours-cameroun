import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { aujourdhuiIso, dateCle, statutConcours, trierParDate } from '../../core/concours.logic';
import { ConcoursService } from '../../core/concours.service';
import { LIBELLES_STATUT } from '../../core/libelles';

@Component({
  selector: 'app-calendrier',
  imports: [RouterLink, DatePipe],
  template: `
    <h1>Calendrier des concours</h1>
    <p>
      Prochaine échéance connue de chaque concours (date limite, sinon épreuves, sinon publication),
      du plus ancien au plus récent.
    </p>
    <table class="calendrier">
      <thead>
        <tr>
          <th>Date</th>
          <th>Concours</th>
          <th>Statut</th>
        </tr>
      </thead>
      <tbody>
        @for (l of lignes; track l.c.slug) {
          <tr [class.passe]="l.statut === 'termine'">
            <td>{{ l.date | date: 'd MMM y' }}</td>
            <td>
              <a [routerLink]="['/concours', l.c.slug]">{{ l.sigle }} : {{ l.c.nom }}</a>
            </td>
            <td>
              <span class="badge" [attr.data-statut]="l.statut">{{ libStatut[l.statut] }}</span>
            </td>
          </tr>
        }
      </tbody>
    </table>
  `,
})
export class Calendrier {
  private readonly service = inject(ConcoursService);
  protected readonly libStatut = LIBELLES_STATUT;
  protected readonly lignes = trierParDate([...this.service.concours]).map((c) => ({
    c,
    date: dateCle(c),
    statut: statutConcours(c, aujourdhuiIso()),
    sigle: this.service.etablissement(c.etablissementId)?.sigle,
  }));
}
